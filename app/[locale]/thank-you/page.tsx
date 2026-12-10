import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Thank You',
  description: 'Your RFQ specification has been submitted to Kunshan Linghong Hardware Co., Ltd.',
  robots: { index: false, follow: false },
}

export default function LocalizedThankYouPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-28 text-center">
      <CheckCircle2 className="size-14 text-primary" aria-hidden="true" />
      <h1 className="text-3xl font-bold md:text-4xl">Thank you for your RFQ</h1>
      <p className="text-base leading-relaxed text-muted-foreground">
        Our engineering team at Kunshan Linghong Hardware Co., Ltd. has received your technical inquiry and will respond via email.
      </p>
      <Link
        href="/products"
        className="inline-flex h-11 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
      >
        Browse Product Catalogue
      </Link>
    </section>
  )
}
