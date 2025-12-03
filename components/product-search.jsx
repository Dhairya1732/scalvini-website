"use client"

import { Search } from "lucide-react"

export default function ProductSearch({ searchQuery, setSearchQuery }) {
    return (
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 mb-8 sm:mb-12 pt-4 sm:pt-6 md:pt-8">
            <div className="relative">
                <Search className="absolute left-3 sm:left-4 top-2.5 sm:top-3.5 w-4 h-4 sm:w-5 sm:h-5" />
                <input
                    type="text"
                    placeholder="Search by product name or category..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 sm:pl-12 pr-4 py-2 sm:py-3 rounded-sm border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base"
                />
            </div>
        </div>
    )
}
