import {
  AboutTeaser,
  FactorySection,
  FeaturedCollections,
  Hero,
  ProductShowcase,
  ScalviniDifference,
} from '@/components/home-sections'
import { FinalCta, FounderProfiles, VisionMission } from '@/components/shared-sections'
import { SectionHeading } from '@/components/section-heading'
import { TextLink } from '@/components/button-link'
import { Testimonials } from '@/components/testimonials'

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <FactorySection />
      <ScalviniDifference />
      <ProductShowcase />
      <AboutTeaser />
      <section aria-labelledby="founders-title" className="border-t border-border">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-14 px-5 py-24 md:px-10 md:py-32">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Meet the Founders" title="A family devoted to the craft" />
            <TextLink href="/founders">Read their story</TextLink>
          </div>
          <FounderProfiles />
        </div>
      </section>
      <VisionMission />
      <Testimonials />
      <FinalCta />
    </>
  )
}
