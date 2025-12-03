"use client"
import Navigation from "@/components/navigation"
import HeroCarousel from "@/components/hero-carousel"
import BrandInfo from "@/components/brand-info"
import CustomerReviews from "@/components/customer-reviews"
import Footer from "@/components/footer"

export default function Home() {
    return (
        <main className="bg-background">
            <Navigation />
            <HeroCarousel />
            <BrandInfo />
            <CustomerReviews />
            <Footer />
        </main>
    )
}
