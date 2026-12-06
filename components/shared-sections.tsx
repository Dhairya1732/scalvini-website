import Image from 'next/image'
import { ButtonLink } from '@/components/button-link'
import { Reveal } from '@/components/reveal'
import { Eyebrow } from '@/components/section-heading'
import { founders, mission, vision } from '@/lib/content'

export function PageIntro({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="mx-auto max-w-[1440px] px-5 pt-16 pb-12 md:px-10 md:pt-24 md:pb-16">
      <div className="flex max-w-3xl flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-serif text-5xl font-light leading-[1.02] tracking-tight text-balance md:text-7xl">{title}</h1>
        {intro && <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">{intro}</p>}
      </div>
    </section>
  )
}

export function VisionMission() {
  return (
    <section aria-labelledby="vision-title" className="bg-foreground text-background">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
        <Reveal className="relative aspect-[4/5] overflow-hidden md:col-span-5">
          <Image
            src="/images/factory/finished-sofa.jpg"
            alt="A finished curved Scalvini sofa resting on the workshop floor"
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </Reveal>
        <div className="flex flex-col justify-center gap-16 md:col-span-6 md:col-start-7">
          <Reveal className="flex flex-col gap-5">
            <Eyebrow className="text-secondary">Our Vision</Eyebrow>
            <h2 id="vision-title" className="sr-only">
              Vision and Mission
            </h2>
            <p className="font-serif text-2xl font-light leading-snug text-pretty md:text-3xl">{vision}</p>
          </Reveal>
          <Reveal className="flex flex-col gap-5 border-t border-background/20 pt-12" delay={150}>
            <Eyebrow className="text-secondary">Our Mission</Eyebrow>
            <p className="font-serif text-2xl font-light leading-snug text-pretty md:text-3xl">{mission}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function FounderProfiles({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="grid gap-16 md:grid-cols-2 md:gap-10">
      {founders.map((f, i) => (
        <Reveal as="article" key={f.name} delay={i * 150} className="flex flex-col gap-7">
          <div className="relative flex aspect-[4/5] items-end overflow-hidden bg-secondary p-8">
            {f.image ? (
              <Image src={f.image} alt={`Portrait of ${f.name}`} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
            ) : (
              <span aria-hidden className="font-serif text-[9rem] font-light leading-none text-primary/80 md:text-[12rem]">
                {f.initials}
              </span>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-primary">{f.role}</p>
            <h3 className="font-serif text-4xl font-light">{f.name}</h3>
          </div>
          {detailed ? (
            <div className="flex flex-col gap-4">
              {f.bio.map((p) => (
                <p key={p} className="leading-relaxed text-muted-foreground text-pretty">
                  {p}
                </p>
              ))}
            </div>
          ) : (
            <p className="max-w-md leading-relaxed text-muted-foreground text-pretty">{f.summary}</p>
          )}
        </Reveal>
      ))}
    </div>
  )
}

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="relative isolate overflow-hidden">
      <Image
        src="/images/hero-living.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-foreground/55" />
      <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-8 px-5 py-28 text-background md:px-10 md:py-40">
        <Reveal className="flex max-w-3xl flex-col gap-6">
          <h2 id="final-cta-title" className="font-serif text-5xl font-light leading-[1.02] text-balance md:text-7xl">
            Let&apos;s Create a Space That Feels Like You.
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-background/85 text-pretty">
            Discover furniture that brings together thoughtful design, exceptional comfort and enduring quality.
          </p>
        </Reveal>
        <Reveal className="flex flex-col gap-3 sm:flex-row" delay={150}>
          <ButtonLink href="/collections" variant="light">
            Explore Our Collection
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline-light">
            Get in Touch
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}
