'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES, PRODUCTS, type CategoryKey } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { ProductCard } from './product-card'

export function ProductShowcase() {
  const [active, setActive] = useState<CategoryKey | 'all'>('all')
  const list = active === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)

  return (
    <section id="products" className="border-b border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">Product families</p>
            <h2 className="mt-3 text-balance text-3xl font-bold md:text-4xl">Twelve stamping and busbar series built to drawing</h2>
          </div>
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            View full catalogue <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link key={c.key} href={`/products?category=${c.key}`} className="bg-background p-5 transition-colors hover:bg-secondary">
              <h3 className="text-base font-bold">{c.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
            </Link>
          ))}
        </div>

        <div role="tablist" aria-label="Filter products by family" className="mt-10 flex flex-wrap gap-2">
          {[{ key: 'all' as const, label: 'All series' }, ...CATEGORIES.map((c) => ({ key: c.key, label: c.short }))].map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={active === t.key}
              onClick={() => setActive(t.key)}
              className={cn('rounded-full border px-4 py-2 text-sm font-medium transition-colors', active === t.key ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-foreground/40')}
            >
              {t.label}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
