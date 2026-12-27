import { FC, ReactNode } from "react"
import { Language } from "../../l18n/languages"
import { getLegalText } from "../../l18n/legal"

/** The sections of the privacy policy or the terms, and their date */
export const LegalText: FC<{
  page: Parameters<typeof getLegalText>[0]
  language: Language
  updatedLabel: ReactNode
}> = ({ page, language, updatedLabel }) => {
  const text = getLegalText(page, language)

  return (
    <main className="page-width py-8 md:py-14" lang={text.language}>
      {text.sections.map(({ title, paragraphs }) => (
        <section
          key={title}
          className="grid md:grid-cols-[22rem_1fr] gap-x-16 gap-y-3 py-10 border-t border-line first:border-t-0"
        >
          <h2 className="text-xl font-semibold leading-snug">{title}</h2>
          <div className="max-w-[42em] space-y-4 text-lg text-text-secondary">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}

      <p className="pt-10 border-t border-line text-sm text-text-secondary">
        {updatedLabel}
        {new Date(text.updatedAt).toLocaleDateString(text.language, {
          timeZone: "UTC",
        })}
      </p>
    </main>
  )
}
