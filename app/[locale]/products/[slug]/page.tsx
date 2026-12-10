import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductGallery } from '@/components/site/product-gallery'
import { ContactSection } from '@/components/site/contact-block'
import {
  buildBoundedSeoDescription,
  buildBoundedSeoTitle,
  getBackendProductBySlug,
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
  const product = await getBackendProductBySlug(slug, locale)
  if (!product) return {}
  return {
    title: { absolute: buildBoundedSeoTitle(product.seoTitle || product.name) },
    description: buildBoundedSeoDescription(product.seoDescription || product.overview),
    alternates: { canonical: `${resolveSiteBaseUrl(tenant.domain)}/${locale}/products/${product.slug}` },
  }
}

export default async function LocalizedProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const tenant = await getTenantSiteData(locale)
  if (!isLocaleEnabled(tenant, locale)) notFound()

  const product = await getBackendProductBySlug(slug, locale)
  if (!product) notFound()

  return (
    <>
      <section className="bg-background py-14">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <ProductGallery images={product.gallery} productName={product.name} />
          <div>
            <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">
              {product.categoryName}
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
            </dl>
          </div>
        </div>
      </section>
      <ContactSection initialSpec={product.name} heading={false} formId={`product-rfq-${locale}`} company={tenant} />
    </>
  )
}
