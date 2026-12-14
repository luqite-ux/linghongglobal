import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { HeroCarousel } from '@/components/site/hero-carousel'
import { KpiStrip } from '@/components/site/kpi-strip'
import { StampingConfigurator } from '@/components/site/stamping-configurator'
import { ProductShowcase } from '@/components/site/product-showcase'
import { CapabilitiesSection } from '@/components/site/capabilities-section'
import { CasesSection } from '@/components/site/cases-section'
import { CertificatesSection } from '@/components/site/certificates-section'
import { ContactSection } from '@/components/site/contact-block'
import {
  buildBoundedSeoDescription,
  buildBoundedSeoTitle,
  getBackendCategories,
  getBackendProducts,
  getSafeSiteContent,
  getTenantSiteData,
  resolveSiteBaseUrl,
} from '@/lib/catalog'
import { isLocaleEnabled } from '@/lib/i18n'
import { findModule, readText } from '@/lib/site-content/display'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const tenant = await getTenantSiteData(locale)
  if (!isLocaleEnabled(tenant, locale)) return {}
  return {
    title: { absolute: buildBoundedSeoTitle(tenant.seoTitle || tenant.siteTitle) },
    description: buildBoundedSeoDescription(tenant.seoDescription || tenant.siteDescription),
    alternates: { canonical: `${resolveSiteBaseUrl(tenant.domain)}/${locale}` },
  }
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const tenant = await getTenantSiteData(locale)
  if (!isLocaleEnabled(tenant, locale)) notFound()

  const [categories, products, snapshot] = await Promise.all([
    getBackendCategories(locale),
    getBackendProducts(locale),
    getSafeSiteContent(locale),
  ])
  const heroMod = findModule(snapshot, '/', 'hero')
  const showcaseMod = findModule(snapshot, '/', 'showcase')

  return (
    <>
      <HeroCarousel
        bannerUrls={tenant.bannerUrls}
        primaryEyebrow={readText(heroMod, 'eyebrow', locale, 'EV / ESS Busbars')}
        primaryTitle={readText(heroMod, 'title', locale, tenant.siteTitle)}
        primaryBody={readText(heroMod, 'body', locale, tenant.siteTagline)}
      />
      <KpiStrip />
      <StampingConfigurator />
      <ProductShowcase
        categories={categories}
        products={products}
        heading={readText(showcaseMod, 'heading', locale)}
        description={readText(showcaseMod, 'description', locale)}
      />
      <CapabilitiesSection
        stampingImage={tenant.facilityStampingUrl}
        metrologyImage={tenant.facilityMetrologyUrl}
        factoryGallery={tenant.factoryGallery}
        equipmentGallery={tenant.equipmentGallery}
        toolingGallery={tenant.toolingGallery}
        qcGallery={tenant.qcGallery}
      />
      <CasesSection />
      <CertificatesSection certEnUrl={tenant.certEnUrl} certCnUrl={tenant.certCnUrl} />
      <ContactSection formId={`home-rfq-${locale}`} company={tenant} />
      <div className="sr-only">
        <Link href="/">Default language</Link>
      </div>
    </>
  )
}
