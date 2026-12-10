import type { Metadata } from 'next'
import { PageIntro } from '@/components/site/page-intro'
import { ContactSection } from '@/components/site/contact-block'
import { getTenantSiteData } from '@/lib/catalog'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Kunshan Linghong Hardware Co., Ltd. for precision metal stamping and EV copper busbar quotations.',
  alternates: { canonical: '/contact' },
}

export default async function ContactPage() {
  const tenant = await getTenantSiteData('en')
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Request a quote or schedule a factory visit"
        description="Share your part drawing, material specification and annual volume. Our engineering team replies via info@linghongglobal.com."
      />
      <ContactSection heading={false} formId="contact-rfq" company={tenant} />
    </>
  )
}
