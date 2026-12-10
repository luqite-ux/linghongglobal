import type { Metadata } from 'next'
import { PageIntro } from '@/components/site/page-intro'
import { CertificatesSection } from '@/components/site/certificates-section'

export const metadata: Metadata = {
  title: 'Certifications',
  description: 'IATF 16949:2016 certificate no. 0546870 (CASC 2024A4634) for Kunshan Linghong Hardware Co., Ltd.',
}

export default function CertificationsPage() {
  return (
    <>
      <PageIntro eyebrow="Certifications" title="IATF 16949:2016 certificate of registration" description="Both the English and the Chinese original certificates are shown below. Select a certificate to enlarge it." />
      <CertificatesSection standalone />
    </>
  )
}
