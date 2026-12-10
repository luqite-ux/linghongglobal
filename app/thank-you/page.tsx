import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Thank You',
  description: 'Your RFQ specification has been submitted to Kunshan Linghong Hardware Co., Ltd.',
  robots: { index: false, follow: false },
}

export default function ThankYouPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-28 text-center">
      <CheckCircle2 className="size-14 text-primary" aria-hidden="true" />
      <h1 className="text-3xl font-bold md:text-4xl">Thank you for your RFQ</h1>
      <p className="text-base leading-relaxed text-muted-foreground">
        Our engineering team at Kunshan Linghong Hardware Co., Ltd. has received your technical inquiry and will respond via email with feasibility, tooling options, MOQ and sample timing.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Link
          href="/products"
          className="inline-flex h-11 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Browse Product Catalogue
        </Link>
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-md border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          Return Home
        </Link>
      </div>
    </section>
  )
}
