import type { Metadata } from 'next'
import { PageIntro } from '@/components/site/page-intro'
import { FaqList } from '@/components/site/faq-list'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Procurement questions on MOQ, samples, materials, tooling, quality systems and shipping.',
}

export default function FaqPage() {
  return (
    <>
      <PageIntro eyebrow="FAQ" title="Procurement questions, answered" description="Twenty-six common questions on quoting, tooling, materials, quality and delivery." />
      <section className="bg-background py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqList />
        </div>
      </section>
    </>
  )
}
