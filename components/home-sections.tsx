import Image from 'next/image'
import Link from 'next/link'
import { ButtonLink, TextLink } from '@/components/button-link'
import { FactoryVideo } from '@/components/factory-video'
import { ProductCard } from '@/components/product-card'
import { Reveal } from '@/components/reveal'
import { Eyebrow, SectionHeading } from '@/components/section-heading'
import { factoryStills } from '@/lib/content'
import { featuredCollections, getProduct, type Product } from '@/lib/products'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] md:h-[calc(100svh-5rem)] md:min-h-[600px] md:aspect-auto">
        <Image
          src="/images/hero-living.jpg"
          alt="A curved ivory Scalvini sofa and lounge chair in a stone-walled living room overlooking an olive garden"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center] md:object-center animate-in fade-in zoom-in-[1.03] duration-[1600ms] fill-mode-both"
        />
      </div>
      <div className="mx-auto max-w-[1440px] px-5 py-12 md:absolute md:inset-0 md:flex md:items-center md:px-10 md:py-0">
        <div className="flex max-w-xl flex-col gap-7 md:max-w-[34rem] lg:max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary animate-in fade-in slide-in-from-bottom-3 duration-1000 delay-300 fill-mode-both">
            Contemporary Furniture · Made in India
          </p>
          <h1
            id="hero-title"
            className="font-serif text-6xl font-light leading-[0.98] tracking-tight text-balance md:text-7xl lg:text-8xl animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 fill-mode-both"
          >
            Designed to Live Beautifully.
          </h1>
          <p className="max-w-md text-base leading-relaxed text-foreground/80 text-pretty md:text-lg animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700 fill-mode-both">
            Thoughtfully designed furniture, crafted with precision to bring timeless elegance and exceptional comfort
            into your living spaces.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-900 fill-mode-both">
            <ButtonLink href="/collections" variant="dark">
              Explore Collection
            </ButtonLink>
            <ButtonLink href="/about" variant="outline">
              Discover Scalvini
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}

export function FeaturedCollections() {
  const [first, ...rest] = featuredCollections
  return (
    <section aria-labelledby="collections-title" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
      <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <SectionHeading eyebrow="Collections" title="Pieces with a point of view" />
        </Reveal>
        <Reveal delay={100}>
          <TextLink href="/collections">View all collections</TextLink>
        </Reveal>
      </div>
      <div className="grid gap-6 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <CollectionTile collection={first} className="aspect-[4/3] md:aspect-auto md:h-full md:min-h-[640px]" />
        </Reveal>
        <div className="flex flex-col gap-6 md:col-span-5">
          {rest.map((c, i) => (
            <Reveal key={c.name} delay={(i + 1) * 120}>
              <CollectionTile collection={c} className="aspect-[4/3]" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function CollectionTile({ collection, className }: { collection: (typeof featuredCollections)[number]; className?: string }) {
  return (
    <Link href={`/collections/${collection.slug}`} className="group flex h-full flex-col gap-5">
      <div className={`relative overflow-hidden bg-secondary ${className}`}>
        <Image
          src={collection.image}
          alt={collection.name}
          fill
          sizes="(min-width: 768px) 55vw, 100vw"
          className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-serif text-3xl font-light">{collection.name}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{collection.description}</p>
        <span className="mt-2 w-fit border-b border-current pb-1 text-xs font-semibold uppercase tracking-[0.2em] transition-colors group-hover:text-primary">
          Explore Collection
        </span>
      </div>
    </Link>
  )
}

export function FactorySection() {
  return (
    <section aria-labelledby="factory-title" className="bg-foreground text-background">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-24 md:grid-cols-12 md:gap-10 md:px-10 md:py-32">
        <Reveal className="md:col-span-5 lg:col-span-4 lg:col-start-2">
          <FactoryVideo className="aspect-[9/16] max-h-[85svh] w-full" />
        </Reveal>
        <div className="flex flex-col gap-10 md:col-span-7 md:pl-6 lg:col-span-6 lg:col-start-7">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Inside our workshop"
              title="Behind Every Creation, A Craft."
              intro="From the first cut to the final finish, every Scalvini creation takes shape through skilled craftsmanship, attention to detail and a commitment to quality."
            />
          </Reveal>
          <Reveal delay={120}>
            <ul className="grid grid-cols-3 gap-3">
              {factoryStills.slice(0, 3).map((s) => (
                <li key={s.src} className="flex flex-col gap-2">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 15vw, 30vw" className="object-cover" />
                  </div>
                  <span className="text-[0.6875rem] uppercase tracking-[0.18em] text-background/60">{s.caption}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={200}>
            <ButtonLink href="/manufacturing" variant="light" className="w-full sm:w-auto">
              Discover Our Manufacturing
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const differences = [
  { title: 'In-house manufacturing', text: 'Our pieces are built in our own workshop, where design and making sit side by side.' },
  { title: 'Skilled craftsmanship', text: 'Each piece is handcrafted by skilled artisans with decades of experience.' },
  { title: 'Premium materials', text: 'We source fine leathers, fabrics and hardwoods for uncompromising quality.' },
  { title: 'Attention to detail', text: 'Patterns are marked by hand and every seam and curve is finished with care.' },
  { title: 'Contemporary designs', text: 'Timeless forms with a modern sensibility, made to stay relevant for years.' },
  { title: 'Quality assurance', text: 'Every piece is checked against our rigorous standards before it leaves us.' },
]

export function ScalviniDifference() {
  return (
    <section aria-labelledby="difference-title" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
      <div className="grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex flex-col gap-8 md:sticky md:top-32">
            <Reveal>
              <SectionHeading eyebrow="The Scalvini Difference" title="Made by hand. Measured by detail." />
            </Reveal>
            <Reveal delay={100} className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/factory/upholstery-finishing.jpg"
                alt="Hands smoothing upholstery fabric over a curved sofa form"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </Reveal>
          </div>
        </div>
        <ul className="grid content-start gap-x-10 sm:grid-cols-2 md:col-span-6 md:col-start-7 md:pt-40">
          {differences.map((d, i) => (
            <Reveal as="li" key={d.title} delay={(i % 2) * 100} className="flex flex-col gap-3 border-t border-border py-8">
              <h3 className="font-serif text-2xl font-light">{d.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{d.text}</p>
            </Reveal>
          ))}
          <Reveal as="li" className="relative mt-6 aspect-[4/3] overflow-hidden sm:col-span-2">
            <Image
              src="/images/factory/pattern-marking.jpg"
              alt="A craftsman marking patterns by hand on the cutting table"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </ul>
      </div>
    </section>
  )
}

export function ProductShowcase() {
  const picks = [
    'milano-3-seater-sofa',
    'amalfi-lounge-armchair',
    'stresa-lounge-armchair',
    'verona-l-shaped-sectional',
  ]
    .map(getProduct)
    .filter(Boolean) as Product[]

  return (
    <section aria-labelledby="showcase-title" className="border-t border-border bg-secondary/50">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading eyebrow="Selected Pieces" title="Designed for the way you live" />
          </Reveal>
          <Reveal delay={100}>
            <TextLink href="/collections">Browse the catalogue</TextLink>
          </Reveal>
        </div>
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-12">
          <Reveal className="md:col-span-7 md:mt-16">
            <ProductCard product={picks[0]} aspect="aspect-[2/1]" sizes="(min-width: 768px) 58vw, 100vw" />
          </Reveal>
          <Reveal className="md:col-span-4 md:col-start-9" delay={120}>
            <ProductCard product={picks[1]} aspect="aspect-[4/5]" sizes="(min-width: 768px) 33vw, 100vw" />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{picks[1].tagline}</p>
          </Reveal>
          <Reveal className="md:col-span-4 md:col-start-2">
            <ProductCard product={picks[2]} aspect="aspect-[1/1]" sizes="(min-width: 768px) 33vw, 100vw" />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{picks[2].tagline}</p>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7 md:mt-12" delay={120}>
            <ProductCard product={picks[3]} aspect="aspect-[5/2]" sizes="(min-width: 768px) 50vw, 100vw" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function AboutTeaser() {
  return (
    <section aria-labelledby="about-title" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
      <div className="grid items-center gap-14 md:grid-cols-12">
        <Reveal className="relative aspect-[3/4] overflow-hidden md:col-span-5">
          <Image
            src="/images/factory/timber-selection.jpg"
            alt="A craftsman selecting timber from the racks in the Scalvini workshop"
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </Reveal>
        <div className="flex flex-col gap-8 md:col-span-6 md:col-start-7">
          <Reveal>
            <Eyebrow>About Scalvini</Eyebrow>
          </Reveal>
          <Reveal>
            <h2 id="about-title" className="font-serif text-4xl font-light leading-[1.05] text-balance md:text-6xl">
              Where Design Meets Craftsmanship.
            </h2>
          </Reveal>
          <Reveal className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground" delay={100}>
            <p>
              At Scalvini, we believe every sofa tells a story. Founded by Nilesh Chheda — a furniture designer with
              over 30 years of experience — the brand was created to merge traditional craftsmanship with modern
              aesthetics.
            </p>
            <p>
              Today, Scalvini designs and makes its furniture in its own workshop, pairing timeless forms with a
              contemporary eye to create pieces that transform houses into homes.
            </p>
          </Reveal>
          <Reveal delay={150} className="flex flex-wrap gap-8">
            <TextLink href="/about">Our story</TextLink>
            <TextLink href="/founders">Meet the founders</TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
