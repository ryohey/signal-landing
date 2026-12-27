"use client"

import { FC, useEffect, useState } from "react"
import { useLanguage } from "../../l18n/LanguageProvider"
import {
  getPageLanguages,
  getPath,
  Language,
  matchLanguage,
  PagePath,
} from "../../l18n/languages"

// Each in the language that it leads to
const LABELS: Record<Language, string> = {
  en: "Read this page in English",
  fr: "Lire cette page en français",
  ja: "このページを日本語で読む",
  "zh-Hans": "用简体中文阅读此页",
  "zh-Hant": "以繁體中文閱讀此頁",
}

/**
 * Offers the page in the language of the browser. Nobody is sent there without
 * asking, because search engines and visitors must be able to open every
 * version. It takes no room, so nothing moves when it appears.
 */
export const LanguageSuggestion: FC<{ page: PagePath }> = ({ page }) => {
  const { language: current } = useLanguage()
  const [suggestion, setSuggestion] = useState<Language>()

  useEffect(() => {
    const preferred = navigator.languages
      .map(matchLanguage)
      .find((language) => language !== undefined)
    if (
      preferred !== undefined &&
      preferred !== current &&
      getPageLanguages(page).includes(preferred)
    ) {
      setSuggestion(preferred)
    }
  }, [current, page])

  if (suggestion === undefined) {
    return null
  }
  return (
    <a
      href={getPath(suggestion, page)}
      lang={suggestion}
      hrefLang={suggestion}
      className="absolute top-full left-0 px-4 py-1 rounded-full bg-white/15 hover:bg-white/25"
    >
      {LABELS[suggestion]}
    </a>
  )
}
