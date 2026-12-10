import type { CSSProperties } from 'react'
import { siteTypographyStyle } from './typography'
import type { SiteSnapshot } from './transport'

export const FONT_MAP: Record<string, string> = {
  'site-sans': "var(--font-inter), 'Inter', system-ui, sans-serif",
  'site-heading': "var(--font-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif",
  'site-mono': "var(--font-jetbrains), 'JetBrains Mono', ui-monospace, monospace",
}

export function typoStyle(
  styles: Record<string, unknown> | undefined,
  fieldPath: string,
): CSSProperties | undefined {
  return siteTypographyStyle(styles, fieldPath, FONT_MAP)
}

export type SnapshotModule = {
  key: string
  type: string
  values: Record<string, unknown>
  styles?: Record<
    string,
    { fontFamily?: string; fontWeight?: number; fontSizeDesktop?: number; fontSizeMobile?: number }
  >
}

export function findModule(
  snapshot: SiteSnapshot | null | undefined,
  pagePath: string,
  moduleKey: string,
): SnapshotModule | null {
  const page = snapshot?.pages.find((p) => p.path === pagePath)
  const mod = page?.modules.find((m) => m.key === moduleKey)
  return mod ?? null
}

export function readText(
  mod: SnapshotModule | null | undefined,
  key: string,
  locale = 'en',
  fallback = '',
): string {
  const raw = mod?.values?.[key]
  if (typeof raw === 'string' && raw.trim()) return raw.trim()
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const obj = raw as Record<string, unknown>
    for (const candidate of [locale, 'en', ...Object.keys(obj)]) {
      const val = obj[candidate]
      if (typeof val === 'string' && val.trim()) return val.trim()
    }
  }
  return fallback
}
