import Link from 'next/link'
import { Logo } from '@/components/logo'
import { categories } from '@/lib/products'
import { site, whatsappLink } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-16 md:grid-cols-12 md:px-10 md:py-20">
        <div className="flex flex-col gap-6 md:col-span-3">
          <Logo className="w-44" />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Premium sofas and furniture crafted with modern design and timeless elegance — designed and made in our
            own workshop.
          </p>
        </div>

        <FooterColumn title="Collections" className="md:col-span-2">
          {categories.map((c) => (
            <FooterLink key={c.id} href={`/collections?category=${c.id}`}>
              {c.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Scalvini" className="md:col-span-2">
          <FooterLink href="/about">About Us</FooterLink>
          <FooterLink href="/manufacturing">Manufacturing</FooterLink>
          <FooterLink href="/founders">Our Founders</FooterLink>
          <FooterLink href="/contact">Contact Us</FooterLink>
        </FooterColumn>

        <FooterColumn title="Visit" className="md:col-span-3">
          <address className="flex flex-col gap-5 text-sm not-italic leading-relaxed text-muted-foreground">
            <div>
              <span className="mb-1 block text-xs uppercase tracking-[0.18em]">Office</span>
              <a href={site.address.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                {site.address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </a>
            </div>
            <div>
              <span className="mb-1 block text-xs uppercase tracking-[0.18em]">Factory · Visitors welcome</span>
              <a href={site.factoryAddress.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                {site.factoryAddress.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </a>
            </div>
          </address>
        </FooterColumn>

        <FooterColumn title="Contact" className="md:col-span-2">
          {site.phones.map((p) => (
            <FooterLink key={p.href} href={p.href}>
              {p.display}
            </FooterLink>
          ))}
          {site.emails.map((e) => (
            <FooterLink key={e} href={`mailto:${e}`}>
              {e}
            </FooterLink>
          ))}
          <FooterLink href={whatsappLink('Hello Scalvini, I would like to know more about your furniture.')} external>
            WhatsApp
          </FooterLink>
          {site.socials.map((s) => (
            <FooterLink key={s.href} href={s.href} external>
              {s.label}
            </FooterLink>
          ))}
        </FooterColumn>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-6 text-xs text-muted-foreground md:flex-row md:justify-between md:px-10">
          <p>© {new Date().getFullYear()} Scalvini. All rights reserved.</p>
          <p>Designed and crafted in India.</p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.24em]">{title}</h2>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  )
}

function FooterLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  const className = 'w-fit text-sm text-muted-foreground transition-colors hover:text-foreground'
  if (external || href.startsWith('tel:') || href.startsWith('mailto:')) {
    return (
      <a href={href} className={className} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}
