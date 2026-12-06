'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { testimonials } from '@/lib/content'
import { Eyebrow } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const total = testimonials.length
  const go = (step: number) => setIndex((i) => (i + step + total) % total)
  const current = testimonials[index]

  return (
    <section aria-labelledby="testimonials-title" className="bg-secondary">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
        <div className="flex flex-col gap-5 md:col-span-4">
          <Eyebrow>In their words</Eyebrow>
          <h2 id="testimonials-title" className="font-serif text-4xl font-light leading-tight text-balance md:text-5xl">
            What our clients say
          </h2>
          <div className="mt-4 flex items-center gap-3">
            <SliderButton onClick={() => go(-1)} label="Previous testimonial">
              <ArrowLeft className="size-4" aria-hidden />
            </SliderButton>
            <SliderButton onClick={() => go(1)} label="Next testimonial">
              <ArrowRight className="size-4" aria-hidden />
            </SliderButton>
          </div>
        </div>

        <div className="md:col-span-8">
          <figure key={index} aria-live="polite" className="flex min-h-72 flex-col justify-between gap-10 animate-in fade-in duration-700">
            <blockquote className="font-serif text-3xl font-light leading-snug text-pretty md:text-4xl lg:text-[2.75rem]">
              <p>{`“${current.quote}”`}</p>
            </blockquote>
            <figcaption className="flex flex-col gap-1 border-t border-foreground/20 pt-6">
              <span className="text-sm font-semibold uppercase tracking-[0.2em]">{current.name}</span>
              <span className="text-sm text-muted-foreground">{current.detail}</span>
            </figcaption>
          </figure>
          <div className="mt-8 flex gap-2" role="tablist" aria-label="Choose testimonial">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial from ${t.name}`}
                onClick={() => setIndex(i)}
                className="flex h-6 items-center"
              >
                <span className={cn('block h-px transition-all duration-500', i === index ? 'w-12 bg-foreground' : 'w-6 bg-foreground/30')} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function SliderButton({ onClick, label, children }: { onClick: () => void; label: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex size-12 items-center justify-center rounded-full border border-foreground/30 transition-colors hover:bg-foreground hover:text-background"
    >
      {children}
    </button>
  )
}
