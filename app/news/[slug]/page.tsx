import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import {
  buildBoundedSeoDescription,
  buildBoundedSeoTitle,
  getPublishedArticleBySlug,
  getTenantSiteData,
  resolveSiteBaseUrl,
} from '@/lib/catalog'
import { buildArticleSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { adapterConfig } from '@/lib/site-content/site-content'
import { loadEntryRedirect } from '@/lib/site-content/transport'

type Props = { params: Promise<{ slug: string }> }

export const dynamic = 'force-dynamic'
export const dynamicParams = true

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = await getPublishedArticleBySlug(slug, 'en')
  if (!article) return { title: 'Article Not Found' }
  return {
    title: { absolute: buildBoundedSeoTitle(article.seoTitle || article.title) },
    description: buildBoundedSeoDescription(article.seoDescription || article.excerpt || article.title),
    ...(article.seoKeywords?.length ? { keywords: article.seoKeywords } : {}),
    alternates: {
      canonical: `${resolveSiteBaseUrl()}/news/${article.slug}`,
    },
  }
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getPublishedArticleBySlug(slug, 'en')
  if (!article) {
    let target: string | null = null
    try {
      target = await loadEntryRedirect(adapterConfig(), 'article', slug)
    } catch {
      // Ignore redirect lookup errors and render 404
    }
    if (target && target !== slug) permanentRedirect(`/news/${target}`)
    notFound()
  }

  const tenant = await getTenantSiteData('en')
  const baseUrl = resolveSiteBaseUrl(tenant.domain)
  const articleUrl = `${baseUrl}/news/${article.slug}`

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'News', url: `${baseUrl}/news` },
    { name: article.title, url: articleUrl },
  ])

  const articleSchema = buildArticleSchema({
    headline: article.title,
    description: article.seoDescription || article.excerpt || article.title,
    url: articleUrl,
    image: article.featuredImage || undefined,
    datePublished: article.publishedAt || article.createdAt,
    dateModified: article.publishedAt || article.createdAt,
    authorName: tenant.legalName,
    publisherName: tenant.brandName,
    publisherLogo: tenant.logoUrl,
  })

  const looksHtml = /<(?:p|h2|h3|h4|ul|ol|li|table|blockquote|br)\b/i.test(article.content)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
      />
      <article className="bg-background py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All Company News &amp; Technical Updates
          </Link>
          <p className="mt-6 font-mono text-xs font-medium uppercase tracking-widest text-copper">
            {article.publishedAt ? article.publishedAt.slice(0, 10) : 'Update'}
          </p>
          <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            {article.title}
          </h1>
          {article.excerpt && (
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{article.excerpt}</p>
          )}
          {article.featuredImage && (
            <div className="mt-8 aspect-[16/10] overflow-hidden rounded-lg border border-border bg-[#faf9f6]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.featuredImage}
                alt={article.title}
                width={800}
                height={500}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          {looksHtml ? (
            <div
              className="prose prose-neutral mt-8 max-w-none text-foreground [&_a]:text-primary [&_a]:underline [&_h2]:mt-8 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mt-6 [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-bold [&_p]:mt-4 [&_p]:leading-relaxed [&_p]:text-muted-foreground"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          ) : (
            <div className="mt-8 space-y-4">
              {article.content.split(/\n{2,}/).map((para, idx) => (
                <p key={idx} className="leading-relaxed text-muted-foreground">
                  {para}
                </p>
              ))}
            </div>
          )}
        </div>
      </article>
    </>
  )
}
