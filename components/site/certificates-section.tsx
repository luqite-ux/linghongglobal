'use client'

import Link from 'next/link'
import { ArrowRight, ZoomIn } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ASSETS } from '@/lib/site-data'

export function CertificatesSection({
  standalone = false,
  certEnUrl = ASSETS.certEn,
  certCnUrl = ASSETS.certCn,
}: {
  standalone?: boolean
  certEnUrl?: string
  certCnUrl?: string
}) {
  const certs = [
    {
      src: certEnUrl || ASSETS.certEn,
      label: 'English edition',
      alt: 'English IATF 16949:2016 certificate of registration for Kunshan Linghong Hardware Co., Ltd.',
    },
    {
      src: certCnUrl || ASSETS.certCn,
      label: 'Chinese original',
      alt: 'Chinese original IATF 16949:2016 certificate of registration for Kunshan Linghong Hardware Co., Ltd.',
    },
  ]

  return (
    <section id="certifications" data-section-id="certifications-dual-cards" className="border-b border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!standalone && (
          <div className="max-w-2xl">
            <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">Certifications</p>
            <h2 className="mt-3 text-balance text-3xl font-bold md:text-4xl">
              IATF 16949:2016 registered quality system
            </h2>
          </div>
        )}

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-5 lg:col-span-7">
            {certs.map((c) => (
              <Dialog key={c.label}>
                <figure>
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      aria-label={`Enlarge ${c.label} certificate`}
                      className="group relative block aspect-[210/297] w-full overflow-hidden rounded-md border border-border bg-background"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.src || '/placeholder.svg'} alt={c.alt} width={420} height={594} loading="lazy" className="h-full w-full object-contain" />
                      <span className="absolute bottom-2 right-2 inline-flex size-8 items-center justify-center rounded-md border border-border bg-background text-foreground opacity-90 group-hover:text-primary">
                        <ZoomIn className="size-4" />
                      </span>
                    </button>
                  </DialogTrigger>
                  <figcaption className="mt-2 text-sm font-medium">{c.label}</figcaption>
                </figure>
                <DialogContent className="max-h-[94dvh] max-w-3xl overflow-auto p-3 sm:max-w-3xl">
                  <DialogTitle className="sr-only">IATF 16949:2016 certificate, {c.label}</DialogTitle>
                  <DialogDescription className="sr-only">Enlarged view of the certificate.</DialogDescription>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.src || '/placeholder.svg'}
                    alt={c.alt}
                    className="mx-auto max-h-[86dvh] w-auto object-contain"
                  />
                </DialogContent>
              </Dialog>
            ))}
          </div>

          <div className="lg:col-span-5">
            <dl className="border-t border-border text-sm">
              {[
                ['Standard', 'IATF 16949:2016, 1st Edition'],
                ['IATF certificate no.', '0546870'],
                ['CASC certificate no.', '2024A4634'],
                ['Scope', 'Manufacturing of hardware stamping parts'],
                ['Registered', 'Sep 25, 2024'],
                ['Expires', 'Sep 24, 2027'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-b border-border py-3">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-mono font-medium">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-border bg-[#faf9f6] p-4">
                <p className="font-heading text-base font-bold">ISO 9001:2015</p>
                <p className="mt-1 text-sm text-muted-foreground">Certification audit scheduled on roadmap.</p>
              </div>
              <div className="rounded-md border border-border bg-[#faf9f6] p-4">
                <p className="font-heading text-base font-bold">VDA 6.3</p>
                <p className="mt-1 text-sm text-muted-foreground">Process audit planned on roadmap.</p>
              </div>
            </div>

            {!standalone && (
              <Link
                href="/certifications"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Certification details <ArrowRight className="size-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
