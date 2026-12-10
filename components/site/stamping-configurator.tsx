'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, Pause, Play } from 'lucide-react'
import { GAUGE_OPTIONS, PROCESS_OPTIONS, PROCESS_STEPS } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import type { SceneControls } from '@/lib/stamping-scene'
import { StaticSchematic } from './static-schematic'

const INSULATION_NOTE = [
  'Rubber jacket, vulcanized',
  'PVC dip coating',
  'PA66+GF insert-molded housing',
  'No jacket; clinch hardware',
]

export function StampingConfigurator() {
  const hostRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<SceneControls | null>(null)
  const [mode, setMode] = useState<'loading' | 'webgl' | 'fallback'>('loading')
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [processIdx, setProcessIdx] = useState(0)
  const [gaugeIdx, setGaugeIdx] = useState(1)
  const playingRef = useRef(true)
  const stageRef = useRef(0)

  const advance = useCallback(() => setStage((s) => (s + 1) % 4), [])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let hasGL = false
    try {
      const c = document.createElement('canvas')
      hasGL = !!(c.getContext('webgl2') || c.getContext('webgl'))
    } catch {
      hasGL = false
    }
    if (reduce || !hasGL || !hostRef.current) {
      setMode('fallback')
      setPlaying(false)
      return
    }
    let cancelled = false
    import('@/lib/stamping-scene')
      .then(({ createStampingScene }) => {
        if (cancelled || !hostRef.current) return
        const ctrl = createStampingScene(hostRef.current, advance)
        sceneRef.current = ctrl
        ctrl.setConfig({ process: 0, gauge: 1 })
        ctrl.setStage(stageRef.current, playingRef.current)
        ctrl.setPlaying(playingRef.current)
        setMode('webgl')
      })
      .catch(() => setMode('fallback'))
    return () => {
      cancelled = true
      sceneRef.current?.dispose()
      sceneRef.current = null
    }
  }, [advance])

  useEffect(() => {
    stageRef.current = stage
    sceneRef.current?.setStage(stage, playingRef.current)
  }, [stage])

  useEffect(() => {
    playingRef.current = playing
    sceneRef.current?.setPlaying(playing)
  }, [playing])

  useEffect(() => {
    sceneRef.current?.setConfig({ process: processIdx, gauge: gaugeIdx })
  }, [processIdx, gaugeIdx, mode])

  const gauge = GAUGE_OPTIONS[gaugeIdx]
  const processLabel = PROCESS_OPTIONS[processIdx]
  const spec = `${processLabel} / ${gauge.label}`

  const requestQuote = () => {
    window.dispatchEvent(new CustomEvent('rfq-prefill', { detail: spec }))
    document.getElementById('rfq-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="configurator" className="border-b border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">Interactive process cell</p>
          <h2 className="mt-3 text-balance text-3xl font-bold md:text-4xl">See how your part moves through our press line</h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Pick an insulation process and material gauge. The cell rebuilds in 3D and the fit readout updates for matching press tonnage, MOQ and sample cycle.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="stage-mask relative h-[380px] w-full sm:h-[480px] lg:h-[560px]">
              <div ref={hostRef} className={cn('absolute inset-0 cursor-grab active:cursor-grabbing', mode !== 'webgl' && 'invisible')} role="img" aria-label={`3D model of the ${processLabel} part at stage ${stage + 1}: ${PROCESS_STEPS[stage].title}. Drag to rotate.`} />
              {mode === 'fallback' && <StaticSchematic stage={stage} process={processIdx} />}
              {mode === 'loading' && <p className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">Loading 3D cell…</p>}
            </div>

            <div className="mt-2 flex items-stretch gap-3">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause process animation' : 'Play process animation'}
                disabled={mode === 'fallback'}
                className="inline-flex w-11 shrink-0 items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary disabled:opacity-40"
              >
                {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
              </button>
              <ol className="grid flex-1 grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-4">
                {PROCESS_STEPS.map((s, i) => (
                  <li key={s.title} className="bg-background">
                    <button
                      type="button"
                      onClick={() => setStage(i)}
                      aria-current={i === stage ? 'step' : undefined}
                      className={cn('relative h-full w-full px-3 py-3 text-left transition-colors hover:bg-secondary', i === stage && 'bg-secondary')}
                    >
                      <span className={cn('absolute inset-x-0 top-0 h-0.5', i === stage ? 'bg-primary' : 'bg-transparent')} />
                      <span className={cn('font-mono text-sm font-semibold', i === stage ? 'text-primary' : 'text-muted-foreground')}>0{i + 1}</span>
                      <span className="mt-1 block text-sm font-medium leading-snug text-foreground">{s.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-4">
            <fieldset>
              <legend className="text-sm font-semibold text-foreground">Process / Insulation Type</legend>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {PROCESS_OPTIONS.map((p, i) => (
                  <label key={p} className={cn('flex cursor-pointer items-center rounded-md border px-3 py-2.5 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary', i === processIdx ? 'border-primary bg-background text-primary' : 'border-border hover:border-foreground/40')}>
                    <input type="radio" name="process" className="sr-only" checked={i === processIdx} onChange={() => setProcessIdx(i)} />
                    {p}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="text-sm font-semibold text-foreground">Material & Gauge Class</legend>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {GAUGE_OPTIONS.map((g, i) => (
                  <label key={g.label} className={cn('flex cursor-pointer items-center rounded-md border px-3 py-2.5 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary', i === gaugeIdx ? 'border-primary bg-background text-primary' : 'border-border hover:border-foreground/40')}>
                    <input type="radio" name="gauge" className="sr-only" checked={i === gaugeIdx} onChange={() => setGaugeIdx(i)} />
                    {g.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 rounded-md bg-secondary p-5" aria-live="polite">
              <p className="text-sm font-semibold text-foreground">Engineering fit readout</p>
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                <div>
                  <dt className="text-muted-foreground">Matching press</dt>
                  <dd className="font-mono text-lg font-semibold text-foreground">{gauge.tonnage}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Press range</dt>
                  <dd className="font-mono text-lg font-semibold text-foreground">250T–600T</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">MOQ</dt>
                  <dd className="font-mono text-lg font-semibold text-foreground">2,000 pcs</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Sample cycle</dt>
                  <dd className="font-mono text-lg font-semibold text-copper">20–25 days</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-muted-foreground">Insulation</dt>
                  <dd className="font-medium text-foreground">{INSULATION_NOTE[processIdx]}</dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={requestQuote}
              className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Request Quote with This Spec
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
