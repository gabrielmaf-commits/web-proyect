import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { MainLayout } from "@/components/layout/MainLayout"
import { I18nProvider } from "@/components/I18nProvider"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "DentalForce — Galactic Dental Solutions",
  description: "Expert dental care in a galaxy not so far away.",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <I18nProvider>
          <MainLayout>{children}</MainLayout>
        </I18nProvider>
      </body>
    </html>
  )
}
