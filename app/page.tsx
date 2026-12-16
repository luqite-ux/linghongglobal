import type { Metadata } from 'next'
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
import { FAQS } from '@/lib/site-data'
import {
  getBackendCategories,
  getBackendProducts,
  getPublishedArticles,
  getSafeSiteContent,
  getTenantSiteData,
} from '@/lib/catalog'
import { findModule, readText, typoStyle } from '@/lib/site-content/display'
import { buildFaqPageSchema, serializeJsonLd } from '@/lib/seo-schema'

export const revalidate = 60

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default async function HomePage() {
  const [tenant, categories, products, articles, snapshot] = await Promise.all([
    getTenantSiteData('en'),
    getBackendCategories('en'),
    getBackendProducts('en'),
    getPublishedArticles('en'),
    getSafeSiteContent('en'),
  ])

  const heroMod = findModule(snapshot, '/', 'hero')
  const showcaseMod = findModule(snapshot, '/', 'showcase')
  const capMod = findModule(snapshot, '/', 'capabilities')
  const contactMod = findModule(snapshot, '/', 'contact_block')

  const faqSchema = buildFaqPageSchema(
    FAQS.slice(0, 6).map(([question, answer]) => ({ question, answer })),
  )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      <HeroCarousel
        bannerUrls={tenant.bannerUrls}
        primaryEyebrow={readText(heroMod, 'eyebrow', 'en', 'EV / ESS Busbars')}
        primaryTitle={readText(
          heroMod,
          'title',
          'en',
          'Custom EV Copper Busbars & Insert-Molded BDU Assemblies',
        )}
        primaryBody={readText(
          heroMod,
          'body',
          'en',
          'Vulcanized, PVC dip-coated and insert-molded busbar assemblies for EV battery packs, BDU/PDU and ESS programs.',
        )}
        eyebrowStyle={typoStyle(heroMod?.styles, 'eyebrow')}
        titleStyle={typoStyle(heroMod?.styles, 'title')}
        bodyStyle={typoStyle(heroMod?.styles, 'body')}
      />
      <KpiStrip />
      <RevealBlock>
        <StampingConfigurator />
      </RevealBlock>
      <RevealBlock>
        <ProductShowcase
          categories={categories}
          products={products}
          heading={(() => {
            const raw = readText(
              showcaseMod,
              'heading',
              'en',
              'Fourteen stamping and busbar series built to drawing',
            )
            return raw === 'Twelve stamping and busbar series built to drawing' && products.length >= 14
              ? 'Fourteen stamping and busbar series built to drawing'
              : raw
          })()}
          description={readText(
            showcaseMod,
            'description',
            'en',
            'Select a manufacturing family below or inspect technical specifications, MOQ and multi-angle part views on any series.',
          )}
          headingStyle={typoStyle(showcaseMod?.styles, 'heading')}
          descriptionStyle={typoStyle(showcaseMod?.styles, 'description')}
        />
      </RevealBlock>
      <RevealBlock>
        <CapabilitiesSection
          stampingImage={tenant.facilityStampingUrl}
          pressLineImage={tenant.facilityPressLineUrl}
          metrologyImage={tenant.facilityMetrologyUrl}
          factoryGallery={tenant.factoryGallery}
          equipmentGallery={tenant.equipmentGallery}
          toolingGallery={tenant.toolingGallery}
          qcGallery={tenant.qcGallery}
          subtitle={readText(
            capMod,
            'subtitle',
            'en',
            'Everything from die to measurement report under one roof',
          )}
          subtitleStyle={typoStyle(capMod?.styles, 'subtitle')}
        />
      </RevealBlock>
      <RevealBlock>
        <CasesSection />
      </RevealBlock>
      <RevealBlock>
        <CertificatesSection certEnUrl={tenant.certEnUrl} certCnUrl={tenant.certCnUrl} />
      </RevealBlock>

      <RevealBlock>
        <section id="faq" data-section-id="faq-updates-and-rfq" className="border-b border-border bg-background py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-4">
              <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">
                Procurement FAQ
              </p>
              <h2 className="mt-3 text-balance text-3xl font-bold md:text-4xl">
                Answers before you send the drawing
              </h2>
              <Link
                href="/faq"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Read all 26 questions <ArrowRight className="size-4" />
              </Link>

              <div id="news" className="mt-12 rounded-lg border border-border p-5">
                <div className="flex items-center gap-3">
                  <Newspaper className="size-5 text-copper" aria-hidden="true" />
                  <h3 className="text-base font-bold">News</h3>
                </div>
                {articles.length > 0 ? (
                  <ul className="mt-3 space-y-2.5">
                    {articles.slice(0, 3).map((art) => (
                      <li key={art.id} className="border-t border-border/70 pt-2.5 first:border-t-0 first:pt-0">
                        <Link
                          href={`/news/${art.slug}`}
                          className="line-clamp-2 text-sm font-medium text-foreground hover:text-primary hover:underline"
                        >
                          {art.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    No news posts have been published yet. Company announcements will appear here.
                  </p>
                )}
                <Link href="/news" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
                  Open news page
                </Link>
              </div>
            </div>
            <div className="lg:col-span-8">
              <FaqList limit={6} />
            </div>
          </div>
        </section>
      </RevealBlock>

      <RevealBlock>
        <ContactSection
          formId="home-rfq"
          company={tenant}
          introTitle={readText(contactMod, 'heading', 'en', 'Send your drawing and specification')}
          introBody={readText(
            contactMod,
            'intro',
            'en',
            'Share your part drawing, material specification and annual volume. Our Kunshan engineering sales team replies directly via email.',
          )}
          bodyStyle={typoStyle(contactMod?.styles, 'intro')}
        />
      </RevealBlock>
    </>
  )
}
