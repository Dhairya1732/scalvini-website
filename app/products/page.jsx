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
      name: "Milano Sectional",
      image: "/luxury-modern-sectional-sofa.jpg",
      category: "Sectional",
      description:
        "A spacious L-shaped sectional with premium leather upholstery and hand-stitched details. Perfect for large living spaces.",
      material: "Premium Leather",
      dimensions: '120" x 96" x 36"',
    },
    {
      id: 2,
      name: "Verona Chaise",
      image: "/elegant-chaise-lounge-sofa.jpg",
      category: "Chaise",
      description:
        "An elegant chaise lounge with curved armrests and deep seating comfort. Features contemporary design.",
      material: "Fabric Blend",
      dimensions: '84" x 48" x 34"',
    },
    {
      id: 3,
      name: "Roma Loveseat",
      image: "/modern-loveseat-sofa.jpg",
      category: "Loveseat",
      description:
        "A sophisticated loveseat with clean lines and minimalist aesthetics. Ideal for apartments and small spaces.",
      material: "Linen Fabric",
      dimensions: '72" x 42" x 32"',
    },
    {
      id: 4,
      name: "Florence Ottoman",
      image: "/luxury-ottoman-furniture.jpg",
      category: "Ottoman",
      description:
        "A luxurious ottoman with storage compartment and premium upholstery. Great for footrest or seating.",
      material: "Top Grain Leather",
      dimensions: '48" x 36" x 18"',
    },
    {
      id: 5,
      name: "Tuscany Sofa",
      image: "/classic-italian-sofa-design.jpg",
      category: "Sofa",
      description: "A classic sofa with rolled arms and nailhead trim. Timeless elegance with modern comfort.",
      material: "Velvet Upholstery",
      dimensions: '96" x 40" x 36"',
    },
    {
      id: 6,
      name: "Monaco Recline",
      image: "/reclining-sofa-luxury.jpg",
      category: "Recliner",
      description:
        "An innovative power reclining sofa with USB charging and memory foam. Perfect for entertainment spaces.",
      material: "Microsuede",
      dimensions: '88" x 44" x 42"',
    },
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