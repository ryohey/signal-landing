import type localization from "./localization"

export type Language = keyof typeof localization

/** Where the site is, whatever address the app runs at */
export const SITE_URL = "https://signalmidi.app"

export const DEFAULT_LANGUAGE = "en" satisfies Language

/**
 * The first part of the address of each language. English has none in public:
 * next.config.mjs shows /en at /, so that the old addresses stay as they are.
 */
export const LANGUAGE_PATHS: Record<Language, string> = {
  en: "en",
  fr: "fr",
  ja: "ja",
  "zh-Hans": "zh-hans",
  "zh-Hant": "zh-hant",
}

export const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  fr: "Français",
  ja: "日本語",
  "zh-Hans": "简体中文",
  "zh-Hant": "繁體中文",
}

export const LANGUAGES = Object.keys(LANGUAGE_PATHS) as Language[]

/**
 * The languages that a page is written in. The other languages show the page in
 * English.
 */
const PAGE_LANGUAGES = {
  "/": LANGUAGES,
  "/support": LANGUAGES,
  "/changelog/web": LANGUAGES,
  "/changelog/desktop": LANGUAGES,
  "/privacy": ["en", "fr", "ja"],
  "/terms": ["en", "ja"],
  "/ai": ["en", "ja"],
} satisfies Record<string, Language[]>

type StaticPage = keyof typeof PAGE_LANGUAGES
export type PagePath = StaticPage | `/changelog/${"web" | "desktop"}/${string}`

export const PAGE_PATHS = Object.keys(PAGE_LANGUAGES) as StaticPage[]

export const getPageLanguages = (page: PagePath): Language[] =>
  PAGE_LANGUAGES[page as StaticPage] ?? LANGUAGES

export const getLanguageFromPath = (path: string): Language | undefined =>
  LANGUAGES.find((language) => LANGUAGE_PATHS[language] === path)

/** The public address of a page, from the root of the site */
export const getPath = (language: Language, page: PagePath): string => {
  if (language === DEFAULT_LANGUAGE) {
    return page
  }
  return `/${LANGUAGE_PATHS[language]}${page === "/" ? "" : page}`
}

export const getUrl = (language: Language, page: PagePath): string =>
  new URL(getPath(language, page), SITE_URL).href

/** The language of the site for a language of a browser, such as zh-TW */
export const matchLanguage = (tag: string): Language | undefined => {
  // Not Intl.Locale, which throws for the odd names that some browsers have
  const [language, ...subtags] = tag.toLowerCase().split("-")
  if (language === "zh") {
    const isTraditional =
      !subtags.includes("hans") &&
      ["hant", "tw", "hk", "mo"].some((subtag) => subtags.includes(subtag))
    return isTraditional ? "zh-Hant" : "zh-Hans"
  }
  return LANGUAGES.find((supported) => supported === language)
}
