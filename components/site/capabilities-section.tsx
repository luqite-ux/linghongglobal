import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ASSETS, EQUIPMENT } from '@/lib/site-data'

export function CapabilitiesSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section id="capabilities" className="border-b border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!standalone && (
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">Fleet, tooling & metrology</p>
              <h2 className="mt-3 text-balance text-3xl font-bold md:text-4xl">Everything from die to measurement report under one roof</h2>
            </div>
            <Link href="/capabilities" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              Full capabilities <ArrowRight className="size-4" />
            </Link>
          </div>
        )}

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <figure className="overflow-hidden rounded-lg border border-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.banner2 || '/placeholder.svg'} alt="Robotic stamping line with yellow robot arms beside large presses" className="aspect-[16/9] w-full object-cover object-right" loading="lazy" />
            <figcaption className="border-t border-border px-5 py-3 text-sm text-muted-foreground">Robotic 250T and 315T stamping lines</figcaption>
          </figure>
          <figure className="overflow-hidden rounded-lg border border-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.banner3 || '/placeholder.svg'} alt="Hexagon coordinate measuring machine inspecting a stamped part" className="aspect-[16/9] w-full object-cover object-right" loading="lazy" />
            <figcaption className="border-t border-border px-5 py-3 text-sm text-muted-foreground">QC metrology laboratory</figcaption>
          </figure>
        </div>

        <ul className="mt-10 grid border-t border-border md:grid-cols-2 md:gap-x-12">
          {EQUIPMENT.map((e) => (
            <li key={e.name} className="flex items-baseline justify-between gap-4 border-b border-border py-4">
              <div>
                <p className="text-base font-semibold">{e.name}</p>
                <p className="text-sm text-muted-foreground">{e.note}</p>
              </div>
              <span className="shrink-0 font-mono text-sm font-medium text-copper">{e.qty}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
