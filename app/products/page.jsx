"use client"

import { useState, useMemo } from "react"
import Navigation from "@/components/navigation"
import ProductSearch from "@/components/product-search"
import ProductGrid from "@/components/product-grid"
import Footer from "@/components/footer"

export default function ProductsPage() {
    const [searchQuery, setSearchQuery] = useState("")

    const products = [
        {
            id: 1,
            name: "Moroso Pebble Rubble Sofa",
            image: "/moroso-fabric-sectional-sofa.webp",
            category: "Modular Sectional Sofa",
            description: "An organic, sculptural modular sectional sofa consisting of irregular, pebble-like upholstered volumes. Inspired by natural rock formations, the design arranges soft rounded modules in free-form compositions to create a relaxed, art-like seating installation — ideal for spacious living areas or statement interiors.",
            material: "Fabric Blend",
            dimensions: "90.5\" x 57.5\" x 35\""
        },
        {
            id: 2,
            name: "Roma Slatted-Arm Lounge Chair",
            image: "/roma-slatted-arm-lounge-chair.jpg",
            category: "Lounge Chair",
            description: "A contemporary lounge chair featuring a plush, enveloping seat and curved backrest, paired with striking vertical-slat armrests and a low base — combining softness and sculptural structure for a stylish, cozy accent in a modern living space.",
            material: "Fabric",
            dimensions: "34\" x 32\" x 30\""
        },
        {
            id: 3,
            name: "Nordic Curved-Base Dining Table",
            image: "/nordic-curved-base-dining-table.jpg",
            category: "Dining Table",
            description: "A sculptural rectangular dining table with a sleek, minimalist top and dramatic curved U-shaped wooden base — blends contemporary minimalism with organic fluidity; ideal as a centerpiece for modern dining spaces.",
            material: "Wood",
            dimensions: "63\" x 36\" x 30\"",
        },
        {
            id: 4,
            name: "Tarash Rounded-Arm Lounge Chair",
            image: "/tarash-rounded-arm-lounge-chair.png",
            category: "Lounge Chair",
            description: "A sculptural lounge chair with a soft, rounded seat and backrest, supported by distinctive continuous-loop wooden arm/leg frames — blends cozy seating with eye-catching, modern design. Great as a statement piece or accent seating in contemporary interiors.",
            material: "Fabric",
            dimensions: "32\" x 34\" x 30\""
        },
        {
            id: 5,
            name: "Floral-Pattern Spherical-Leg Bench",
            image: "/floral-pattern-spherical-leg-bench.jpg",
            category: "Bench",
            description: "A low, decorative upholstered bench with a floral-patterned cushion and sculptural rounded ends, supported by four spherical wooden legs — a playful, modern accent piece blending softness and geometry, ideal for a hallway, entryway, or as a statement seating at the foot of a bed.",
            material: "Fabric",
            dimensions: "48\" x 16\" x 18\""
        },
        {
            id: 6,
            name: "Anza Three Seater Sofa with Wooden Base",
            image: "/anza-3-seater-sofa.jpg",
            category: "Sofa",
            description: "A modern three-seater sofa featuring deep, plush seat cushions and wide padded arms with layered-style cushioning. The upholstery is a textured light beige fabric, resting on a low, exposed wooden base with gently splayed legs — giving it a grounded, contemporary look that balances comfort and understated style. Ideal for modern living rooms that favour minimalist yet cozy aesthetics.",
            material: "Fabric",
            dimensions: "82.7\" x 34.6\" x 26.8\""
        },
        {
            id: 7,
            name: "Mobileria Three Seater Sofa with Rounded Arm Ends",
            image: "/mobileria-3-seater-sofa.jpg",
            category: "Sofa",
            description: "A modern 3-seater sofa upholstered in light beige fabric, featuring broad, plush seat cushions, back support, and distinctive rounded arm-end detailing with circular side finishes. The base appears to be a low, solid wood platform that gives the sofa a grounded, minimalist aesthetic — perfect for contemporary living rooms that value clean form with cozy comfort.",
            material: "Fabric",
            dimensions: "84\" x 36\" x 30\""
        },
        {
            id: 8,
            name: "Homiof Curved-Base Accent Bench",
            image: "/homiof-curved-base-bench.jpg",
            category: "Bench",
            description: "A minimalist, sculptural bench with a flat cushioned seat in light neutral fabric resting on a curved wooden frame — one side supported by a graceful arched leg, the other side by a spherical wooden base. Elegant, contemporary and ideal for a modern entryway, hallway or living space as a statement seating or accent piece.",
            material: "Fabric & Wood",
            dimensions: "50\" x 16\" x 18\""
        },
        {
            id: 9,
            name: "Smile Ring-Base Pouffe",
            image: "/smile-ring-base-pouffe.jpg",
            category: "Pouffe",
            description: "A sculptural pouffe featuring a soft, textured bouclé seat cushion mounted on a continuous wooden ring base — blending modern minimalism and organic form. Works as an accent ottoman, extra seat or footrest in contemporary interiors.",
            material: "Fabric & Wood",
            dimensions: "18\" x 18\" x 18\""
        }
    ]

    const filteredProducts = useMemo(() => {
        return products.filter(
            (product) =>
                product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.category.toLowerCase().includes(searchQuery.toLowerCase()),
        )
    }, [searchQuery])

    return (
        <main className="bg-background">
            <Navigation />
            <div className="pt-20 pb-12">
                <ProductSearch searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                <ProductGrid products={filteredProducts} />
            </div>
            <Footer />
        </main>
    )
}