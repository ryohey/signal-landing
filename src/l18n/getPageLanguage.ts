import type { Language } from "./languages"
import localization from "./localization"

export function getPageLanguage(language: Language) {
  return { language, strings: localization[language] }
}

export type PageLanguage = ReturnType<typeof getPageLanguage>
