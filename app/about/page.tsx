import type { Metadata } from 'next'
import Link from 'next/link'
import { PageIntro } from '@/components/site/page-intro'
import { ASSETS, COMPANY } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'About',
  description: 'Kunshan Linghong Hardware Co., Ltd. is a direct manufacturer of precision metal stampings and EV/ESS copper busbar assemblies.',
}

const FACTS = [
  ['Stamping heritage', 'Since 2009'],
  ['Company established', '2016'],
  ['Facility', '5,300 m², Kunshan EDZ'],
  ['Robotic lines', '18+, up to 600T'],
  ['Quality system', 'IATF 16949:2016'],
]

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title="A direct manufacturer of stampings, tooling and copper busbars" description={`${COMPANY.name} produces precision stampings and insulated busbar assemblies for new energy, automotive and appliance customers.`} />
      <section className="bg-background py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>We design and maintain progressive dies in-house, run robotic 250T and 315T stamping lines plus a 600T press, and finish parts with forming, insulation, assembly and measurement in the same facility.</p>
            <p>Our busbar range covers vulcanized rubber, PVC dip-coated and insert-molded PA66+GF assemblies. Our stamping range covers EV battery trays, seat frames, hinges, latches and precision hardware brackets.</p>
            <p>Our quality system is registered to IATF 16949:2016, and inspection is supported by Hexagon CMM, optical VMM, salt-spray and tensile testing equipment.</p>
            <Link href="/contact#rfq-form" className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Talk to our engineers
            </Link>
          </div>
          <div>
            <div className="overflow-hidden rounded-lg border border-border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ASSETS.banner2 || '/placeholder.svg'} alt="Robotic stamping line at the Kunshan factory" className="aspect-[16/9] w-full object-cover object-right" />
            </div>
            <dl className="mt-6 border-t border-border">
              {FACTS.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-b border-border py-3 text-sm">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-mono font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  )
}
