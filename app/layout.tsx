import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SiteHeader } from '@/components/site/header'
import { SiteFooter } from '@/components/site/footer'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  metadataBase: new URL('https://linghongglobal.com'),
  title: {
    default: 'Kunshan Linghong Hardware | Precision Metal Stamping & EV Copper Busbars',
    template: '%s | Kunshan Linghong Hardware',
  },
  description:
    'Direct manufacturer in Kunshan, China: precision metal stamping, in-house progressive dies, automotive seat, hinge and battery tray stampings, and insulated EV/ESS copper busbar assemblies. IATF 16949:2016 registered.',
  keywords: [
    'metal stamping manufacturer China',
    'EV copper busbar',
    'insulated busbar',
    'progressive die',
    'battery tray stamping',
    'IATF 16949',
  ],
  icons: {
    icon: [
      { url: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linghongglobal/brand/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linghongglobal/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linghongglobal/brand/favicon.ico',
    apple: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linghongglobal/brand/icon.png',
  },
  openGraph: {
    title: 'Kunshan Linghong Hardware Co., Ltd.',
    description: 'Precision metal stamping, progressive dies and EV/ESS copper busbar assemblies.',
    url: 'https://linghongglobal.com',
    siteName: 'Kunshan Linghong Hardware',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`bg-background ${inter.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
