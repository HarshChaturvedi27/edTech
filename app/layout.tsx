import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Excellence Academy",
  description: "Transform your academic journey with proven teaching methodology",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <title>Excellence Academy</title>
        <meta name="description" content="Transform your academic journey with proven teaching methodology" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}

