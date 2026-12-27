import { FC, ReactNode } from "react"
import { Language } from "../../l18n/languages"
import { getLegalText } from "../../l18n/legal"
import { TextSections } from "../TextSections/TextSections"

/** The sections of the privacy policy or the terms, and their date */
export const LegalText: FC<{
  page: Parameters<typeof getLegalText>[0]
  language: Language
  updatedLabel: ReactNode
}> = ({ page, language, updatedLabel }) => {
  const text = getLegalText(page, language)

  return (
    <main className="page-width py-8 md:py-14" lang={text.language}>
      <TextSections sections={text.sections} />

      <p className="pt-10 border-t border-line text-sm text-text-secondary">
        {updatedLabel}
        {new Date(text.updatedAt).toLocaleDateString(text.language, {
          timeZone: "UTC",
        })}
      </p>
    </main>
  )
}
