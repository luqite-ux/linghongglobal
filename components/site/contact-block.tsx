import type { CSSProperties } from 'react'
import { COMPANY } from '@/lib/site-data'
import { RfqForm } from './rfq-form'

export interface ContactCompanyInfo {
  legalName: string
  address: string
  contactEmail: string
  contactPhone: string
  mobilePhone: string
  fax: string
}

const DEFAULT_COMPANY_INFO: ContactCompanyInfo = {
  legalName: COMPANY.name,
  address: COMPANY.address,
  contactEmail: COMPANY.email,
  contactPhone: COMPANY.tel,
  mobilePhone: COMPANY.mobile,
  fax: COMPANY.fax,
}

export function ContactInfo({ company = DEFAULT_COMPANY_INFO }: { company?: ContactCompanyInfo }) {
  const rows: Array<[string, string, string | undefined]> = [
    ['Address', company.address, undefined],
    ['Email', company.contactEmail, `mailto:${company.contactEmail}`],
    ['Tel', company.contactPhone, `tel:${company.contactPhone.replace(/-/g, '')}`],
    ['Mobile', company.mobilePhone, `tel:${company.mobilePhone.replace(/-/g, '')}`],
    ['Fax', company.fax, undefined],
  ]

  return (
    <div>
      <h3 className="text-xl font-bold">{company.legalName}</h3>
      <dl className="mt-6 border-t border-border">
        {rows.map(([label, value, href]) => (
          <div key={label} className="grid gap-1 border-b border-border py-4 sm:grid-cols-[96px_1fr]">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="text-base font-medium">
              {href ? (
                <a
                  href={href}
                  className={label === 'Email' ? 'text-primary hover:underline' : 'font-mono hover:text-primary'}
                >
                  {value}
                </a>
              ) : label === 'Fax' ? (
                <span className="font-mono">{value}</span>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function ContactSection({
  initialSpec = '',
  heading = true,
  formId = 'home-rfq',
  company = DEFAULT_COMPANY_INFO,
  introTitle = 'Send your drawing and specification',
  introBody = 'Share your part drawing, material specification and annual volume. Our Kunshan engineering sales team replies directly via email.',
  bodyStyle,
}: {
  initialSpec?: string
  heading?: boolean
  formId?: string
  company?: ContactCompanyInfo
  introTitle?: string
  introBody?: string
  bodyStyle?: CSSProperties
}) {
  return (
    <section id="contact" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {heading && (
          <div className="max-w-2xl">
            <p className="font-mono text-sm font-medium uppercase tracking-widest text-copper">Contact &amp; RFQ</p>
            <h2 className="mt-3 text-balance text-3xl font-bold md:text-4xl">{introTitle}</h2>
            <p className="hq-typo mt-3 text-base leading-relaxed text-muted-foreground" style={bodyStyle}>
              {introBody}
            </p>
          </div>
        )}
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ContactInfo company={company} />
          </div>
          <div className="lg:col-span-7">
            <RfqForm initialSpec={initialSpec} formId={formId} />
          </div>
        </div>
      </div>
    </section>
  )
}
