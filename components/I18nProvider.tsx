"use client"

import { useEffect } from "react"
import { I18nextProvider } from "react-i18next"
import i18n from "@/lib/i18n/config"

const SUPPORTED_LANGS = ["en", "es"]
const STORAGE_KEY = "i18n_lang"

/**
 * Wraps the app with react-i18next context.
 *
 * Language detection runs only after hydration to avoid SSR mismatches:
 *   1. Priority 1 — localStorage (user's explicit choice)
 *   2. Priority 2 — navigator.language (browser preference)
 *   3. Fallback — "en"
 *
 * i18next-browser-languagedetector is loaded via dynamic import so that
 * it never executes during server-side rendering.
 */
export function I18nProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    ;(async () => {
      const { default: LanguageDetector } = await import(
        "i18next-browser-languagedetector"
      )

      const detector = new LanguageDetector(null, {
        order: ["localStorage", "navigator"],
        caches: ["localStorage"],
        lookupLocalStorage: STORAGE_KEY,
      })

      const detected = detector.detect()
      const raw = Array.isArray(detected) ? detected[0] : detected
      const code = raw?.split("-")[0] ?? "en"
      const lang = SUPPORTED_LANGS.includes(code) ? code : "en"

      if (i18n.language !== lang) {
        await i18n.changeLanguage(lang)
      }

      // Keep <html lang> in sync for accessibility / SEO
      document.documentElement.lang = lang
    })()
  }, [])

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
}
