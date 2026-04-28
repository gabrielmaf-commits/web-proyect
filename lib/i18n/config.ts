import i18next from "i18next"
import { initReactI18next } from "react-i18next"
import { en } from "./en"
import { es } from "./es"

// SSR-safe initialisation: no browser APIs, no LanguageDetector.
// Language detection is applied client-side inside I18nProvider after mount.
if (!i18next.isInitialized) {
  i18next.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      es: { translation: es },
    },
    lng: "en",           // safe default for server render
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  })
}

export default i18next
