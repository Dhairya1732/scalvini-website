import type { Metadata } from 'next'
import Image from 'next/image'
import { TextLink } from '@/components/button-link'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { FinalCta, FounderProfiles, PageIntro, VisionMission } from '@/components/shared-sections'
import { Testimonials } from '@/components/testimonials'

export const metadata: Metadata = {
  title: 'About Scalvini',
  description:
    'Scalvini merges traditional craftsmanship with modern aesthetics. Discover our story, philosophy, founders, vision and mission.',
  alternates: { canonical: '/about' },
}

const pillars = [
  {
    title: 'Our philosophy',
    text: 'We believe every sofa tells a story. Our collection merges timeless design with contemporary aesthetics, creating pieces that transform houses into homes.',
  },
  {
    title: 'Our design approach',
    text: 'Soft curves, honest proportions and a sculptural eye. We design pieces that feel considered in a room and effortless to live with.',
  },
  {
    title: 'Our making',
    text: 'Every piece takes shape in our own workshop, handcrafted by skilled artisans — from timber selection and frame building to the final upholstery.',
  },
  {
    title: 'Our commitment to quality',
    text: 'We source fine leathers, fabrics and hardwoods, and every piece is held to rigorous standards before it reaches a home.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our Story"
        title="Where Design Meets Craftsmanship."
        intro="Scalvini was founded to merge traditional craftsmanship with modern aesthetics — a furniture brand that designs, makes and stands behind every piece."
      />
      <section className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="relative aspect-[16/10] overflow-hidden md:aspect-[21/9]">
          <Image
            src="/images/hero-living.jpg"
            alt="A Scalvini curved sofa and lounge chair in a stone-walled living room"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
        <Reveal className="md:col-span-5">
          <SectionHeading eyebrow="The Journey" title="Three decades of design, one clear intent" />
        </Reveal>
        <Reveal className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground md:col-span-6 md:col-start-7" delay={100}>
          <p>
            With over 30 years of experience in furniture design, Nilesh Chheda founded Scalvini to bring together the
            discipline of traditional craftsmanship and the clarity of modern aesthetics.
          </p>
          <p>
            He was joined by Shubham Chheda, who brought a fresh perspective and a passion for sustainable luxury —
            ensuring every piece meets the brand’s rigorous standards.
          </p>
          <p>
            Together, they have built Scalvini into a furniture brand with its own manufacturing — one where design and
            making happen side by side, under one roof, in India.
          </p>
        </Reveal>
      </section>

      <section className="border-t border-border bg-secondary/50">
        <div className="mx-auto grid max-w-[1440px] gap-x-10 px-5 py-20 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="flex flex-col gap-4 border-t border-foreground/20 py-8">
              <h2 className="font-serif text-2xl font-light">{p.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto flex max-w-[1440px] flex-col gap-14 px-5 py-24 md:px-10 md:py-32">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Meet the Founders" title="The people behind Scalvini" />
          <TextLink href="/founders">Full profiles</TextLink>
        </div>
        <FounderProfiles />
      </section>

      <VisionMission />
      <Testimonials />
      <FinalCta />
    </>
  )
}
