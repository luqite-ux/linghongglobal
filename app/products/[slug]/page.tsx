import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { ProductCard } from '@/components/site/product-card'
import { ContactSection } from '@/components/site/contact-block'
import { CATEGORIES, PRODUCTS } from '@/lib/site-data'

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = PRODUCTS.find((x) => x.slug === slug)
  return p ? { title: p.name, description: p.summary } : {}
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = PRODUCTS.find((p) => p.slug === slug)
  if (!product) notFound()
  const category = CATEGORIES.find((c) => c.key === product.category)
  const related = PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4)
  const cover = product.fit === 'cover'

  return (
    <>
      <div className="border-b border-border bg-background">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl flex-wrap items-center gap-1 px-4 py-4 text-sm text-muted-foreground sm:px-6 lg:px-8">
          <Link href="/products" className="hover:text-primary">Products</Link>
          <ChevronRight className="size-4" aria-hidden="true" />
          <Link href={`/products?category=${product.category}`} className="hover:text-primary">{category?.short}</Link>
          <ChevronRight className="size-4" aria-hidden="true" />
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      <section className="bg-background py-14">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="aspect-[4/3] overflow-hidden rounded-lg border border-border bg-background">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image || '/placeholder.svg'}
              alt={product.name}
              className={cover ? 'h-full w-full object-cover' : 'h-full w-full object-contain p-8'}
              style={cover ? { objectPosition: product.pos } : undefined}
            />
          </div>
          <div>
            <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">{category?.name}</p>
            <h1 className="mt-3 text-balance text-3xl font-bold md:text-4xl">{product.name}</h1>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">{product.summary}</p>

            <dl className="mt-8 border-t border-border">
              {product.specs.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-border py-3 sm:grid-cols-[160px_1fr]">
                  <dt className="text-sm text-muted-foreground">{k}</dt>
                  <dd className="text-base font-medium">{v}</dd>
                </div>
              ))}
              <div className="grid gap-1 border-b border-border py-3 sm:grid-cols-[160px_1fr]">
                <dt className="text-sm text-muted-foreground">MOQ / samples</dt>
                <dd className="font-mono text-base font-medium">2,000 pcs / 20–25 days</dd>
              </div>
            </dl>

            <Link href="#rfq-form" className="mt-8 inline-flex h-12 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Request Quote for This Product
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">Final specifications are confirmed against your drawing during quotation.</p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border bg-background py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold">Related series</h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="border-t border-border">
        <ContactSection initialSpec={product.name} heading={false} />
      </div>
    </>
  )
}
