"use client"

import { useTranslation } from "react-i18next"
import { cn } from "@/lib/utils"

const LANGS = [
  { code: "en", flag: "🇬🇧", label: "EN" },
  { code: "es", flag: "🇲🇽", label: "ES" },
] as const

export function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const current = i18n.language?.split("-")[0] ?? "en"

  const handleChange = (code: string) => {
    i18n.changeLanguage(code)
    localStorage.setItem("i18n_lang", code)
    document.documentElement.lang = code
  }

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="flex items-center rounded-lg border border-slate-700/60 bg-slate-900/60 p-0.5 gap-0.5"
    >
      {LANGS.map(({ code, flag, label }) => {
        const active = current === code
        return (
          <button
            key={code}
            onClick={() => handleChange(code)}
            aria-pressed={active}
            className={cn(
              "flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold tracking-wider transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60",
              active
                ? "bg-cyan-500 text-slate-950 shadow-[0_0_10px_rgba(34,211,238,0.45)]"
                : "text-slate-400 hover:text-white"
            )}
          >
            <span aria-hidden>{flag}</span>
            <span>{label}</span>
          </button>
        )
      })}
    </div>
  )
}
