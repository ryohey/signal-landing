import { Footer } from "../../../components/Footer/Footer"
import { LegalText } from "../../../components/LegalText/LegalText"
import Localized from "../../../components/Localized"
import { PageHeader } from "../../../components/PageHeader/PageHeader"
import { getMetadata } from "../../../l18n/getMetadata"
import { getPageLanguage, LanguageParams } from "../../../l18n/getPageLanguage"

export async function generateMetadata(props: LanguageParams) {
  const { language, strings } = await getPageLanguage(props)
  return getMetadata(language, "/privacy", {
    title: `${strings["privacy-policy-title"]} | signal`,
  })
}

export default async function Page(props: LanguageParams) {
  const { language } = await getPageLanguage(props)

  return (
    <>
      <PageHeader page="/privacy" title={<Localized name="privacy-policy-title" />}>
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
