import { Playfair_Display, Lora } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "600", "700"] })
const lora = Lora({ subsets: ["latin"], weight: ["400", "500", "600"] })

export const metadata = {
    title: "Scalvini - Premium Sofas & Furniture",
    description: "Discover luxury sofas and premium furniture designed for modern elegance.",
}

export const viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#6B7C3E",
    userScalable: true,
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${playfair.variable} ${lora.variable}`}>{children}</body>
        </html>
    )
}
