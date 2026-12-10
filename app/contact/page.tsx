import type { Metadata } from 'next'
import { PageIntro } from '@/components/site/page-intro'
import { ContactSection } from '@/components/site/contact-block'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Kunshan Linghong Hardware Co., Ltd. for stamping and EV copper busbar quotations.',
}

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Contact" title="Request a quote or schedule a factory visit" description="Share your drawing, material and annual volume. Our team replies by email." />
      <ContactSection heading={false} />
    </>
  )
}
