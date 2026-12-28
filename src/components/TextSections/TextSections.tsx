import { FC } from "react"

export interface TextSection {
  title: string
  paragraphs?: string[]
  /** Numbered, to follow in this order */
  steps?: string[]
  /** A button below the steps */
  link?: { url: string; text: string }
  /** What people can write to an AI */
  prompts?: string[]
}

/** The text of a page, with the titles beside it when there is room */
export const TextSections: FC<{ sections: TextSection[] }> = ({ sections }) =>
  sections.map(({ title, paragraphs = [], steps = [], link, prompts = [] }) => (
    <section
      key={title}
      className="grid md:grid-cols-[22rem_1fr] gap-x-16 gap-y-3 py-10 border-t border-line first:border-t-0"
    >
      <h2 className="text-xl font-semibold leading-snug">{title}</h2>
      <div className="max-w-[42em] space-y-4 text-lg text-text-secondary">
        {steps.length > 0 && (
          <ol className="list-decimal pl-6 space-y-2">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}
        {link && (
          <a
            href={link.url}
            className="inline-block my-2 px-6 py-3 rounded-full font-semibold text-text bg-surface-raised hover:bg-primary"
          >
            {link.text}
          </a>
        )}
        {prompts.length > 0 && (
          <ul className="space-y-3">
            {prompts.map((prompt) => (
              <li
                key={prompt}
                className="w-fit px-5 py-3 rounded-2xl bg-surface-raised text-text"
              >
                {prompt}
              </li>
            ))}
          </ul>
        )}
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  ))
