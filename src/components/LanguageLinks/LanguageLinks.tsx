"use client"

import { FC } from "react"
import { useLanguage } from "../../l18n/LanguageProvider"
import {
  getPageLanguages,
  getPath,
  LANGUAGE_NAMES,
  PagePath,
} from "../../l18n/languages"

/** The page in the other languages, for visitors and for search engines */
export const LanguageLinks: FC<{ page: PagePath }> = ({ page }) => {
  const { language: current } = useLanguage()
  return (
    <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm">
      {getPageLanguages(page).map((language) => (
        <li key={language}>
          <a
            href={getPath(language, page)}
            lang={language}
            hrefLang={language}
            aria-current={language === current ? "true" : undefined}
            className="inline-block py-1 text-text-secondary hover:text-white aria-[current]:text-white aria-[current]:font-semibold"
          >
            {LANGUAGE_NAMES[language]}
          </a>
        </li>
      ))}
    </ul>
  )
}
