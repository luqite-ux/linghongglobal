import type { Metadata } from 'next'
import Link from 'next/link'
import { PageIntro } from '@/components/site/page-intro'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { getPublishedArticles, getTenantSiteData } from '@/lib/catalog'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'News',
  description: 'Company updates and engineering articles from Kunshan Linghong Hardware Co., Ltd.',
  alternates: { canonical: '/news' },
}

export default async function NewsPage() {
  const [articles, tenant] = await Promise.all([
    getPublishedArticles('en'),
    getTenantSiteData('en'),
  ])

  return (
    <>
      <PageIntro
        eyebrow="News"
        title="Company news &amp; engineering updates"
        description={`Technical updates and company announcements from ${tenant.legalName.replace(/\.+$/, '')}.`}
      />
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {articles.length === 0 ? (
            <div className="mx-auto max-w-3xl">
              <Empty className="border border-border">
                <EmptyHeader>
                  <EmptyTitle>No news published yet</EmptyTitle>
                  <EmptyDescription>
                    Announcements and technical articles will appear here once they are published.
                  </EmptyDescription>
                </EmptyHeader>
                <Link href="/contact" className="text-sm font-semibold text-primary hover:underline">
                  Contact our team
                </Link>
              </Empty>
            </div>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <li key={article.id} className="h-full">
                  <Link
                    href={`/news/${article.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-primary"
                  >
                    <div className="aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-border bg-[#faf9f6]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={article.featuredImage || tenant.bannerUrls[0] || '/placeholder.svg'}
                        alt={article.title}
                        width={800}
                        height={500}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      {article.publishedAt && (
                        <time
                          dateTime={article.publishedAt}
                          className="font-mono text-xs text-muted-foreground"
                        >
                          {article.publishedAt.slice(0, 10)}
                        </time>
                      )}
                      <h2 className="mt-2 line-clamp-2 text-lg font-bold leading-snug group-hover:text-primary">
                        {article.title}
                      </h2>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {article.excerpt}
                      </p>
                      <span className="mt-auto pt-5 text-sm font-semibold text-primary">
                        Read article
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}
