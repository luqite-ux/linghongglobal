'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export function RevealBlock({
  children,
  className,
  id,
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setEntered(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setEntered(true)
            io.disconnect()
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      id={id}
      data-motion-state={entered ? 'entered' : 'pending'}
      className={cn(
        'transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100',
        entered ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-90',
        className,
      )}
    >
      {children}
    </div>
  )
}
