import { Footer } from "../../../components/Footer/Footer"
import { LegalText } from "../../../components/LegalText/LegalText"
import Localized from "../../../components/Localized"
import { PageHeader } from "../../../components/PageHeader/PageHeader"
import { getMetadata } from "../../../l18n/getMetadata"
import type { PageLanguage } from "../../../l18n/getPageLanguage"

export function generateMetadata({ language, strings }: PageLanguage) {
  return getMetadata(language, "/terms", {
    title: `${strings["terms-title"]} | signal`,
  })
}

export default function Page({ language }: PageLanguage) {
  return (
    <>
      <PageHeader page="/terms" title={<Localized name="terms-title" />} />

      <LegalText
        page="/terms"
        language={language}
        updatedLabel={<Localized name="legal-updated" />}
      />

      <Footer page="/terms" />
    </>
  )
}
