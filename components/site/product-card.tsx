import Link from 'next/link'
import { CATEGORIES, type Product } from '@/lib/site-data'

export function ProductCard({ product }: { product: Product }) {
  const category = CATEGORIES.find((c) => c.key === product.category)
  const cover = product.fit === 'cover'
  return (
    <Link href={`/products/${product.slug}`} className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-primary">
      <div className="aspect-[4/3] w-full shrink-0 overflow-hidden border-b border-border bg-background">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image || '/placeholder.svg'}
          alt={product.name}
          className={cover ? 'h-full w-full object-cover' : 'h-full w-full object-contain p-3'}
          style={cover ? { objectPosition: product.pos } : undefined}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-sm text-copper">{category?.short}</p>
        <h3 className="mt-2 line-clamp-2 text-base font-bold leading-snug group-hover:text-primary">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
        <span className="mt-auto pt-4 text-sm font-semibold text-primary">View specifications</span>
      </div>
    </Link>
  )
}
