import Link from 'next/link'
import { ASSETS, CATEGORIES, COMPANY, NAV_LINKS } from '@/lib/site-data'

export function SiteFooter() {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="border-t border-border bg-[#f6f5f2] text-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <Link href="/" aria-label="Kunshan Linghong Hardware home" className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.logo || '/placeholder.svg'} alt="LH Kunshan Linghong Hardware logo" className="h-10 w-auto object-contain" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Direct manufacturer of precision metal stampings, in-house progressive dies and insulated EV/ESS copper busbar assemblies.
          </p>
          <address className="mt-6 space-y-1.5 text-sm not-italic text-muted-foreground">
            <p className="text-foreground/90">{COMPANY.address}</p>
            <p>
              <span>Tel: </span>
              <a href={`tel:${COMPANY.tel.replace(/-/g, '')}`} className="font-mono text-foreground hover:text-primary hover:underline">
                {COMPANY.tel}
              </a>
            </p>
            <p>
              <span>Mobile: </span>
              <a href={`tel:${COMPANY.mobile.replace(/-/g, '')}`} className="font-mono text-foreground hover:text-primary hover:underline">
                {COMPANY.mobile}
              </a>
            </p>
            <p>
              <span>Email: </span>
              <a href={`mailto:${COMPANY.email}`} className="text-foreground hover:text-primary hover:underline">
                {COMPANY.email}
              </a>
            </p>
          </address>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">Company</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-primary">{l.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/news" className="transition-colors hover:text-primary">News</Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">Product Families</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {CATEGORIES.map((c) => (
              <li key={c.key}>
                <Link href={`/products?category=${c.key}`} className="transition-colors hover:text-primary">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-muted-foreground sm:px-6 lg:px-8">
          © {currentYear} Kunshan Linghong Hardware Co., Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
