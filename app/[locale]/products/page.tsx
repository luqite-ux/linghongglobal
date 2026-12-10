import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageIntro } from '@/components/site/page-intro'
import { ProductCard } from '@/components/site/product-card'
import {
  getBackendCategories,
  getBackendProducts,
  getTenantSiteData,
  resolveSiteBaseUrl,
} from '@/lib/catalog'
import { isLocaleEnabled } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const tenant = await getTenantSiteData(locale)
  if (!isLocaleEnabled(tenant, locale)) return {}
  return {
    title: 'Products',
    alternates: { canonical: `${resolveSiteBaseUrl(tenant.domain)}/${locale}/products` },
  }
}

export default async function LocalizedProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ category?: string }>
}) {
  const [{ locale }, { category }] = await Promise.all([params, searchParams])
  const tenant = await getTenantSiteData(locale)
  if (!isLocaleEnabled(tenant, locale)) notFound()

  const [categories, products] = await Promise.all([
    getBackendCategories(locale),
    getBackendProducts(locale),
  ])
  const active = category ? categories.find((c) => c.slug === category) : undefined
  const list = active ? products.filter((p) => p.categorySlug === active.slug) : products
  const shortMap = new Map(categories.map((c) => [c.slug, c.short]))

  return (
    <>
      <PageIntro
        eyebrow="Products"
        title={active ? active.name : 'Stampings and copper busbar assemblies'}
        description={active ? active.description : tenant.siteDescription}
      />
      <section className="bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Product families" className="flex flex-wrap gap-2">
            <Link
              href={`/${locale}/products`}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium',
                !active ? 'border-primary bg-primary text-primary-foreground' : 'border-border',
              )}
            >
              All series
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/${locale}/products?category=${c.slug}`}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium',
                  active?.slug === c.slug ? 'border-primary bg-primary text-primary-foreground' : 'border-border',
                )}
              >
                {c.short}
              </Link>
            ))}
          </nav>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} categoryShort={shortMap.get(p.categorySlug)} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
