import Link from 'next/link'
import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import { ASSETS, EQUIPMENT } from '@/lib/site-data'
import { FALLBACK_CAPABILITY_GALLERIES } from '@/lib/catalog'

const GALLERY_GROUPS = [
  {
    key: 'equipment',
    title: 'Automated Stamping Press Lines (250T-600T)',
    description: '10x 315T and 8x 250T robotic stamping lines paired with our APE-600 600T press for battery trays and structural frames.',
    captionPrefix: 'Automated Stamping Line',
  },
  {
    key: 'tooling',
    title: 'In-House Progressive Die Tool Room',
    description: 'Sodick AG400Ls Wire EDM, Nillte SV-1370 CNC machining centers and die maintenance bays.',
    captionPrefix: 'Tooling & Die Center',
  },
  {
    key: 'qc',
    title: 'Metrology & Reliability Laboratory',
    description: 'Hexagon Explorer CMM, Weihong optical VMM, Giant Force salt-spray chamber and DANA tensile testing.',
    captionPrefix: 'QC & Metrology Instrument',
  },
  {
    key: 'factory',
    title: 'Kunshan 8,300 m² Manufacturing Bays',
    description: 'Automated stamping, busbar forming/insulation, assembly and warehouse control at No. 588 Xinghui Road.',
    captionPrefix: 'Production Workshop',
  },
] as const

export function CapabilitiesSection({
  standalone = false,
  stampingImage = ASSETS.facilityStamping,
  pressLineImage = ASSETS.facilityPressLine,
  metrologyImage = ASSETS.facilityMetrology,
  factoryGallery = [...FALLBACK_CAPABILITY_GALLERIES.factory],
  equipmentGallery = [...FALLBACK_CAPABILITY_GALLERIES.equipment],
  toolingGallery = [...FALLBACK_CAPABILITY_GALLERIES.tooling],
  qcGallery = [...FALLBACK_CAPABILITY_GALLERIES.qc],
  subtitle = 'Everything from die to measurement report under one roof',
  subtitleStyle,
}: {
  standalone?: boolean
  stampingImage?: string
  pressLineImage?: string
  metrologyImage?: string
  factoryGallery?: string[]
  equipmentGallery?: string[]
  toolingGallery?: string[]
  qcGallery?: string[]
  subtitle?: string
  subtitleStyle?: CSSProperties
}) {
  const galleryByKey = {
    equipment: equipmentGallery,
    tooling: toolingGallery,
    qc: qcGallery,
    factory: factoryGallery,
  }

  return (
    <section id="capabilities" data-section-id="manufacturing-qc-capabilities" className="border-b border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!standalone && (
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">
                Fleet, tooling &amp; metrology
              </p>
              <h2
                style={subtitleStyle}
                className="hq-typo mt-3 text-balance text-3xl font-bold md:text-4xl"
              >
                {subtitle}
              </h2>
            </div>
            <Link
              href="/capabilities"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Full capabilities <ArrowRight className="size-4" />
            </Link>
          </div>
        )}

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <figure className="overflow-hidden rounded-lg border border-border bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={stampingImage || ASSETS.facilityStamping}
              alt="Robotic stamping line with yellow robot arms beside large presses"
              width={1600}
              height={900}
              className="aspect-[16/9] w-full object-cover object-center"
              loading="lazy"
            />
            <figcaption className="border-t border-border px-5 py-3 text-sm text-muted-foreground">
              Robotic 250T and 315T stamping lines
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-lg border border-border bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={pressLineImage || ASSETS.facilityPressLine}
              alt="Automated multi-press robotic stamping transfer line inside Kunshan Linghong workshop"
              width={986}
              height={634}
              className="aspect-[16/9] w-full object-cover object-center"
              loading="lazy"
            />
            <figcaption className="border-t border-border px-5 py-3 text-sm text-muted-foreground">
              Automated multi-press robotic transfer line
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-lg border border-border bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={metrologyImage || ASSETS.facilityMetrology}
              alt="Hexagon coordinate measuring machine inspecting a stamped part"
              width={1600}
              height={900}
              className="aspect-[16/9] w-full object-cover object-center"
              loading="lazy"
            />
            <figcaption className="border-t border-border px-5 py-3 text-sm text-muted-foreground">
              QC metrology laboratory
            </figcaption>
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

        {standalone && (
          <div className="mt-16 space-y-16 border-t border-border pt-14">
            {GALLERY_GROUPS.map((group) => {
              const imgs = galleryByKey[group.key]
              return (
                <div key={group.key} id={`gallery-${group.key}`}>
                  <div className="max-w-2xl">
                    <h2 className="text-2xl font-bold">{group.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {group.description}
                    </p>
                  </div>
                  <ul className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {imgs.map((url, idx) => (
                      <li
                        key={url}
                        className="overflow-hidden rounded-lg border border-border bg-[#faf9f6]"
                      >
                        <div className="aspect-[4/3] overflow-hidden bg-background">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={url}
                            alt={`${group.captionPrefix} ${idx + 1} - Kunshan Linghong Hardware`}
                            width={800}
                            height={600}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <p className="border-t border-border px-3 py-2 font-mono text-xs text-muted-foreground">
                          {group.captionPrefix} #{String(idx + 1).padStart(2, '0')}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
