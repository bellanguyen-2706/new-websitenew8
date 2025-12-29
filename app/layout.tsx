import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "CQ",
  description: "CQ website",
  icons: {
    icon: "/cq-logo.svg",
    shortcut: "/cq-logo.svg",
    apple: "/cq-logo.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} min-h-screen bg-background text-foreground font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
