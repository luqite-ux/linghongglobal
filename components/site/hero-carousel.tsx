'use client'

import Link from 'next/link'
import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { ASSETS } from '@/lib/site-data'
import { cn } from '@/lib/utils'

interface BannerSlide {
  bannerId: 'banner-1' | 'banner-2' | 'banner-3'
  image: string
  alt: string
  eyebrow: string
  title: string
  body: string
  cta: string
  href: string
  copySide: 'left'
  safeZoneSide: 'left'
  objectPosition: 'right center'
  copyMaxWidthClass: string
}

export function HeroCarousel({
  bannerUrls = [ASSETS.banner1, ASSETS.banner2, ASSETS.banner3],
  primaryEyebrow = 'EV / ESS Busbars',
  primaryTitle = 'Custom EV Copper Busbars & Insert-Molded BDU Assemblies',
  primaryBody = 'Vulcanized, PVC dip-coated and insert-molded busbar assemblies for EV battery packs, BDU/PDU and ESS programs.',
  eyebrowStyle,
  titleStyle,
  bodyStyle,
}: {
  bannerUrls?: string[]
  primaryEyebrow?: string
  primaryTitle?: string
  primaryBody?: string
  eyebrowStyle?: CSSProperties
  titleStyle?: CSSProperties
  bodyStyle?: CSSProperties
}) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)

  const slides: BannerSlide[] = [
    {
      bannerId: 'banner-1',
      image: bannerUrls[0] || ASSETS.banner1,
      alt: 'Orange insulated copper busbar, black insert-molded BDU housing and nickel-plated stamped plate on a white studio surface',
      eyebrow: primaryEyebrow,
      title: primaryTitle,
      body: primaryBody,
      cta: 'Explore EV Busbars',
      href: '/products?category=new-energy-busbars',
      copySide: 'left',
      safeZoneSide: 'left',
      objectPosition: 'right center',
      copyMaxWidthClass: 'md:max-w-[440px] lg:max-w-[480px]',
    },
    {
      bannerId: 'banner-2',
      image: bannerUrls[1] || ASSETS.banner2,
      alt: 'Row of stamping presses with yellow robotic arms in a bright Kunshan factory hall',
      eyebrow: 'Stamping & Tooling',
      title: 'Robotic 315T-600T Stamping Lines & In-House Progressive Dies',
      body: 'Robotic 250T and 315T lines plus a 600T press, fed by progressive dies built and maintained in our own tool room.',
      cta: 'Inspect Manufacturing Fleet',
      href: '/capabilities',
      copySide: 'left',
      safeZoneSide: 'left',
      objectPosition: 'right center',
      copyMaxWidthClass: 'md:max-w-[420px] lg:max-w-[460px]',
    },
    {
      bannerId: 'banner-3',
      image: bannerUrls[2] || ASSETS.banner3,
      alt: 'Coordinate measuring machine probing a stamped automotive bracket on a granite table',
      eyebrow: 'Quality & Metrology',
      title: 'IATF 16949 Automotive Stamping Quality & Metrology Verification',
      body: 'IATF 16949:2016 registered, with Hexagon CMM, VMM, salt-spray and tensile verification in-house.',
      cta: 'View Certificates & Cases',
      href: '/certifications',
      copySide: 'left',
      safeZoneSide: 'left',
      objectPosition: 'right center',
      copyMaxWidthClass: 'md:max-w-[440px] lg:max-w-[480px]',
    },
  ]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
  }, [])

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 7000)
    return () => window.clearInterval(id)
  }, [playing, slides.length])

  const go = (n: number) => setIndex((n + slides.length) % slides.length)

  return (
    <section data-section-id="hero-banner" aria-roledescription="carousel" aria-label="Featured capabilities" className="border-b border-border bg-background">
      <h1 className="sr-only">Kunshan Linghong Hardware: Precision Metal Stamping and EV Copper Busbars</h1>
      <div className="grid" aria-live={playing ? 'off' : 'polite'}>
        {slides.map((s, i) => (
          <div
            key={s.bannerId}
            data-banner-slide={s.bannerId}
            data-copy-side={s.copySide}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={i !== index}
            className={cn(
              'relative col-start-1 row-start-1 flex flex-col transition-opacity duration-300 md:block',
              i === index ? 'z-10 visible opacity-100' : 'pointer-events-none invisible opacity-0',
            )}
          >
            <div className="aspect-[16/9] w-full overflow-hidden md:aspect-[1920/800]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.image || '/placeholder.svg'}
                alt={s.alt}
                width={1920}
                height={800}
                style={{ objectPosition: s.objectPosition }}
                className="h-full w-full object-cover"
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : 'auto'}
              />
            </div>
            <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:absolute md:inset-0 md:flex md:items-center md:justify-start md:py-0 lg:px-8">
              <div data-banner-copy={s.bannerId} className={cn('w-fit text-left', s.copyMaxWidthClass)}>
                <p
                  style={i === 0 ? eyebrowStyle : undefined}
                  className={cn(
                    'font-mono text-sm font-medium uppercase tracking-widest text-copper',
                    i === 0 && 'hq-typo',
                  )}
                >
                  {s.eyebrow}
                </p>
                <h2
                  style={i === 0 ? titleStyle : undefined}
                  className={cn(
                    'mt-3 text-balance text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-[42px] lg:leading-[1.12]',
                    i === 0 && 'hq-typo',
                  )}
                >
                  {s.title}
                </h2>
                <p
                  style={i === 0 ? bodyStyle : undefined}
                  className={cn(
                    'mt-3 max-w-md text-pretty text-base leading-relaxed text-muted-foreground',
                    i === 0 && 'hq-typo',
                  )}
                >
                  {s.body}
                </p>
                <Link
                  href={s.href}
                  tabIndex={i === index ? 0 : -1}
                  className="mt-6 inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {s.cta}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 border-t border-border px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
          {slides.map((s, i) => (
            <button
              key={s.bannerId}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => go(i)}
              className={cn('h-2 rounded-full transition-all', i === index ? 'w-8 bg-primary' : 'w-2 bg-border hover:bg-muted-foreground')}
            />
          ))}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous slide"
            className="inline-flex size-9 items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            className="inline-flex size-9 items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary"
          >
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next slide"
            className="inline-flex size-9 items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
