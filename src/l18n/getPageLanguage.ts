import { notFound } from "next/navigation"
import { getLanguageFromPath } from "./languages"
import localization from "./localization"

export type LanguageParams = { params: Promise<{ lang: string }> }

/** The language in the address of a page, with its strings */
export const getPageLanguage = async ({ params }: LanguageParams) => {
  const language = getLanguageFromPath((await params).lang)
  if (language === undefined) {
    notFound()
  }
  return { language, strings: localization[language] }
}
