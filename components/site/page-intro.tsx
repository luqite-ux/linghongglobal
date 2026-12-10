export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold md:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">{description}</p>}
      </div>
    </div>
  )
}
