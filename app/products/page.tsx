import type { Metadata } from 'next'
import Link from 'next/link'
import { PageIntro } from '@/components/site/page-intro'
import { ProductCard } from '@/components/site/product-card'
import { CATEGORIES, PRODUCTS } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Products',
  description: 'Twelve stamping and copper busbar series: EV/ESS busbars, electrode collectors, automotive stampings and precision hardware.',
}

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams
  const active = CATEGORIES.find((c) => c.key === category)
  const list = active ? PRODUCTS.filter((p) => p.category === active.key) : PRODUCTS

  return (
    <>
      <PageIntro eyebrow="Products" title={active ? active.name : 'Stampings and copper busbar assemblies'} description={active ? active.description : 'Twelve product series built to customer drawing from our Kunshan factory. Send a drawing for a specification review.'} />
      <section className="bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Product families" className="flex flex-wrap gap-2">
            <Link href="/products" className={cn('rounded-full border px-4 py-2 text-sm font-medium', !active ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-foreground/40')}>
              All series
            </Link>
            {CATEGORIES.map((c) => (
              <Link key={c.key} href={`/products?category=${c.key}`} className={cn('rounded-full border px-4 py-2 text-sm font-medium', active?.key === c.key ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-foreground/40')}>
                {c.short}
              </Link>
            ))}
          </nav>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
