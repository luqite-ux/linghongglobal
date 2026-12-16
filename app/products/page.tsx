import type { Metadata } from 'next'
import Link from 'next/link'
import { PageIntro } from '@/components/site/page-intro'
import { ProductCard } from '@/components/site/product-card'
import {
  getBackendCategories,
  getBackendProducts,
  LEGACY_CATEGORY_SLUG_MAP,
  resolveSiteBaseUrl,
} from '@/lib/catalog'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { cn } from '@/lib/utils'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Fourteen stamping and copper busbar series: EV/ESS busbars, electrode collectors, automotive stampings and precision hardware.',
  alternates: { canonical: '/products' },
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const [{ category }, categories, products] = await Promise.all([
    searchParams,
    getBackendCategories('en'),
    getBackendProducts('en'),
  ])

  const normalizedSlug = category ? LEGACY_CATEGORY_SLUG_MAP[category] ?? category : undefined
  const active = normalizedSlug ? categories.find((c) => c.slug === normalizedSlug) : undefined
  const list = active ? products.filter((p) => p.categorySlug === active.slug) : products
  const shortMap = new Map(categories.map((c) => [c.slug, c.short]))
  const baseUrl = resolveSiteBaseUrl()

  const breadcrumbs = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'Products', url: `${baseUrl}/products` },
    ...(active ? [{ name: active.name, url: `${baseUrl}/products?category=${active.slug}` }] : []),
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }}
      />
      <PageIntro
        eyebrow="Products"
        title={active ? active.name : 'Stampings and copper busbar assemblies'}
        description={
          active
            ? active.description
            : 'Fourteen product series built to customer drawing from our Kunshan factory. Send a drawing for a specification review.'
        }
      />
      <section className="bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Product families" className="flex flex-wrap gap-2">
            <Link
              href="/products"
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium',
                !active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border hover:border-foreground/40',
              )}
            >
              All series
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/products?category=${c.slug}`}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium',
                  active?.slug === c.slug
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border hover:border-foreground/40',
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
