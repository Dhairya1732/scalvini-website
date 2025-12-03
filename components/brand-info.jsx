"use client"

export default function BrandInfo() {
    return (
        <section className="py-8 sm:py-16 md:py-24 bg-background">
            <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
                <div className="text-center mb-8 sm:mb-16">
                    <h2 className="text-2xl sm:text-4xl md:text-5xl font-sans font-bold text-foreground mb-2 sm:mb-4 text-balance">
                        Crafted for Living
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed px-2">
                        At Scalvini, we believe every sofa tells a story. Our collection merges timeless design with contemporary
                        aesthetics, creating pieces that transform houses into homes.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-8">
                    <div className="text-center">
                        <div className="mb-4">
                            <div className="inline-block bg-primary/10 rounded-full p-3 sm:p-4">
                                <svg
                                    className="w-6 h-6 sm:w-8 sm:h-8 text-primary"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-lg sm:text-xl font-sans font-bold text-foreground mb-2 sm:mb-3">Premium Materials</h3>
                        <p className="text-xs sm:text-sm md:text-base leading-relaxed px-2">
                            We source the finest leather, fabrics, and hardwoods from suppliers across Europe for uncompromising
                            quality.
                        </p>
                    </div>

                    <div className="text-center">
                        <div className="mb-4">
                            <div className="inline-block bg-primary/10 rounded-full p-3 sm:p-4">
                                <svg
                                    className="w-6 h-6 sm:w-8 sm:h-8 text-primary"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                                    />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-lg sm:text-xl font-sans font-bold text-foreground mb-2 sm:mb-3">
                            Expert Craftsmanship
                        </h3>
                        <p className="text-xs sm:text-sm md:text-base leading-relaxed px-2">
                            Each piece is handcrafted by skilled artisans with decades of experience in furniture design and creation.
                        </p>
                    </div>

                    <div className="text-center">
                        <div className="mb-4">
                            <div className="inline-block bg-primary/10 rounded-full p-3 sm:p-4">
                                <svg
                                    className="w-6 h-6 sm:w-8 sm:h-8 text-primary"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-lg sm:text-xl font-sans font-bold text-foreground mb-2 sm:mb-3">
                            Customer Satisfaction
                        </h3>
                        <p className="text-xs sm:text-sm md:text-base leading-relaxed px-2">
                            With a 98% satisfaction rate and lifetime support, we stand behind every sofa we create.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}