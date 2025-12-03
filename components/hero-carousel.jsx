"use client"

import Link from "next/link"
import { useState, useEffect } from "react"

export default function HeroCarousel() {
    const [activeSlide, setActiveSlide] = useState(0)

    const slides = [
        {
            title: "Moroso Collection",
            subtitle: "Organic Sculptural Comfort for Modern Spaces",
            description:
                "Turn your living room into a modern art gallery — with a sofa you actually want to sit on.",
            image: "/moroso-fabric-sectional-sofa.webp",
        },
        {
            title: "Roma Lounge Chair",
            subtitle: "Soft Curves. Bold Character",
            description: "Sink into sculpted comfort, a lounge chair that turns everyday sitting into pure relaxation.",
            image: "/roma-slatted-arm-lounge-chair.jpg",
        },
        {
            title: "Nordic Collection",
            subtitle: "The Art of Living",
            description:
                "Transform your space with our Nordic collection, blending minimalist aesthetics with maximum elegance.",
            image: "/nordic-curved-base-dining-table.jpg",
        },
    ]

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length)
        }, 5000)
        return () => clearInterval(timer)
    }, [])

    const goToSlide = (index) => {
        setActiveSlide(index)
    }

    const goToPrevious = () => {
        setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
    }

    const goToNext = () => {
        setActiveSlide((prev) => (prev + 1) % slides.length)
    }

    return (
        <div className="pt-16 sm:pt-20 relative h-80 sm:h-96 md:h-[600px] w-full overflow-hidden">
            {/* Slides */}
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ${index === activeSlide ? "opacity-100" : "opacity-0"
                        }`}
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: `url('${slide.image}')`,
                            opacity: 0.4,
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />

                    {/* Text Content */}
                    <div className="relative h-full flex items-center justify-center text-center">
                        <div className="max-w-2xl px-3 sm:px-4 z-10">
                            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-primary mb-2 sm:mb-4 text-balance">
                                {slide.title}
                            </h1>
                            <p className="text-sm sm:text-lg md:text-xl lg:text-2xl text-primary/80 mb-2 sm:mb-4 font-light">
                                {slide.subtitle}
                            </p>
                            <p className="text-xs sm:text-base md:text-lg text-foreground/70 mb-4 sm:mb-8 text-pretty">
                                {slide.description}
                            </p>
                            <Link href="/products">
                                <button className="bg-primary hover:bg-accent text-background px-4 sm:px-8 py-2 sm:py-3 rounded-sm font-medium transition text-sm sm:text-base">
                                    Explore Collection
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation Controls */}
            <button
                onClick={goToPrevious}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 bg-primary/80 hover:bg-primary text-background p-1 sm:p-2 rounded-full transition"
                aria-label="Previous slide"
            >
                <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>

            <button
                onClick={goToNext}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 bg-primary/80 hover:bg-primary text-background p-1 sm:p-2 rounded-full transition"
                aria-label="Next slide"
            >
                <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2 sm:gap-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`h-1.5 sm:h-2 rounded-full transition-all ${index === activeSlide ? "bg-primary w-6 sm:w-8" : "bg-primary/50 w-1.5 sm:w-2"
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    )
}
