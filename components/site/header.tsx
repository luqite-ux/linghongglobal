'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { ASSETS, NAV_LINKS } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export interface HeaderCategoryItem {
  slug: string
  name: string
  short: string
  description: string
}

export function SiteHeader({
  categories,
  logoUrl = ASSETS.logo,
  ctaLabel = 'Get Quote',
  navStyle,
}: {
  categories: HeaderCategoryItem[]
  logoUrl?: string
  ctaLabel?: string
  navStyle?: CSSProperties
}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMenuOpen(false)
    setProductsOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setProductsOpen(false)
    }
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setProductsOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Kunshan Linghong Hardware home" className="flex shrink-0 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoUrl || ASSETS.logo}
            alt="LH Kunshan Linghong Hardware logo"
            width={134}
            height={40}
            className="h-10 w-auto object-contain"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) =>
            link.label === 'Products' ? (
              <div
                key={link.href}
                ref={wrapRef}
                className="relative"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <div className="flex items-center">
                  <Link
                    href={link.href}
                    style={navStyle}
                    className={cn(
                      'hq-typo rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary',
                      isActive(link.href) ? 'text-primary' : 'text-foreground',
                    )}
                  >
                    {link.label}
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle product categories"
                    aria-expanded={productsOpen}
                    aria-haspopup="true"
                    onClick={() => setProductsOpen((v) => !v)}
                    className="-ml-2 rounded-md p-1.5 text-muted-foreground hover:text-primary"
                  >
                    <ChevronDown className={cn('size-4 transition-transform', productsOpen && 'rotate-180')} />
                  </button>
                </div>
                {productsOpen && (
                  <div className="absolute left-0 top-full w-80 pt-2">
                    <ul className="rounded-lg border border-border bg-background p-2 shadow-lg">
                      {categories.map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`/products?category=${c.slug}`}
                            className="block rounded-md px-3 py-2.5 hover:bg-[#faf9f6]"
                          >
                            <span className="block text-sm font-medium text-foreground">{c.name}</span>
                            <span className="mt-0.5 line-clamp-1 block text-sm text-muted-foreground">
                              {c.description}
                            </span>
                          </Link>
                        </li>
                      ))}
                      <li className="mt-1 border-t border-border pt-1">
                        <Link
                          href="/products"
                          className="block rounded-md px-3 py-2 text-sm font-medium text-primary hover:bg-[#faf9f6]"
                        >
                          View all 12 product series
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                style={navStyle}
                className={cn(
                  'hq-typo rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary',
                  isActive(link.href) ? 'text-primary' : 'text-foreground',
                )}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact#rfq-form"
            className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {ctaLabel}
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border border-border lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-border bg-background px-4 pb-6 pt-2 lg:hidden"
        >
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-border last:border-0">
                <Link href={link.href} style={navStyle} className="hq-typo block py-3 text-base font-medium">
                  {link.label}
                </Link>
                {link.label === 'Products' && (
                  <ul className="pb-3 pl-3">
                    {categories.map((c) => (
                      <li key={c.slug}>
                        <Link
                          href={`/products?category=${c.slug}`}
                          className="block py-1.5 text-sm text-muted-foreground"
                        >
                          {c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
