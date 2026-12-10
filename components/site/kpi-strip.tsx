'use client'

import { useEffect, useRef, useState } from 'react'

function CountUp({
  to,
  suffix = '',
  duration = 1400,
  format = true,
}: {
  to: number
  suffix?: string
  duration?: number
  format?: boolean
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(to)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / duration)
          setValue(Math.round(to * (1 - Math.pow(1 - p, 3))))
          if (p < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, duration])

  return (
    <span ref={ref}>
      {format ? value.toLocaleString('en-US') : String(value)}
      {suffix}
    </span>
  )
}

export function KpiStrip() {
  return (
    <section data-section-id="verified-kpi-counters" aria-label="Manufacturing at a glance" className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:gap-x-0 lg:px-8">
        <div className="lg:border-r lg:border-border lg:pr-8">
          <p className="whitespace-nowrap font-mono text-3xl font-semibold tabular-nums text-foreground sm:text-4xl lg:text-5xl"><CountUp to={2009} format={false} /></p>
          <p className="mt-2 text-sm font-medium text-foreground">Stamping Heritage</p>
          <p className="text-sm text-muted-foreground">Company established 2016</p>
        </div>
        <div className="lg:border-r lg:border-border lg:px-8">
          <p className="whitespace-nowrap font-mono text-3xl font-semibold tabular-nums text-foreground sm:text-4xl lg:text-5xl">
            <CountUp to={5300} /> <span className="text-[0.55em] font-medium text-muted-foreground">m²</span>
          </p>
          <p className="mt-2 text-sm font-medium text-foreground">Kunshan Facility</p>
          <p className="text-sm text-muted-foreground">Kunshan EDZ, Jiangsu</p>
        </div>
        <div className="lg:border-r lg:border-border lg:px-8">
          <p className="whitespace-nowrap font-mono text-3xl font-semibold tabular-nums text-foreground sm:text-4xl lg:text-5xl"><CountUp to={18} suffix="+" /></p>
          <p className="mt-2 text-sm font-medium text-foreground">Automated Robotic Lines</p>
          <p className="text-sm text-muted-foreground">Presses up to 600T</p>
        </div>
        <div className="lg:pl-8">
          <p className="whitespace-nowrap font-mono text-3xl font-semibold tabular-nums text-foreground sm:text-4xl lg:text-5xl">
            <CountUp to={2000} /> <span className="text-[0.55em] font-medium text-muted-foreground">pcs</span>
          </p>
          <p className="mt-2 text-sm font-medium text-foreground">MOQ</p>
          <p className="text-sm text-muted-foreground">
            Sample lead time <span className="font-mono font-medium text-copper"><CountUp to={20} suffix="–25 days" /></span>
          </p>
        </div>
      </div>
    </section>
  )
}
