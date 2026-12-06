import type { Metadata } from 'next'
import { Suspense } from 'react'
import { CollectionsBrowser } from '@/components/collections-browser'
import { PageIntro, FinalCta } from '@/components/shared-sections'

export const metadata: Metadata = {
  title: 'Collections',
  description: 'Explore Scalvini sofas, lounge chairs, dining tables, benches and pouffes — contemporary furniture made in our own workshop.',
  alternates: { canonical: '/collections' },
}

export default function CollectionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Collections"
        title="The Scalvini Catalogue"
        intro="Sofas, lounge chairs, dining and occasional pieces — each designed with intent and made with care. Enquire about any piece to discover dimensions, upholstery and finishes."
      />
      <section className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10 md:pb-32">
        <Suspense fallback={<div className="h-96" />}>
          <CollectionsBrowser />
        </Suspense>
      </section>
      <FinalCta />
    </>
  )
}
