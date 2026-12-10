import type { Metadata } from 'next'
import Link from 'next/link'
import { PageIntro } from '@/components/site/page-intro'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'

export const metadata: Metadata = {
  title: 'News',
  description: 'Company news from Kunshan Linghong Hardware Co., Ltd.',
}

export default function NewsPage() {
  return (
    <>
      <PageIntro eyebrow="News" title="Company news" />
      <section className="bg-background py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Empty className="border border-border">
            <EmptyHeader>
              <EmptyTitle>No news published yet</EmptyTitle>
              <EmptyDescription>Announcements and company updates will appear here once they are published.</EmptyDescription>
            </EmptyHeader>
            <Link href="/contact" className="text-sm font-semibold text-primary hover:underline">Contact our team</Link>
          </Empty>
        </div>
      </section>
    </>
  )
}
