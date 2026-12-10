'use client'

import { Printer } from 'lucide-react'

export function PrintSpecButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-12 items-center gap-2 rounded-md border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary print:hidden"
    >
      <Printer className="size-4" aria-hidden="true" />
      Print / Save Spec Sheet
    </button>
  )
}
