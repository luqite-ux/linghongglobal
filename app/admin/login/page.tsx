'use client'

import { Suspense, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { ASSETS } from '@/lib/site-data'

function LoginForm() {
  const params = useSearchParams()
  const [pending, setPending] = useState(false)
  const reason = params.get('reason')
  const error = params.get('error')

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md rounded-xl border border-border bg-background p-8 shadow-xs">
        <div className="mb-6 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.logo}
            alt="Kunshan Linghong Hardware Co., Ltd."
            className="mx-auto mb-4 h-10 w-auto object-contain"
          />
          <h1 className="font-heading text-2xl font-bold text-foreground">Management Console</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">Kunshan Linghong Hardware Co., Ltd.</p>
          <p className="mt-1 text-xs text-muted-foreground">Sign in once to manage products, articles, inquiries and settings.</p>
        </div>

        {reason === 'unauthorized' && (
          <p className="mb-4 rounded-md border border-border bg-[#faf9f6] px-3 py-2 text-sm text-foreground">
            Please sign in before accessing the management console.
          </p>
        )}

        <form
          action="/api/auth/login"
          method="post"
          className="space-y-4"
          onSubmit={() => setPending(true)}
        >
          {error && (
            <p className="rounded-md border border-destructive/40 bg-background px-3 py-2 text-sm text-destructive">{error}</p>
          )}
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-sm font-semibold text-foreground">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="password" className="text-sm font-semibold text-foreground">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <button
            type="submit"
            disabled={pending}
            className="h-11 w-full rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {pending ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">Loading...</div>}>
      <LoginForm />
    </Suspense>
  )
}
