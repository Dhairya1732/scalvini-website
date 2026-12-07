import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ButtonLink } from '@/components/button-link'
import { EnquiryForm } from '@/components/enquiry-form'
import { PageIntro } from '@/components/shared-sections'
import { site, whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Enquire about Scalvini furniture or book a consultation. Visit us in Ghatkopar (E), Mumbai, call, email or WhatsApp.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Let’s talk about your space"
        intro="Enquire about a piece, request dimensions and upholstery options, or book a consultation with our team."
      />
      <section className="mx-auto grid max-w-[1440px] gap-16 px-5 pb-24 md:grid-cols-12 md:px-10 md:pb-32">
        <div className="md:col-span-7">
          <Suspense fallback={<div className="h-[560px]" />}>
            <EnquiryForm />
          </Suspense>
        </div>

        <aside className="flex flex-col gap-10 md:col-span-4 md:col-start-9">
          <ContactBlock title="Visit our office">
            <address className="not-italic leading-relaxed">
              {site.address.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
            <a href={site.address.mapUrl} target="_blank" rel="noopener noreferrer" className="w-fit border-b border-current pb-0.5 text-sm hover:text-primary">
              Open in Maps
            </a>
          </ContactBlock>
          <ContactBlock title="Visit our factory">
            <address className="not-italic leading-relaxed">
              {site.factoryAddress.lines.map((l) => (
              <span key={l} className="block">{l}</span>
              ))}
            </address>
            <a href={site.factoryAddress.mapUrl} target="_blank" rel="noopener noreferrer" className="w-fit border-b border-current pb-0.5 text-sm hover:text-primary">
              Open in Maps
            </a>
          </ContactBlock>
          <ContactBlock title="Call">
            {site.phones.map((p) => (
              <a key={p.href} href={p.href} className="w-fit hover:text-primary">{p.display}</a>
            ))}
          </ContactBlock>
          <ContactBlock title="Email">
            {site.emails.map((e) => (
              <a key={e} href={`mailto:${e}`} className="w-fit hover:text-primary">{e}</a>
            ))}
          </ContactBlock>
          <ContactBlock title="Hours">
            <dl className="flex flex-col gap-1">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt>{h.days}</dt>
                  <dd className="text-muted-foreground">{h.time}</dd>
                </div>
              ))}
            </dl>
          </ContactBlock>
          <ButtonLink href={whatsappLink('Hello Scalvini, I would like to know more about your furniture.')} external variant="solid">
            Chat on WhatsApp
          </ButtonLink>
        </aside>
      </section>
    </>
  )
}

function ContactBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-t border-border pt-6">
      <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">{title}</h2>
      {children}
    </div>
  )
}
