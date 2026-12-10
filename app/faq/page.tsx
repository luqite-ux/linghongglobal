import type { Metadata } from 'next'
import { PageIntro } from '@/components/site/page-intro'
import { FaqList } from '@/components/site/faq-list'
import { FAQS } from '@/lib/site-data'
import { buildFaqPageSchema, serializeJsonLd } from '@/lib/seo-schema'

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Twenty-six procurement questions covering MOQ, 20-25 day sampling, 20-day mass lead time, tooling, materials, quality systems and shipping.',
  alternates: { canonical: '/faq' },
}

export default function FaqPage() {
  const faqSchema = buildFaqPageSchema(FAQS.map(([question, answer]) => ({ question, answer })))
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      <PageIntro
        eyebrow="FAQ"
        title="Procurement questions, answered"
        description="Twenty-six common questions on quoting, tooling, materials, quality metrology and production delivery."
      />
      <section className="bg-background py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqList />
        </div>
      </section>
    </>
  )
}
