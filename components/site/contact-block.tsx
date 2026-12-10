import { COMPANY } from '@/lib/site-data'
import { RfqForm } from './rfq-form'

export function ContactInfo() {
  const rows = [
    ['Address', COMPANY.address],
    ['Email', COMPANY.email],
    ['Tel', COMPANY.tel],
    ['Mobile', COMPANY.mobile],
    ['Fax', COMPANY.fax],
  ]
  return (
    <div>
      <h3 className="text-xl font-bold">{COMPANY.name}</h3>
      <dl className="mt-6 border-t border-border">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 border-b border-border py-4 sm:grid-cols-[96px_1fr]">
            <dt className="text-sm text-muted-foreground">{k}</dt>
            <dd className="text-base font-medium">
              {k === 'Email' ? (
                <a href={`mailto:${v}`} className="text-primary hover:underline">{v}</a>
              ) : k === 'Tel' || k === 'Mobile' ? (
                <a href={`tel:${v.replace(/-/g, '')}`} className="font-mono hover:text-primary">{v}</a>
              ) : k === 'Fax' ? (
                <span className="font-mono">{v}</span>
              ) : (
                v
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function ContactSection({ initialSpec = '', heading = true }: { initialSpec?: string; heading?: boolean }) {
  return (
    <section id="contact" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {heading && (
          <div className="max-w-2xl">
            <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">Contact & RFQ</p>
            <h2 className="mt-3 text-balance text-3xl font-bold md:text-4xl">Send your drawing and specification</h2>
          </div>
        )}
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ContactInfo />
          </div>
          <div className="lg:col-span-7">
            <RfqForm initialSpec={initialSpec} />
          </div>
        </div>
      </div>
    </section>
  )
}
