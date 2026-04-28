import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </>
  )
}
