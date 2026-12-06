import type { Metadata } from 'next'
import { FinalCta, FounderProfiles, PageIntro, VisionMission } from '@/components/shared-sections'

export const metadata: Metadata = {
  title: 'Our Founders',
  description: 'Meet Nilesh Chheda, Founder & Design Director, and Shubham Chheda, Co-Founder & Operations Lead of Scalvini.',
  alternates: { canonical: '/founders' },
}

export default function FoundersPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our Founders"
        title="The people behind every piece"
        intro="Scalvini is led by two founders — one shaping how our furniture looks and feels, the other ensuring how it is made and delivered lives up to it."
      />
      <section className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10 md:pb-32">
        <FounderProfiles detailed />
      </section>
      <VisionMission />
      <FinalCta />
    </>
  )
}
