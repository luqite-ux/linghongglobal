import Link from 'next/link'
import { ASSETS, CATEGORIES, COMPANY, NAV_LINKS } from '@/lib/site-data'

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <Link href="/" aria-label="Kunshan Linghong Hardware home" className="inline-flex rounded-md bg-background p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.logo || '/placeholder.svg'} alt="LH Kunshan Linghong Hardware logo" className="h-10 w-auto object-contain" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-background/70">
            Direct manufacturer of precision metal stampings, in-house progressive dies and insulated EV/ESS copper busbar assemblies.
          </p>
          <address className="mt-6 space-y-1.5 text-sm not-italic text-background/80">
            <p>{COMPANY.address}</p>
            <p>
              Tel: <a href={`tel:${COMPANY.tel.replace(/-/g, '')}`} className="font-mono hover:underline">{COMPANY.tel}</a>
            </p>
            <p>
              Mobile: <a href={`tel:${COMPANY.mobile.replace(/-/g, '')}`} className="font-mono hover:underline">{COMPANY.mobile}</a>
            </p>
            <p>
              Email: <a href={`mailto:${COMPANY.email}`} className="hover:underline">{COMPANY.email}</a>
            </p>
          </address>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-background">Company</h2>
          <ul className="mt-4 space-y-2 text-sm text-background/70">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-background">{l.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/news" className="hover:text-background">News</Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-background">Product Families</h2>
          <ul className="mt-4 space-y-2 text-sm text-background/70">
            {CATEGORIES.map((c) => (
              <li key={c.key}>
                <Link href={`/products?category=${c.key}`} className="hover:text-background">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-background/15">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-background/60 sm:px-6 lg:px-8">
          © 2026 Kunshan Linghong Hardware Co., Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
