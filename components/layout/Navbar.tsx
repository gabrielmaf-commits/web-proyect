"use client"

import Link from "next/link"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher"

const NAV_KEYS = [
  { key: "home", href: "/" },
  { key: "services", href: "/#services" },
  { key: "contact", href: "/#contact" },
] as const

export function Navbar() {
  const { t } = useTranslation()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-0.5 tracking-tight">
          <span className="text-xl font-bold text-cyan-400">Dental</span>
          <span className="text-xl font-bold text-white">Force</span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_KEYS.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-400 transition-colors hover:bg-slate-800/50 hover:text-white"
            >
              {t(`nav.${key}`)}
            </Link>
          ))}
        </nav>

        {/* Right side: language switcher + auth */}
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Button
            variant="ghost"
            size="sm"
            className="hidden text-slate-400 hover:text-white sm:inline-flex"
          >
            {t("nav.signin")}
          </Button>
          <Button
            size="sm"
            className="bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.4)] hover:shadow-[0_0_20px_rgba(34,211,238,0.6)]"
          >
            {t("nav.book")}
          </Button>
        </div>
      </div>
    </header>
  )
}
