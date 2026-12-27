"use client"

import { createContext, FC, PropsWithChildren, useContext } from "react"
import type { Language } from "./languages"
import type localization from "./localization"

export type LocalizationKey = keyof (typeof localization)["en"]
type Strings = Record<LocalizationKey, string>

const LanguageContext = createContext<{
  language: Language
  strings: Strings
} | null>(null)

/**
 * Gives the language of the page to the components in it. The strings come
 * from the server, so that only one language is sent to the browser.
 */
export const LanguageProvider: FC<
  PropsWithChildren<{ language: Language; strings: Strings }>
> = ({ language, strings, children }) => (
  <LanguageContext value={{ language, strings }}>{children}</LanguageContext>
)

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === null) {
    throw new Error("There is no LanguageProvider")
  }
  return context
}
