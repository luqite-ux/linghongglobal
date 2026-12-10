import type { MetadataRoute } from 'next'
import { getBackendProducts, getPublishedArticles, resolveSiteBaseUrl } from '@/lib/catalog'

export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, articles] = await Promise.all([
    getBackendProducts('en'),
    getPublishedArticles('en'),
  ])
  const base = resolveSiteBaseUrl()
  const now = new Date()

  const staticPaths = [
    '/',
    '/products',
    '/capabilities',
    '/cases',
    '/certifications',
    '/about',
    '/faq',
    '/news',
    '/contact',
  ]

  return [
    ...staticPaths.map((p) => ({
      url: `${base}${p === '/' ? '' : p}`,
      lastModified: now,
      changeFrequency: (p === '/' || p === '/products' || p === '/news' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
      priority: p === '/' ? 1.0 : p === '/products' ? 0.9 : 0.8,
    })),
    ...products.map((p) => ({
      url: `${base}/products/${p.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    ...articles.map((a) => ({
      url: `${base}/news/${a.slug}`,
      lastModified: a.publishedAt ? new Date(a.publishedAt) : now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
