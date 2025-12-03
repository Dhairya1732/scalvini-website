"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

export default function ProductCard({ product }) {
    const [isExpanded, setIsExpanded] = useState(false)

    return (
        <div className="border border-border rounded-sm overflow-hidden bg-background hover:shadow-lg transition-shadow">
            {/* Image */}
            <div className="relative h-64 w-full overflow-hidden bg-primary/5">
                <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
            </div>

            {/* Basic Info */}
            <div className="p-6">
                <h3 className="text-xl font-sans font-bold text-foreground mb-2">{product.name}</h3>
                <p className="text-sm mb-3">{product.category}</p>

                {/* Expand Button */}
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="w-full flex items-center justify-between bg-primary/10 hover:bg-primary/20 text-primary px-4 py-2 rounded-sm transition font-medium"
                >
                    <span>{isExpanded ? "Hide Details" : "View Details"}</span>
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>

                {/* Expanded Content */}
                {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-border space-y-3">
                        <div>
                            <p className="text-sm font-medium font-semibold">Description</p>
                            <p className="text-foreground leading-relaxed">{product.description}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <p className="text-sm font-medium font-semibold">Material</p>
                                <p className="text-foreground">{product.material}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium font-semibold">Dimensions</p>
                                <p className="text-foreground text-sm">{product.dimensions}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}