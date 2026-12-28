import { Footer } from "../../../components/Footer/Footer"
import { PageHeader } from "../../../components/PageHeader/PageHeader"
import { TextSections } from "../../../components/TextSections/TextSections"
import { getAiGuide } from "../../../l18n/aiGuide"
import { getMetadata } from "../../../l18n/getMetadata"
import { getPageLanguage, LanguageParams } from "../../../l18n/getPageLanguage"

export async function generateMetadata(props: LanguageParams) {
  const { language } = await getPageLanguage(props)
  const { title, description } = getAiGuide(language)
  return getMetadata(language, "/ai", {
    title: `${title.replaceAll("\u200b", "")} | signal`,
    description,
  })
}

export default async function Page(props: LanguageParams) {
  const { language } = await getPageLanguage(props)
  const guide = getAiGuide(language)

  return (
    <>
      <PageHeader page="/ai" title={guide.title}>
        <p className="mt-6 text-lg max-w-[38em]" lang={guide.language}>
          {guide.description}
        </p>
      </PageHeader>

      <main className="page-width py-8 md:py-14" lang={guide.language}>
        <TextSections sections={guide.sections} />
      </main>

      <Footer page="/ai" />
    </>
  )
}
