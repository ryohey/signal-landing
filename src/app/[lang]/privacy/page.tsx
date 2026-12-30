import { Footer } from "../../../components/Footer/Footer"
import { LegalText } from "../../../components/LegalText/LegalText"
import Localized from "../../../components/Localized"
import { PageHeader } from "../../../components/PageHeader/PageHeader"
import { getMetadata } from "../../../l18n/getMetadata"
import type { PageLanguage } from "../../../l18n/getPageLanguage"

export function generateMetadata({ language, strings }: PageLanguage) {
  return getMetadata(language, "/privacy", {
    title: `${strings["privacy-policy-title"]} | signal`,
  })
}

export default function Page({ language }: PageLanguage) {
  return (
    <>
      <PageHeader
        page="/privacy"
        title={<Localized name="privacy-policy-title" />}
      >
        <p className="mt-6 max-w-[42em] text-lg">
          <Localized name="privacy-policy-description" />
        </p>
      </PageHeader>

      <LegalText
        page="/privacy"
        language={language}
        updatedLabel={<Localized name="legal-updated" />}
      />

      <Footer page="/privacy" />
    </>
  )
}
