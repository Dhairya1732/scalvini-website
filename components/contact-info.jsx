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
                                Office No. 17, Savani Apartments,
                                <br />
                                Rajawadi, M. G. Road,
                                <br />
                                Ghatkopar (E), Mumbai-400077
                            </p>
                        </div>

                        <div className="mb-6 sm:mb-8">
                            <h3 className="text-lg sm:text-xl font-sans font-bold text-foreground mb-2 sm:mb-3">Phone</h3>
                            <p className="text-xs sm:text-base text-foreground">
                                +91 7045754545
                            </p>
                            <p className="text-xs sm:text-base text-foreground">
                                +91 9594261829
                            </p>
                        </div>

                        <div className="mb-6 sm:mb-8">
                            <h3 className="text-lg sm:text-xl font-sans font-bold text-foreground mb-2 sm:mb-3">Email</h3>
                            <p className="text-xs sm:text-base text-foreground">
                                <a href="mailto:hello@scalvini.com" className="hover:text-primary transition">
                                    hello@scalvini.com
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
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7541.298843593372!2d72.89473949357907!3d19.079145500000013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c628d5ed79ab%3A0xcd6bf3b89d0b8720!2sAadeshwar%20Enterprise!5e0!3m2!1sen!2sin!4v1764749048197!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerpolicy="no-referrer-when-downgrade">
                        </iframe>
                    </div>
                </div>
            </div>
        </section>
    )
}