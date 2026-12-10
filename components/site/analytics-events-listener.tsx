'use client'

import { useEffect } from 'react'
import { initStandardConversionTracking } from '@/lib/analytics-events'

export function AnalyticsEventsListener({ locales = ['en'] }: { locales?: string[] }) {
  useEffect(() => {
    return initStandardConversionTracking({ locales, thankYouSegment: 'thank-you' })
  }, [locales])

  return null
}
