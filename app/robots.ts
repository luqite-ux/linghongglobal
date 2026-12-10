import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { buildHostRobotsRules } from '@/lib/seo-host-guard'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const h = await headers()
  const requestHost = h.get('x-forwarded-host') || h.get('host')
  const canonicalHost = process.env.NEXT_PUBLIC_CANONICAL_HOST?.trim() || null
  return buildHostRobotsRules({ requestHost, canonicalHost })
}
