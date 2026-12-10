import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  buildBoundedSeoDescription,
  buildBoundedSeoTitle,
  getPublishedArticleBySlug,
  getTenantSiteData,
  resolveSiteBaseUrl,
} from '@/lib/catalog'
import { isLocaleEnabled } from '@/lib/i18n'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const tenant = await getTenantSiteData(locale)
  if (!isLocaleEnabled(tenant, locale)) return {}
  const article = await getPublishedArticleBySlug(slug, locale)
  if (!article) return {}
  return {
    title: { absolute: buildBoundedSeoTitle(article.seoTitle || article.title) },
    description: buildBoundedSeoDescription(article.seoDescription || article.excerpt || article.title),
    alternates: { canonical: `${resolveSiteBaseUrl(tenant.domain)}/${locale}/news/${article.slug}` },
  }
}

export default async function LocalizedArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const tenant = await getTenantSiteData(locale)
  if (!isLocaleEnabled(tenant, locale)) notFound()

  const article = await getPublishedArticleBySlug(slug, locale)
  if (!article) notFound()

  return (
    <article className="bg-background py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold md:text-4xl">{article.title}</h1>
        {article.excerpt && <p className="mt-4 text-lg text-muted-foreground">{article.excerpt}</p>}
        <div className="mt-8 space-y-4">
          {article.content.split(/\n{2,}/).map((para, idx) => (
            <p key={idx} className="leading-relaxed text-muted-foreground">
              {para}
            </p>
          ))}
        </div>
      </div>
    </article>
  )
}
