import type React from "react"
import type { Metadata } from "next"
import { Inter, Tajawal } from "next/font/google"
import "./globals.css"

// Font for English text
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

// Font for Arabic text
const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-tajawal",
})

export const metadata: Metadata = {
  title: "Qatra Humanitarian Association",
  description:
    "A humanitarian association dedicated to providing relief, psychological support, and development opportunities to those in need around the world.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${tajawal.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
