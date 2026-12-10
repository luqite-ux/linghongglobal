'use client'

import { useState } from 'react'

export function PreviewBanner({ version }: { version: string }) {
  const [exiting, setExiting] = useState(false)

  async function onExit() {
    setExiting(true)
    try {
      await fetch('/api/site-content/exit-preview', { method: 'POST' })
    } finally {
      window.location.href = '/'
    }
  }

  return (
    <div
      role="region"
      aria-label="Draft preview notice"
      className="border-b border-primary/20 bg-[#faf9f6] px-4 py-2 text-xs text-foreground"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        <span>
          Draft content preview active (<code className="font-mono">{version}</code>). Public visitors continue to see the published site.
        </span>
        <button
          type="button"
          disabled={exiting}
          onClick={() => void onExit()}
          className="rounded border border-border bg-background px-2.5 py-1 font-medium hover:border-primary hover:text-primary"
        >
          {exiting ? 'Exiting…' : 'Exit Preview'}
        </button>
      </div>
    </div>
  )
}
