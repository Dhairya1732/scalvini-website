import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ButtonLink } from '@/components/button-link'
import { ProductCard } from '@/components/product-card'
import { Reveal } from '@/components/reveal'
import { Eyebrow } from '@/components/section-heading'
import { factoryStills } from '@/lib/content'
import { getCategoryLabel, getProduct, getRelatedProducts, products } from '@/lib/products'
import { whatsappLink } from '@/lib/site'

export const dynamicParams = false

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}
  return {
    title: product.name,
    description: `${product.name} — ${product.tagline} ${product.description}`.slice(0, 160),
    alternates: { canonical: `/collections/${product.slug}` },
    openGraph: { images: [{ url: product.image, alt: product.name }] },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const related = getRelatedProducts(product)
  const specs = [
    { label: 'Type', value: product.type },
    { label: 'Category', value: getCategoryLabel(product.category) },
    ...(product.collection ? [{ label: 'Collection', value: product.collection }] : []),
    { label: 'Dimensions', value: 'Shared on enquiry' },
    { label: 'Upholstery & materials', value: 'Options shared on enquiry' },
  ]

  return (
    <>
      <nav aria-label="Breadcrumb" className="mx-auto max-w-[1440px] px-5 pt-8 md:px-10">
        <ol className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <li>
            <Link href="/collections" className="hover:text-foreground">Collections</Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href={`/collections?category=${product.category}`} className="hover:text-foreground">
              {getCategoryLabel(product.category)}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-foreground">{product.name}</li>
        </ol>
      </nav>

      <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-10 md:grid-cols-12 md:px-10 md:py-14">
        <div className="bg-secondary md:col-span-7 md:sticky md:top-24 md:self-start animate-in fade-in duration-1000">
        <Image
            src={product.image}
            alt={product.name}
            width={1600}
            height={1000}
            priority
            sizes="(min-width: 768px) 58vw, 100vw"
            className="h-auto w-full"
        />
        </div>

        <div className="flex flex-col gap-10 md:col-span-5 md:py-6 md:pl-6">
          <div className="flex flex-col gap-5 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200 fill-mode-both">
            <Eyebrow>{product.collection ?? getCategoryLabel(product.category)}</Eyebrow>
            <h1 className="font-serif text-5xl font-light leading-[1.02] text-balance md:text-6xl">{product.name}</h1>
            <p className="font-serif text-2xl font-light italic text-muted-foreground">{product.tagline}</p>
            <p className="leading-relaxed text-foreground/80 text-pretty">{product.description}</p>
          </div>

          <div className="flex flex-col gap-3">
            <ButtonLink href={`/contact?product=${product.slug}`} variant="dark">
              Enquire About This Product
            </ButtonLink>
            <div className="grid gap-3 sm:grid-cols-2">
              <ButtonLink
                href={whatsappLink(`Hello Scalvini, I would like more information about the ${product.name}.`)}
                external
                variant="outline"
              >
                Request More Information
              </ButtonLink>
              <ButtonLink href="/contact?intent=consultation" variant="outline">
                Book a Consultation
              </ButtonLink>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.24em]">Features</h2>
            <ul className="flex flex-col">
              {product.features.map((f) => (
                <li key={f} className="border-t border-border py-3 text-sm">{f}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.24em]">Specifications</h2>
            <dl className="flex flex-col">
              {specs.map((s) => (
                <div key={s.label} className="grid grid-cols-2 gap-4 border-t border-border py-3 text-sm">
                  <dt className="text-muted-foreground">{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="made-title" className="bg-foreground text-background">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 id="made-title" className="font-serif text-4xl font-light text-balance md:text-5xl">Made in our workshop</h2>
            <Link href="/manufacturing" className="w-fit border-b border-current pb-1 text-xs font-semibold uppercase tracking-[0.2em]">
              See how we make it
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {factoryStills.slice(0, 4).map((s) => (
              <li key={s.src} className="relative aspect-[3/4] overflow-hidden">
                <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="related-title" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <h2 id="related-title" className="mb-12 font-serif text-4xl font-light md:text-5xl">You may also like</h2>
        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 100}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  )
}
