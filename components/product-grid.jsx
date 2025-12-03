"use client"
import ProductCard from "./product-card"

export default function ProductGrid({ products }) {
    return (
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 pb-12">
            {products.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-sm sm:text-base md:text-lg text-muted">No products found. Try a different search.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    )
}