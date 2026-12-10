import type { Metadata } from 'next'
import { PageIntro } from '@/components/site/page-intro'
import { CertificatesSection } from '@/components/site/certificates-section'
import { getTenantSiteData } from '@/lib/catalog'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Certifications',
  description:
    'IATF 16949:2016 certificate no. 0546870 (CASC 2024A4634) for Kunshan Linghong Hardware Co., Ltd.',
  alternates: { canonical: '/certifications' },
}

export default async function CertificationsPage() {
  const tenant = await getTenantSiteData('en')
  return (
    <>
      <PageIntro
        eyebrow="Certifications"
        title="IATF 16949:2016 certificate of registration"
        description="Both the English edition and the Chinese original certificate are shown below. Select either certificate to inspect an enlarged view."
      />
      <CertificatesSection standalone certEnUrl={tenant.certEnUrl} certCnUrl={tenant.certCnUrl} />
    </>
  )
}
