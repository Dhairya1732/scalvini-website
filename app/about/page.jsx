"use client"

import Navigation from "@/components/navigation"
import VisionMission from "@/components/vision-mission"
import FoundersInfo from "@/components/founders-info"
import ContactInfo from "@/components/contact-info"
import Footer from "@/components/footer"

export default function AboutPage() {
    return (
        <main className="bg-background">
            <Navigation />
            <VisionMission />
            <FoundersInfo />
            <ContactInfo />
            <Footer />
        </main>
    )
}
