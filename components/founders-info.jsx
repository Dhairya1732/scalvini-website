"use client"

export default function FoundersInfo() {
  const founders = [
    {
      name: "Nilesh Chheda",
      role: "Founder & Design Director",
      bio: "With over 30 years of experience in furniture design, Mr. Nilesh founded Scalvini to merge traditional craftsmanship with modern aesthetics.",
      image: "/nilesh-chheda.jpeg",
    },
    {
      name: "Shubham Chheda",
      role: "Co-Founder & Operations Lead",
      bio: "Mr. Shubham brings a fresh perspective and a passion for sustainable luxury. He ensures every piece meets our rigorous standards.",
      image: "/shubham-chheda.jpeg",
    },
  ]

  return (
    <section className="py-8 sm:py-16 md:py-24 bg-primary/5">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-sans font-bold text-foreground mb-8 sm:mb-16 text-center text-balance">
          Meet the Founders
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-12">
          {founders.map((founder, index) => (
            <div key={index} className="bg-background rounded-sm overflow-hidden border border-border">
              <div className="h-60 sm:h-90 overflow-hidden bg-primary/5">
                <img
                  src={founder.image || "/placeholder.svg"}
                  alt={founder.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-sans font-bold text-foreground mb-1">{founder.name}</h3>
                <p className="text-sm sm:text-base text-primary font-medium mb-3 sm:mb-4">{founder.role}</p>
                <p className="text-xs sm:text-base text-foreground leading-relaxed">{founder.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}