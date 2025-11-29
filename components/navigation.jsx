"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="fixed top-0 left-0 right-0 bg-background border-b border-border z-50">
            <div className="max-w-8xl mx-auto px-3 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16 sm:h-20">
                    <Link href="/" className="flex items-center">
                        <Image
                            src="/images/logo.png"
                            alt="Scalvini Logo"
                            width={120}
                            height={40}
                            priority
                            className="h-8 sm:h-12 w-auto"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-foreground hover:text-primary transition">
                            Home
                        </Link>
                        <Link href="/products" className="text-foreground hover:text-primary transition">
                            Products
                        </Link>
                        <Link href="/about" className="text-foreground hover:text-primary transition">
                            About Us
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="md:hidden pb-4 border-t border-border">
                        <Link href="/" className="block py-2 text-foreground hover:text-primary">
                            Home
                        </Link>
                        <Link href="/products" className="block py-2 text-foreground hover:text-primary">
                            Products
                        </Link>
                        <Link href="/about" className="block py-2 text-foreground hover:text-primary">
                            About Us
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    )
}