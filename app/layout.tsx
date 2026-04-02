import type React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"

const plain = localFont({
  src: [
    { path: "../public/fonts/Plain-Light.otf", weight: "300", style: "normal" },
    { path: "../public/fonts/Plain-Regular.otf", weight: "400", style: "normal" },
    { path: "../public/fonts/Plain-Medium.otf", weight: "500", style: "normal" },
    { path: "../public/fonts/Plain-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-plain",
})

const impact = localFont({
  src: "../public/fonts/Impact.ttf",
  variable: "--font-impact",
})

export const metadata: Metadata = {
  title: "Money transfers in seconds from WhatsApp - Glaxier Money",
  description: "Send money to East Africa in seconds with just a WhatsApp message.",
  generator: "v0.app",
}

import { AuthProvider } from "@/components/auth-provider"
import { Toaster } from "@/components/ui/sonner"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${plain.variable} ${impact.variable} font-sans antialiased`}>
        <AuthProvider>{children}</AuthProvider>
        <Toaster />
      </body>
    </html>
  )
}
