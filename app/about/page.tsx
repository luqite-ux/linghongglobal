import type { Metadata } from 'next'
import Link from 'next/link'
import { PageIntro } from '@/components/site/page-intro'
import { getTenantSiteData } from '@/lib/catalog'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'About',
  description:
    'Kunshan Linghong Hardware Co., Ltd. is a direct manufacturer of precision metal stampings and EV/ESS copper busbar assemblies in Kunshan, Jiangsu.',
  alternates: { canonical: '/about' },
}

export default async function AboutPage() {
  const tenant = await getTenantSiteData('en')

  const facts = [
    ['Legal entity', tenant.legalName],
    ['Unified Social Credit Code', tenant.uscc],
    ['Registered capital', '5,000,000 RMB'],
    ['Company established', tenant.establishedDate],
    ['Stamping heritage', `Since ${tenant.heritageYear}`],
    ['Facility', '8,300 m², Building 4, No. 588 Xinghui Road, Kunshan EDZ'],
    ['Robotic press fleet', '18+ lines (250T-315T) & 600T hydraulic press'],
    ['Quality registration', 'IATF 16949:2016 (No. 0546870)'],
  ]

  return (
    <>
      <PageIntro
        eyebrow="About"
        title="A direct manufacturer of stampings, tooling and copper busbars"
        description={`${tenant.legalName} produces precision stampings and insulated busbar assemblies for new energy, automotive and appliance customers.`}
      />
      <section className="bg-background py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              Operating from an 8,300 m² manufacturing facility in Kunshan Economic Development Zone (Suzhou, Jiangsu), we trace our stamping fabrication roots to 2009 and incorporated Kunshan Linghong Hardware Co., Ltd. on August 23, 2016.
            </p>
            <p>
              We design, machine, wire-cut and maintain progressive dies in-house, run ten 315T and eight 250T robotic stamping lines alongside a 600T press, and finish parts with forming, vulcanized rubber insulation, PVC dip coating, insert molding, welding and CMM dimensional inspection under one roof.
            </p>
            <p>
              Our quality management system is certified to IATF 16949:2016 (Certificate No. 0546870 / CASC 2024A4634), supported by Hexagon Explorer CMM, Weihong optical VMM, Giant Force salt-spray chamber and DANA tensile testing.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact#rfq-form"
                className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Talk to our engineers
              </Link>
              <Link
                href="/capabilities"
                className="inline-flex h-11 items-center rounded-md border border-border px-5 text-sm font-semibold text-foreground hover:border-primary hover:text-primary"
              >
                View press &amp; tool room photos
              </Link>
            </div>
          </div>
          <div>
            <div className="overflow-hidden rounded-lg border border-border bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tenant.facilityStampingUrl || tenant.factoryGallery[0] || '/placeholder.svg'}
                alt="Robotic stamping line at Kunshan Linghong Hardware factory"
                width={1600}
                height={900}
                className="aspect-[16/9] w-full object-cover object-center"
              />
            </div>
            <dl className="mt-6 border-t border-border">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-b border-border py-3 text-sm">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-mono font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  )
}
