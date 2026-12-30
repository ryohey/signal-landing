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
export function showLanguageSuggestion(container: HTMLElement) {
  const page = container.dataset.page as PagePath
  const preferred = navigator.languages
    .map(matchLanguage)
    .find((language) => language !== undefined)
  if (
    !preferred ||
    preferred === document.documentElement.lang ||
    !getPageLanguages(page).includes(preferred)
  )
    return
  const link = document.createElement("a")
  link.href = getPath(preferred, page)
  link.lang = preferred
  link.hreflang = preferred
  link.className =
    "absolute top-17 left-0 px-4 py-1 rounded-full bg-white/15 hover:bg-white/25"
  link.textContent = LABELS[preferred]
  container.append(link)
}
