import type { Metadata } from 'next'
import { PageIntro } from '@/components/site/page-intro'
import { CapabilitiesSection } from '@/components/site/capabilities-section'
import { getTenantSiteData } from '@/lib/catalog'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Capabilities',
  description:
    'Robotic 250T-600T stamping lines, in-house progressive die tooling, wire EDM, CMM and salt-spray laboratory in Kunshan.',
  alternates: { canonical: '/capabilities' },
}

export default async function CapabilitiesPage() {
  const tenant = await getTenantSiteData('en')
  return (
    <>
      <PageIntro
        eyebrow="Capabilities"
        title="Manufacturing fleet, in-house tooling and QC metrology"
        description="Robotic stamping lines, tool room machines and a measurement laboratory operating from one 8,300 m² Kunshan facility."
      />
      <CapabilitiesSection
        standalone
        stampingImage={tenant.facilityStampingUrl}
        pressLineImage={tenant.facilityPressLineUrl}
        metrologyImage={tenant.facilityMetrologyUrl}
        factoryGallery={tenant.factoryGallery}
        equipmentGallery={tenant.equipmentGallery}
        toolingGallery={tenant.toolingGallery}
        qcGallery={tenant.qcGallery}
      />
    </>
  )
}
