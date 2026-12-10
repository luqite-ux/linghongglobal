'use client'

import { useEffect, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { InquiryCaptchaField } from '@/components/inquiry-captcha-field'
import { trackConversionEvent } from '@/lib/analytics-events'

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'error'; message: string }

export function RfqForm({
  initialSpec = '',
  formId = 'home-rfq',
  locale = 'en',
  heading = 'Request a Quote',
  subcopy = 'Share your part drawing, alloy, thickness and annual volume. Our engineering team replies with feasibility, tooling, MOQ and sample timing.',
}: {
  initialSpec?: string
  formId?: string
  locale?: string
  heading?: string
  subcopy?: string
}) {
  const [spec, setSpec] = useState(initialSpec)
  const [refreshKey, setRefreshKey] = useState(0)
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  useEffect(() => {
    setSpec(initialSpec)
  }, [initialSpec])

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail
      if (typeof detail === 'string') setSpec(detail)
    }
    window.addEventListener('rfq-prefill', onPrefill)
    return () => window.removeEventListener('rfq-prefill', onPrefill)
  }, [])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    const name = String(fd.get('name') ?? '').trim()
    const company = String(fd.get('company') ?? '').trim()
    const email = String(fd.get('email') ?? '').trim()
    const phone = String(fd.get('phone') ?? '').trim()
    const country = String(fd.get('country') ?? '').trim()
    const quantity = String(fd.get('quantity') ?? '').trim()
    const messageBody = String(fd.get('message') ?? '').trim()
    const captchaScope = String(fd.get('captchaScope') ?? '').trim()
    const captchaToken = String(fd.get('captchaToken') ?? '').trim()
    const captchaAnswer = String(fd.get('captchaAnswer') ?? '').trim()

    const combinedLines = [
      spec ? `Specification: ${spec}` : '',
      quantity ? `Annual Quantity: ${quantity}` : '',
      messageBody,
    ].filter(Boolean)

    setStatus({ kind: 'sending' })
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          company,
          email,
          phone,
          country,
          subject: spec ? `RFQ: ${spec}` : `Website RFQ (${formId})`,
          message: combinedLines.join('\n'),
          source_page: typeof window !== 'undefined' ? window.location.pathname : '/',
          captchaScope,
          captchaToken,
          captchaAnswer,
        }),
      })
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Unable to submit inquiry. Please verify the code and try again.')
      }

      trackConversionEvent('generate_lead', { form: formId, locale })
      window.setTimeout(() => {
        window.location.assign(locale === 'en' ? '/thank-you/' : `/${locale}/thank-you/`)
      }, 150)
    } catch (err) {
      setStatus({
        kind: 'error',
        message: err instanceof Error ? err.message : 'Something went wrong. Please try again.',
      })
      setRefreshKey((k) => k + 1)
    }
  }

  return (
    <form
      id="rfq-form"
      data-rfq-form={formId}
      onSubmit={onSubmit}
      className="rounded-lg border border-border bg-background p-6 sm:p-8"
    >
      <h3 className="text-xl font-bold">{heading}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{subcopy}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor={`${formId}-name`}>Full name</Label>
          <Input id={`${formId}-name`} name="name" required maxLength={120} autoComplete="name" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor={`${formId}-company`}>Company</Label>
          <Input id={`${formId}-company`} name="company" required maxLength={160} autoComplete="organization" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor={`${formId}-email`}>Work email</Label>
          <Input id={`${formId}-email`} name="email" type="email" required maxLength={200} autoComplete="email" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor={`${formId}-phone`}>Phone (optional)</Label>
          <Input id={`${formId}-phone`} name="phone" type="tel" maxLength={40} autoComplete="tel" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor={`${formId}-country`}>Country / region</Label>
          <Input id={`${formId}-country`} name="country" maxLength={80} autoComplete="country-name" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor={`${formId}-quantity`}>Annual quantity</Label>
          <Input id={`${formId}-quantity`} name="quantity" maxLength={80} placeholder="e.g. 50,000 pcs" />
        </div>
        <div className="grid gap-1.5 sm:col-span-2">
          <Label htmlFor={`${formId}-spec`}>Specification (process and material gauge)</Label>
          <Input
            id={`${formId}-spec`}
            name="spec"
            value={spec}
            onChange={(e) => setSpec(e.target.value)}
            maxLength={600}
            placeholder="Choose a spec in the configurator or enter your drawing details"
          />
        </div>
        <div className="grid gap-1.5 sm:col-span-2">
          <Label htmlFor={`${formId}-message`}>Message</Label>
          <Textarea id={`${formId}-message`} name="message" required maxLength={3000} rows={4} />
        </div>

        <InquiryCaptchaField
          answerName={`${formId}-captchaAnswer`}
          refreshKey={refreshKey}
          className="sm:col-span-2"
        />
      </div>

      {status.kind === 'error' && (
        <p role="alert" className="mt-4 text-sm font-medium text-destructive">
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={status.kind === 'sending'}
        className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {status.kind === 'sending' ? 'Sending...' : 'Submit RFQ'}
      </button>
    </form>
  )
}
