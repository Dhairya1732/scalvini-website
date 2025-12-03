"use client"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 mb-8">
          <div>
            <h4 className="text-lg font-sans font-bold mb-4">SCALVINI</h4>
            <p className="text-background/80 text-sm leading-relaxed">
              Premium sofas and furniture crafted with modern design and timeless elegance.
            </p>
          </div>

          <div>
            <h4 className="font-sans font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="text-background/80 hover:text-background transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/products" className="text-background/80 hover:text-background transition">
                  Products
                </a>
              </li>
              <li>
                <a href="/about" className="text-background/80 hover:text-background transition">
                  About
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-bold mb-4">Follow Us</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-background/80 hover:text-background transition">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="text-background/80 hover:text-background transition">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="text-background/80 hover:text-background transition">
                  Pinterest
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-sm text-background/80">
          <p>&copy; 2025 Scalvini. All rights reserved. | Design inspired by premium furniture brands.</p>
        </div>
      </div>
    </footer>
  )
}