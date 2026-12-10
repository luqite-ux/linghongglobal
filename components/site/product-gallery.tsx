'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

export function ProductGallery({
  images,
  productName,
}: {
  images: string[]
  productName: string
}) {
  const safeImages = images.length > 0 ? images : ['/placeholder.svg']
  const [selected, setSelected] = useState(0)
  const activeUrl = safeImages[selected] ?? safeImages[0]

  return (
    <div className="space-y-4">
      <div className="aspect-[4/3] overflow-hidden rounded-lg border border-border bg-background">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={activeUrl}
          alt={`${productName} - view ${selected + 1}`}
          width={800}
          height={600}
          className="h-full w-full object-contain p-6"
        />
      </div>
      {safeImages.length > 1 && (
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6" role="list" aria-label="Product angle gallery">
          {safeImages.map((imgUrl, idx) => (
            <button
              key={imgUrl}
              type="button"
              onClick={() => setSelected(idx)}
              aria-label={`View image ${idx + 1} of ${safeImages.length} for ${productName}`}
              aria-current={idx === selected ? 'true' : undefined}
              className={cn(
                'aspect-[4/3] overflow-hidden rounded-md border bg-background p-1.5 transition-colors',
                idx === selected
                  ? 'border-primary ring-2 ring-primary/20'
                  : 'border-border hover:border-foreground/40',
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgUrl}
                alt={`${productName} angle ${idx + 1}`}
                width={320}
                height={240}
                className="h-full w-full object-contain"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
