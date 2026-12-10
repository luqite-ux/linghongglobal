import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { Check, ChevronRight } from 'lucide-react'
import { ProductCard } from '@/components/site/product-card'
import { ProductGallery } from '@/components/site/product-gallery'
import { PrintSpecButton } from '@/components/site/print-spec-button'
import { ContactSection } from '@/components/site/contact-block'
import {
  buildBoundedSeoDescription,
  buildBoundedSeoTitle,
  getBackendCategories,
  getBackendProductBySlug,
  getBackendProducts,
  getTenantSiteData,
  LEGACY_PRODUCT_SLUG_MAP,
  resolveSiteBaseUrl,
} from '@/lib/catalog'
import { buildB2BProductSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { adapterConfig } from '@/lib/site-content/site-content'
import { loadEntryRedirect } from '@/lib/site-content/transport'

export const revalidate = 60

export async function generateStaticParams() {
  const products = await getBackendProducts('en')
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const canonicalSlug = LEGACY_PRODUCT_SLUG_MAP[slug] ?? slug
  const p = await getBackendProductBySlug(canonicalSlug, 'en')
  return p
    ? {
        title: { absolute: buildBoundedSeoTitle(p.seoTitle || p.name) },
        description: buildBoundedSeoDescription(p.seoDescription || p.overview),
        alternates: {
          canonical: `${resolveSiteBaseUrl()}/products/${p.slug}`,
        },
      }
    : {}
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (LEGACY_PRODUCT_SLUG_MAP[slug]) {
    permanentRedirect(`/products/${LEGACY_PRODUCT_SLUG_MAP[slug]}`)
  }

  const [product, categories, allProducts, tenant] = await Promise.all([
    getBackendProductBySlug(slug, 'en'),
    getBackendCategories('en'),
    getBackendProducts('en'),
    getTenantSiteData('en'),
  ])

  if (!product) {
    let nextSlug: string | null = null
    try {
      nextSlug = await loadEntryRedirect(
        adapterConfig(),
        'product',
        slug,
        (input, init) => fetch(input, { ...init, cache: undefined, next: { revalidate: 60 } }),
      )
    } catch {
      // Fall through to 404 when redirect lookup unavailable
    }
    if (nextSlug && nextSlug !== slug) permanentRedirect(`/products/${nextSlug}`)
    notFound()
  }

  const category = categories.find((c) => c.slug === product.categorySlug)
  const shortMap = new Map(categories.map((c) => [c.slug, c.short]))
  const related = allProducts
    .filter((p) => p.categorySlug === product.categorySlug && p.slug !== product.slug)
    .slice(0, 4)

  const baseUrl = resolveSiteBaseUrl(tenant.domain)
  const productUrl = `${baseUrl}/products/${product.slug}`

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'Products', url: `${baseUrl}/products` },
    ...(category
      ? [{ name: category.short, url: `${baseUrl}/products?category=${category.slug}` }]
      : []),
    { name: product.name, url: productUrl },
  ])

  const productSchema = buildB2BProductSchema({
    name: product.name,
    sku: product.slug.toUpperCase(),
    url: productUrl,
    image: product.gallery.length > 0 ? product.gallery : product.image,
    brandName: tenant.brandName,
    manufacturerName: tenant.legalName,
    description: product.description || product.overview,
    category: category?.name || product.categoryName,
    additionalProperty: [
      ...product.specs.map(([name, value]) => ({ name, value })),
      { name: 'MOQ', value: product.moq },
      { name: 'Sample lead time', value: product.sampleLeadTime },
      { name: 'Mass production lead time', value: product.massProductionLeadTime },
    ],
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(productSchema) }}
      />

      <div className="border-b border-border bg-background">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-7xl flex-wrap items-center gap-1 px-4 py-4 text-sm text-muted-foreground sm:px-6 lg:px-8"
        >
          <Link href="/products" className="hover:text-primary">
            Products
          </Link>
          <ChevronRight className="size-4" aria-hidden="true" />
          <Link href={`/products?category=${product.categorySlug}`} className="hover:text-primary">
            {category?.short || product.categoryName}
          </Link>
          <ChevronRight className="size-4" aria-hidden="true" />
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      <section className="bg-background py-14">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <ProductGallery images={product.gallery} productName={product.name} />

          <div>
            <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">
              {category?.name || product.categoryName}
            </p>
            <h1 className="mt-3 text-balance text-3xl font-bold md:text-4xl">{product.name}</h1>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              {product.description || product.overview}
            </p>

            <dl className="mt-8 border-t border-border">
              {product.specs.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-border py-3 sm:grid-cols-[180px_1fr]">
                  <dt className="text-sm text-muted-foreground">{k}</dt>
                  <dd className="text-base font-medium">{v}</dd>
                </div>
              ))}
              <div className="grid gap-1 border-b border-border py-3 sm:grid-cols-[180px_1fr]">
                <dt className="text-sm text-muted-foreground">MOQ / Sample / Mass</dt>
                <dd className="font-mono text-base font-medium">
                  {product.moq} / {product.sampleLeadTime} / {product.massProductionLeadTime}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#rfq-form"
                className="inline-flex h-12 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Request Quote for This Product
              </Link>
              <PrintSpecButton />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Final tolerances, plating thickness and packaging are verified against your drawing during quotation.
            </p>
          </div>
        </div>

        {(product.features.length > 0 || product.applications.length > 0 || product.advantages.length > 0) && (
          <div className="mx-auto mt-14 grid max-w-7xl gap-8 border-t border-border px-4 pt-12 sm:px-6 md:grid-cols-3 lg:px-8">
            {product.features.length > 0 && (
              <div className="rounded-lg border border-border bg-[#faf9f6] p-6">
                <h2 className="text-base font-bold">Manufacturing Features</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {product.applications.length > 0 && (
              <div className="rounded-lg border border-border bg-[#faf9f6] p-6">
                <h2 className="text-base font-bold">Target Applications</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                  {product.applications.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-copper" aria-hidden="true" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {product.advantages.length > 0 && (
              <div className="rounded-lg border border-border bg-[#faf9f6] p-6">
                <h2 className="text-base font-bold">Production Advantages</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                  {product.advantages.map((adv) => (
                    <li key={adv} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </section>

      {related.length > 0 && (
        <section className="border-t border-border bg-background py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold">Related series</h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} categoryShort={shortMap.get(p.categorySlug)} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="border-t border-border">
        <ContactSection initialSpec={product.name} heading={false} formId="product-rfq" company={tenant} />
      </div>
    </>
  )
}
