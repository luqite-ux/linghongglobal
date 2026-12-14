import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CASES, ECOSYSTEM } from '@/lib/site-data'

export function CasesSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section id="cases" data-section-id="cases-and-partner-ecosystem" className="border-b border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!standalone && (
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">Customer deliveries</p>
              <h2 className="mt-3 text-balance text-3xl font-bold md:text-4xl">Milestone programs shipped between 2010 and 2024</h2>
            </div>
            <Link href="/cases" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              All case studies <ArrowRight className="size-4" />
            </Link>
          </div>
        )}

        <ol className="mt-10 border-t border-border">
          {CASES.map((c) => (
            <li key={c.partner} className="grid gap-1 border-b border-border py-5 sm:grid-cols-[96px_1fr_1.4fr] sm:items-baseline sm:gap-6">
              <span className="font-mono text-lg font-semibold text-primary">{c.year}</span>
              <h3 className="text-lg font-bold">{c.partner}</h3>
              <p className="text-base text-muted-foreground">{c.program}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Tier-1 and OEM ecosystem</h3>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {ECOSYSTEM.map((partner) => (
              <li
                key={partner.name}
                className="flex h-24 items-center justify-center rounded-lg border border-border bg-white px-4 py-3 transition-colors hover:border-primary/40"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  width={480}
                  height={180}
                  className="max-h-14 w-auto max-w-full object-contain"
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
