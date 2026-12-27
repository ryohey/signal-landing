import { Footer } from "../../../components/Footer/Footer"
import { LegalText } from "../../../components/LegalText/LegalText"
import Localized from "../../../components/Localized"
import { PageHeader } from "../../../components/PageHeader/PageHeader"
import { getMetadata } from "../../../l18n/getMetadata"
import { getPageLanguage, LanguageParams } from "../../../l18n/getPageLanguage"

export async function generateMetadata(props: LanguageParams) {
  const { language, strings } = await getPageLanguage(props)
  return getMetadata(language, "/terms", {
    title: `${strings["terms-title"]} | signal`,
  })
}

export default async function Page(props: LanguageParams) {
  const { language } = await getPageLanguage(props)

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
