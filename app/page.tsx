import Link from 'next/link'
import { ArrowRight, Newspaper } from 'lucide-react'
import { HeroCarousel } from '@/components/site/hero-carousel'
import { KpiStrip } from '@/components/site/kpi-strip'
import { StampingConfigurator } from '@/components/site/stamping-configurator'
import { ProductShowcase } from '@/components/site/product-showcase'
import { CapabilitiesSection } from '@/components/site/capabilities-section'
import { CasesSection } from '@/components/site/cases-section'
import { CertificatesSection } from '@/components/site/certificates-section'
import { FaqList } from '@/components/site/faq-list'
import { ContactSection } from '@/components/site/contact-block'
import { RevealBlock } from '@/components/site/reveal'

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <KpiStrip />
      <RevealBlock>
        <StampingConfigurator />
      </RevealBlock>
      <RevealBlock>
        <ProductShowcase />
      </RevealBlock>
      <RevealBlock>
        <CapabilitiesSection />
      </RevealBlock>
      <RevealBlock>
        <CasesSection />
      </RevealBlock>
      <RevealBlock>
        <CertificatesSection />
      </RevealBlock>

      <RevealBlock>
        <section id="faq" className="border-b border-border bg-background py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-4">
              <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">Procurement FAQ</p>
              <h2 className="mt-3 text-balance text-3xl font-bold md:text-4xl">Answers before you send the drawing</h2>
              <Link href="/faq" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                Read all 26 questions <ArrowRight className="size-4" />
              </Link>

              <div id="news" className="mt-12 rounded-lg border border-border p-5">
                <div className="flex items-center gap-3">
                  <Newspaper className="size-5 text-copper" aria-hidden="true" />
                  <h3 className="text-base font-bold">News</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">No news posts have been published yet. Company announcements will appear here.</p>
                <Link href="/news" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">Open news page</Link>
              </div>
            </div>
            <div className="lg:col-span-8">
              <FaqList limit={6} />
            </div>
          </div>
        </section>
      </RevealBlock>

      <RevealBlock>
        <ContactSection />
      </RevealBlock>
    </>
  )
}
