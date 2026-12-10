'use client'

import { useCallback, useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import {
  createInquiryCaptchaScope,
  createLatestCaptchaRequestController,
} from '@/lib/inquiry-captcha-scope'

type CaptchaResponse = {
  svg: string
  token: string
  expiresAt: number
}

type InquiryCaptchaFieldProps = {
  tokenName?: string
  answerName?: string
  scopeName?: string
  refreshKey?: number
  className?: string
}

export function InquiryCaptchaField({
  tokenName = 'captchaToken',
  answerName = 'captchaAnswer',
  scopeName = 'captchaScope',
  refreshKey = 0,
  className = '',
}: InquiryCaptchaFieldProps) {
  const [scope] = useState(() => createInquiryCaptchaScope())
  const [requests] = useState(() => createLatestCaptchaRequestController())
  const [challenge, setChallenge] = useState<CaptchaResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    const request = requests.begin()
    setLoading(true)
    setError('')
    setChallenge(null)
    try {
      const response = await fetch(`/api/captcha?scope=${encodeURIComponent(scope)}`, {
        cache: 'no-store',
        signal: request.signal,
      })
      if (!response.ok) throw new Error('captcha unavailable')
      const body = (await response.json()) as CaptchaResponse
      if (!body.svg || !body.token) throw new Error('invalid captcha response')
      if (!requests.isCurrent(request)) return
      setChallenge(body)
    } catch {
      if (!requests.isCurrent(request)) return
      setError('Unable to load verification code. Click refresh to try again.')
    } finally {
      if (requests.isCurrent(request)) setLoading(false)
    }
  }, [requests, scope])

  useEffect(() => {
    void refresh()
    return () => requests.abortCurrent()
  }, [refresh, refreshKey, requests])

  return (
    <div className={className}>
      <label htmlFor={answerName} className="mb-2 block text-sm font-medium text-foreground">
        Verification Code
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex h-14 w-40 items-center justify-center overflow-hidden rounded-md border border-border bg-[#faf9f6]">
          {challenge ? (
            // Fixed template SVG rendered safely via data URI image
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(challenge.svg)}`}
              alt="4-character verification code"
              width={160}
              height={56}
            />
          ) : (
            <span className="px-2 text-center text-xs text-muted-foreground">
              {loading ? 'Loading...' : 'Unavailable'}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => void refresh()}
          aria-label="Refresh verification code"
          className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
        >
          <RefreshCw className="size-4" />
        </button>
        <input type="hidden" name={scopeName} value={scope} />
        <input type="hidden" name={tokenName} value={challenge?.token ?? ''} />
        <input
          key={challenge?.token ?? refreshKey}
          id={answerName}
          name={answerName}
          type="text"
          required
          disabled={!challenge}
          minLength={4}
          maxLength={4}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          inputMode="text"
          placeholder="4 chars"
          aria-describedby={error ? `${answerName}-error` : undefined}
          className="h-11 w-32 rounded-md border border-input bg-background px-3 font-mono text-base uppercase tracking-[0.25em] text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
        />
      </div>
      {error && (
        <p id={`${answerName}-error`} role="alert" className="mt-2 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
