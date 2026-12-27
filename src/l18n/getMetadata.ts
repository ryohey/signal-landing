import { Metadata } from "next"
import twitterCard from "../app/[lang]/images/twitter-card.png"
import {
  DEFAULT_LANGUAGE,
  getPageLanguages,
  getUrl,
  Language,
  PagePath,
  SITE_URL,
} from "./languages"

/**
 * What search engines and shared links show for a page. A page that is not
 * written in the language yet points to the English one instead.
 */
export const getMetadata = (
  language: Language,
  page: PagePath,
  { title, description }: { title: string; description?: string },
): Metadata => {
  const languages = getPageLanguages(page)
  const isTranslated = languages.includes(language)
  const url = getUrl(isTranslated ? language : DEFAULT_LANGUAGE, page)

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: url,
      // Every version names all versions, or Google ignores them
      languages: isTranslated
        ? {
            ...Object.fromEntries(
              languages.map((other) => [other, getUrl(other, page)]),
            ),
            "x-default": getUrl(DEFAULT_LANGUAGE, page),
          }
        : undefined,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "signal",
      images: [
        {
          url: twitterCard.src,
          width: 1200,
          height: 630,
          alt: "signal",
        },
      ],
    },
    twitter: {
      card: "summary",
    },
  }
}
