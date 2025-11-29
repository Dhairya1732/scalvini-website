"use client"

export default function ContactInfo() {
  return (
    <section className="py-8 sm:py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-sans font-bold text-foreground mb-8 sm:mb-16 text-center">
          Get In Touch
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Details */}
          <div>
            <div className="mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl font-sans font-bold text-foreground mb-2 sm:mb-3">Address</h3>
              <p className="text-xs sm:text-base text-foreground leading-relaxed">
                Scalvini Furniture Showroom
                <br />
                123 Design District
                <br />
                New York, NY 10001
              </p>
            </div>

            <div className="mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl font-sans font-bold text-foreground mb-2 sm:mb-3">Phone</h3>
              <p className="text-xs sm:text-base text-foreground">
                <a href="tel:+1-212-555-0123" className="hover:text-primary transition">
                  +1 (212) 555-0123
                </a>
              </p>
            </div>

            <div className="mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl font-sans font-bold text-foreground mb-2 sm:mb-3">Email</h3>
              <p className="text-xs sm:text-base text-foreground">
                <a href="mailto:info@scalvini.com" className="hover:text-primary transition">
                  info@scalvini.com
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-sans font-bold text-foreground mb-2 sm:mb-3">Hours</h3>
              <p className="text-xs sm:text-base text-foreground">
                Monday - Friday: 9:00 AM - 6:00 PM
                <br />
                Saturday: 10:00 AM - 4:00 PM
                <br />
                Sunday: Closed
              </p>
            </div>
          </div>

          {/* Google Maps */}
          <div className="h-80 sm:h-96 md:h-full md:min-h-96 rounded-sm overflow-hidden border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00601!3d40.71282!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a23e6d1b0ad%3A0x0!2sNew%20York%20Design%20District!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}