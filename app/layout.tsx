import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SiteHeader } from '@/components/site/header'
import { SiteFooter } from '@/components/site/footer'
import { AnalyticsEventsListener } from '@/components/site/analytics-events-listener'
import { PreviewBanner } from '@/components/site/preview-banner'
import {
  buildBoundedSeoDescription,
  buildBoundedSeoTitle,
  getBackendCategories,
  getSafeSiteContent,
  getTenantSiteData,
  resolveSiteBaseUrl,
} from '@/lib/catalog'
import { findModule, readText, typoStyle } from '@/lib/site-content/display'
import { isSitePreviewEnabled } from '@/lib/site-content/site-content'
import { buildOrganizationAndWebsiteSchema, serializeJsonLd } from '@/lib/seo-schema'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getTenantSiteData('en')
  const baseUrl = resolveSiteBaseUrl(tenant.domain)
  const isCanonical = Boolean(process.env.NEXT_PUBLIC_CANONICAL_HOST?.trim())

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: tenant.seoTitle && tenant.seoTitle.length <= 65 ? tenant.seoTitle : buildBoundedSeoTitle(tenant.siteTitle),
      template: '%s | Kunshan Linghong',
    },
    description: buildBoundedSeoDescription(tenant.seoDescription || tenant.siteDescription),
    keywords: tenant.seoKeywords,
    robots: isCanonical
      ? {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
          },
        }
      : {
          index: false,
          follow: false,
        },
    icons: {
      icon: [
        { url: '/icon.png', sizes: '192x192', type: 'image/png' },
        { url: '/favicon.ico', sizes: 'any' },
      ],
      shortcut: ['/favicon.ico'],
      apple: [{ url: '/icon.png' }],
    },
    openGraph: {
      title: tenant.legalName,
      description: tenant.siteTagline,
      url: baseUrl,
      siteName: tenant.brandName,
      type: 'website',
    },
  }
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [tenant, categories, snapshot, preview] = await Promise.all([
    getTenantSiteData('en'),
    getBackendCategories('en'),
    getSafeSiteContent('en'),
    isSitePreviewEnabled(),
  ])

  const headerMod = findModule(snapshot, '/', 'header')
  const navStyle = typoStyle(headerMod?.styles, 'nav_item')
  const ctaLabel = readText(headerMod, 'cta_label', 'en', 'Get Quote')
  const baseUrl = resolveSiteBaseUrl(tenant.domain)

  const orgSchema = buildOrganizationAndWebsiteSchema({
    siteUrl: baseUrl,
    legalName: tenant.legalName,
    brandName: tenant.brandName,
    logoUrl: tenant.logoUrl,
    email: tenant.contactEmail,
    telephone: tenant.contactPhone,
    address: {
      streetAddress: 'No. 588 Xinghui Road, Building 4, Kunshan EDZ',
      addressLocality: 'Kunshan, Suzhou',
      addressRegion: 'Jiangsu',
      addressCountry: 'CN',
    },
  })

  return (
    <html
      lang="en"
      className={`bg-background ${inter.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgSchema) }}
        />
        <AnalyticsEventsListener locales={tenant.supportedLanguages} />
        {preview && snapshot ? <PreviewBanner version={snapshot.version} /> : null}
        <SiteHeader
          categories={categories}
          logoUrl={tenant.logoUrl}
          ctaLabel={ctaLabel}
          navStyle={navStyle}
        />
        <main id="main" data-hq-content-version={snapshot?.version ?? 'local'}>
          {children}
        </main>
        <SiteFooter
          categories={categories}
          logoUrl={tenant.logoUrl}
          legalName={tenant.legalName}
          address={tenant.address}
          tel={tenant.contactPhone}
          mobile={tenant.mobilePhone}
          email={tenant.contactEmail}
        />
        {process.env.VERCEL === '1' && <Analytics />}
        {!preview && process.env.NEXT_PUBLIC_TENANT_ID && (
          <script
            async
            src={`https://admin.globle-trade.com/api/public/analytics.js?tenantId=${encodeURIComponent(process.env.NEXT_PUBLIC_TENANT_ID)}`}
          />
        )}
      </body>
    </html>
  )
}
