import type { Metadata } from 'next'
import { PageIntro } from '@/components/site/page-intro'
import { CasesSection } from '@/components/site/cases-section'

export const metadata: Metadata = {
  title: 'Cases',
  description: 'Customer program milestones from 2010 to 2024 across ESS, EV battery and automotive stamping.',
  alternates: { canonical: '/cases' },
}

export default function CasesPage() {
  return (
    <>
      <PageIntro eyebrow="Cases" title="Verified customer deliveries, 2010–2024" description="Selected program milestones with battery, electronics and automotive customers." />
      <CasesSection standalone />
    </>
  )
}
