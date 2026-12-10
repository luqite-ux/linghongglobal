import { notFound } from 'next/navigation'
import { getPublishedArticleBySlug, getTenantSiteData } from '@/lib/catalog'
import { isLocaleEnabled } from '@/lib/i18n'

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
