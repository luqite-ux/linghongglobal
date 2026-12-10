import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageIntro } from '@/components/site/page-intro'
import { getPublishedArticles, getTenantSiteData, resolveSiteBaseUrl } from '@/lib/catalog'
import { isLocaleEnabled } from '@/lib/i18n'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const tenant = await getTenantSiteData(locale)
  if (!isLocaleEnabled(tenant, locale)) return {}
  return {
    title: 'News',
    alternates: { canonical: `${resolveSiteBaseUrl(tenant.domain)}/${locale}/news` },
  }
}

export default async function LocalizedNewsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const tenant = await getTenantSiteData(locale)
  if (!isLocaleEnabled(tenant, locale)) notFound()

  const articles = await getPublishedArticles(locale)
  return (
    <>
      <PageIntro eyebrow="News" title={tenant.siteTitle} description={tenant.siteDescription} />
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <li key={article.id} className="h-full">
                <Link
                  href={`/${locale}/news/${article.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background p-6"
                >
                  <h2 className="line-clamp-2 text-lg font-bold">{article.title}</h2>
                  <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{article.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
