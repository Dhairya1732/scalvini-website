import type { Metadata } from 'next'
import Image from 'next/image'
import { FactoryVideo } from '@/components/factory-video'
import { Reveal } from '@/components/reveal'
import { Eyebrow, SectionHeading } from '@/components/section-heading'
import { FinalCta, PageIntro } from '@/components/shared-sections'
import { factoryStills } from '@/lib/content'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Our Manufacturing',
  description:
    'Step inside the Scalvini workshop — from timber selection and frame building to upholstery, every piece is made by skilled craftsmen.',
  alternates: { canonical: '/manufacturing' },
}

const process = [
  {
    title: 'Timber selection',
    text: 'Work begins at the timber racks, where wood is chosen piece by piece for each frame.',
    image: factoryStills[0],
  },
  {
    title: 'Pattern marking',
    text: 'Patterns are measured and marked by hand on the cutting table before anything is cut.',
    image: factoryStills[1],
  },
  {
    title: 'Frame building',
    text: 'Craftsmen shape and assemble the frame — including the curved forms that define our silhouettes.',
    image: factoryStills[2],
  },
  {
    title: 'Upholstery & finishing',
    text: 'Fabric is drawn over each form and smoothed by hand until every curve and seam sits as it should.',
    image: factoryStills[3],
  },
]

export default function ManufacturingPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our Manufacturing"
        title="Behind Every Creation, A Craft."
        intro="From the first cut to the final finish, every Scalvini creation takes shape through skilled craftsmanship, attention to detail and a commitment to quality — in our own workshop."
      />

      <section aria-label="Factory film" className="bg-foreground text-background">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
          <div className="md:col-span-5 lg:col-span-4 lg:col-start-2">
            <FactoryVideo className="aspect-[9/16] max-h-[85svh] w-full" />
          </div>
          <div className="flex flex-col gap-6 md:col-span-6 md:col-start-7">
            <Eyebrow className="text-secondary">The workshop</Eyebrow>
            <p className="font-serif text-3xl font-light leading-snug text-pretty md:text-4xl">
              This is where Scalvini furniture is made — by hand, by people who know their craft, in a space we built for
              it.
            </p>
            <p className="max-w-md leading-relaxed text-background/70">
              Scalvini is more than a furniture retailer. Owning our manufacturing lets us control every stage of the
              making, and hold every piece to the same standard.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="process-title" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <Reveal className="mb-16">
          <SectionHeading eyebrow="The Process" title="How a Scalvini piece takes shape" />
        </Reveal>
        <ol className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 100} className="flex flex-col gap-5">
              <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                <Image src={step.image.src} alt={step.image.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </div>
              <div className="flex flex-col gap-2 border-t border-border pt-5">
                <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-primary">Step {i + 1}</span>
                <h3 className="font-serif text-2xl font-light">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section aria-labelledby="quality-title" className="border-t border-border bg-secondary/50">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <Reveal className="relative aspect-[4/5] overflow-hidden md:col-span-5">
            <Image src={factoryStills[5].src} alt={factoryStills[5].alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </Reveal>
          <div className="flex flex-col gap-6 md:col-span-6 md:col-start-7">
            <Reveal>
              <SectionHeading
                eyebrow="Quality"
                title="Held to a rigorous standard"
                intro="Our Co-Founder and Operations Lead, Shubham Chheda, ensures every piece meets our rigorous standards before it leaves the workshop. We source fine leathers, fabrics and hardwoods, and every piece is handcrafted by skilled artisans."
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Workshop gallery" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {factoryStills.map((s) => (
            <li key={s.src} className="flex flex-col gap-2">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
              </div>
              <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{s.caption}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Visit the factory" className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10">
      <div className="flex flex-col gap-4 border-t border-border pt-12 md:max-w-xl">
          <h2 className="font-serif text-3xl">Visit our factory</h2>
          <p className="text-muted-foreground">
          See how your furniture is made. Visitors are welcome at our Bhiwandi workshop.
          </p>
          <address className="not-italic leading-relaxed">
          {site.factoryAddress.lines.map((l) => (
              <span key={l} className="block">{l}</span>
          ))}
          </address>
          <a href={site.factoryAddress.mapUrl} target="_blank" rel="noopener noreferrer" className="w-fit border-b border-current pb-0.5 text-sm hover:text-primary">
          Open in Maps
          </a>
      </div>
      </section>

      <FinalCta />
    </>
  )
}
