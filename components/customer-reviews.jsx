"use client"

export default function CustomerReviews() {
  const reviews = [
    {
      name: "Elena Rossi",
      role: "Architect, Milan",
      rating: 5,
      text: "The Milano sectional is absolutely stunning. The attention to detail and quality of materials is unmatched. My clients are always amazed.",
    },
    {
      name: "Marco Benedetti",
      role: "Interior Designer",
      rating: 5,
      text: "I recommend Scalvini to all my clients. The craftsmanship is exceptional and the designs are timeless. Worth every penny.",
    },
    {
      name: "Sophie Laurent",
      role: "Homeowner, Paris",
      rating: 5,
      text: "I've never felt more comfortable. The Verona chaise is my favorite piece in my home. Customer service was wonderful throughout.",
    },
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