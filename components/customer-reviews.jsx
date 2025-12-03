"use client"

export default function CustomerReviews() {
    const reviews = [
        {
            name: "Tanya Bhide",
            role: "Architect, Mumbai",
            rating: 5,
            text: "The Moroso sectional is absolutely amazing. The finishing and material quality totally top class. My clients always get very impressed.",
        },
        {
            name: "Shobhit Gupta",
            role: "Interior Designer, Delhi",
            rating: 5,
            text: "I always tell my clients to go with Scalvini. The workmanship is bang on, designs look classy and will stay so for years. Worth every Rupee spent.",
        },
        {
            name: "Darshana Thakur",
            role: "Homeowner, Bengaluru",
            rating: 5,
            text: "I have never felt so comfortable at my home before! The Roma Lounge Chair is now my favourite furniture. And Customer service was wonderful.",
        }
    ]

    return (
        <section className="py-8 sm:py-16 md:py-24 bg-primary/5">
            <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
                <div className="text-center mb-8 sm:mb-16">
                    <h2 className="text-2xl sm:text-4xl md:text-5xl font-sans font-bold text-foreground mb-2 sm:mb-4 text-balance">
                        What Our Customers Say
                    </h2>
                    <p className="text-xs sm:text-base md:text-lg">
                        Hear from those who have brought Scalvini into their homes
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-background rounded-sm p-4 sm:p-8 border border-border">
                            <div className="flex items-center mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <svg key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            <p className="text-foreground mb-4 leading-relaxed italic text-xs sm:text-base">"{review.text}"</p>
                            <div className="border-t border-border pt-4">
                                <p className="font-sans font-semibold text-foreground text-sm sm:text-base">{review.name}</p>
                                <p className="text-xs sm:text-sm">{review.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}