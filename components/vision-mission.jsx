"use client"

export default function VisionMission() {
    return (
        <section className="pt-20 sm:pt-32 pb-8 sm:pb-16 md:py-24 bg-background">
            <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
                <div className="text-center mb-8 sm:mb-12">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold text-foreground mb-4 sm:mb-6 text-balance">
                        About Scalvini
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-12">
                    <div className="bg-primary/5 p-4 sm:p-8 rounded-sm">
                        <h2 className="text-xl sm:text-2xl font-sans font-bold text-primary mb-3 sm:mb-4">Our Vision</h2>
                        <p className="text-xs sm:text-base md:text-base text-foreground leading-relaxed">
                            To become the world's most revered furniture brand, where timeless design meets uncompromising quality. We
                            envision homes filled with pieces that don't just provide comfort, but inspire conversations and create
                            lasting memories for generations to come.
                        </p>
                    </div>

                    <div className="bg-accent/10 p-4 sm:p-8 rounded-sm">
                        <h2 className="text-xl sm:text-2xl font-sans font-bold text-accent mb-3 sm:mb-4">Our Mission</h2>
                        <p className="text-xs sm:text-base md:text-base text-foreground leading-relaxed">
                            To craft exceptional sofas and furniture that elevate everyday living through superior craftsmanship,
                            sustainable practices, and innovative design. We are committed to delivering pieces that transform spaces
                            into sanctuaries of comfort and elegance.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
