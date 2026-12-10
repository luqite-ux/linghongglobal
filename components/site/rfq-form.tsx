'use client'

import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'ok' } | { kind: 'error'; message: string }

export function RfqForm({ initialSpec = '' }: { initialSpec?: string }) {
  const [spec, setSpec] = useState(initialSpec)
  const [nonce, setNonce] = useState(0)
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  useEffect(() => {
    const onPrefill = (e: Event) => setSpec((e as CustomEvent<string>).detail)
    window.addEventListener('rfq-prefill', onPrefill)
    return () => window.removeEventListener('rfq-prefill', onPrefill)
  }, [])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setStatus({ kind: 'sending' })
    try {
      const res = await fetch('/api/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, spec }),
      })
      const json = await res.json()
      if (!res.ok || !json.ok) throw new Error(json.error || 'Something went wrong.')
      setStatus({ kind: 'ok' })
      form.reset()
      setSpec('')
    } catch (err) {
      setStatus({ kind: 'error', message: err instanceof Error ? err.message : 'Something went wrong.' })
    } finally {
      setNonce((n) => n + 1)
    }
  }

  if (status.kind === 'ok') {
    return (
      <div id="rfq-form" role="status" className="rounded-lg border border-border p-8">
        <h3 className="text-xl font-bold">Thank you. Your inquiry was submitted.</h3>
        <p className="mt-2 text-base leading-relaxed text-muted-foreground">Our sales engineers will review your specification and reply by email.</p>
        <button type="button" onClick={() => setStatus({ kind: 'idle' })} className="mt-5 text-sm font-semibold text-primary hover:underline">
          Send another inquiry
        </button>
      </div>
    )
  }

  return (
    <form id="rfq-form" onSubmit={onSubmit} className="rounded-lg border border-border bg-background p-6 sm:p-8">
      <h3 className="text-xl font-bold">Request a Quote</h3>
      <p className="mt-1 text-sm text-muted-foreground">Attach drawing details in the message and we will confirm feasibility, MOQ and sample cycle.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" required maxLength={120} autoComplete="name" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" required maxLength={160} autoComplete="organization" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="email">Work email</Label>
          <Input id="email" name="email" type="email" required maxLength={200} autoComplete="email" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="phone">Phone (optional)</Label>
          <Input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="country">Country / region</Label>
          <Input id="country" name="country" maxLength={80} autoComplete="country-name" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="quantity">Annual quantity</Label>
          <Input id="quantity" name="quantity" maxLength={80} placeholder="e.g. 50,000 pcs" />
        </div>
        <div className="grid gap-1.5 sm:col-span-2">
          <Label htmlFor="spec">Specification (process and material gauge)</Label>
          <Input id="spec" name="spec" value={spec} onChange={(e) => setSpec(e.target.value)} maxLength={600} placeholder="Choose a spec in the configurator or type your own" />
        </div>
        <div className="grid gap-1.5 sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" name="message" required maxLength={3000} rows={4} />
        </div>

        <div className="grid gap-1.5 sm:col-span-2">
          <Label htmlFor="captcha">Verification code</Label>
          <div className="flex flex-wrap items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/api/captcha?n=${nonce}`} alt="Four-digit verification code" width={160} height={56} className="h-14 w-40 rounded-md border border-border" />
            <button type="button" onClick={() => setNonce((n) => n + 1)} aria-label="Load a new verification code" className="inline-flex size-10 items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary">
              <RefreshCw className="size-4" />
            </button>
            <Input id="captcha" name="captcha" required inputMode="numeric" pattern="[0-9]{4}" maxLength={4} autoComplete="off" placeholder="4 digits" className="w-32 font-mono" />
          </div>
        </div>
      </div>

      {status.kind === 'error' && (
        <p role="alert" className="mt-4 text-sm font-medium text-destructive">{status.message}</p>
      )}

      <button
        type="submit"
        disabled={status.kind === 'sending'}
        className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {status.kind === 'sending' ? 'Sending…' : 'Submit Inquiry'}
      </button>
    </form>
  )
}
