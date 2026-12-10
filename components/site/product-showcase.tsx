'use client'

import Link from 'next/link'
import { useState, type CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import type { CategoryRecord, ProductRecord } from '@/lib/catalog'
import { cn } from '@/lib/utils'
import { ProductCard } from './product-card'

export function ProductShowcase({
  categories,
  products,
  heading = 'Twelve stamping and busbar series built to drawing',
  description = 'Select a manufacturing family below or inspect technical specifications, MOQ and multi-angle part views on any series.',
  headingStyle,
  descriptionStyle,
}: {
  categories: CategoryRecord[]
  products: ProductRecord[]
  heading?: string
  description?: string
  headingStyle?: CSSProperties
  descriptionStyle?: CSSProperties
}) {
  const [active, setActive] = useState<string>('all')
  const shortMap = new Map(categories.map((c) => [c.slug, c.short]))
  const list = active === 'all' ? products : products.filter((p) => p.categorySlug === active)

  return (
    <section id="products" data-section-id="product-portfolio-showcase" className="border-b border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">
              Product families
            </p>
            <h2
              style={headingStyle}
              className="hq-typo mt-3 text-balance text-3xl font-bold md:text-4xl"
            >
              {heading}
            </h2>
            <p
              style={descriptionStyle}
              className="hq-typo mt-3 text-base leading-relaxed text-muted-foreground"
            >
              {description}
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            View full catalogue <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/products?category=${c.slug}`}
              className="bg-background p-5 transition-colors hover:bg-[#faf9f6]"
            >
              <h3 className="text-base font-bold">{c.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
            </Link>
          ))}
        </div>

        <div role="tablist" aria-label="Filter products by family" className="mt-10 flex flex-wrap gap-2">
          {[{ slug: 'all', label: 'All series' }, ...categories.map((c) => ({ slug: c.slug, label: c.short }))].map(
            (t) => (
              <button
                key={t.slug}
                type="button"
                role="tab"
                aria-selected={active === t.slug}
                onClick={() => setActive(t.slug)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  active === t.slug
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border hover:border-foreground/40',
                )}
              >
                {t.label}
              </button>
            ),
          )}
        </div>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} categoryShort={shortMap.get(p.categorySlug)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
