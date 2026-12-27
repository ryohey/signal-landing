import { Footer } from "../../../components/Footer/Footer"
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

const Section = ({
  title,
  children,
}: {
  title: React.ReactNode
  children: React.ReactNode
}) => (
  <section className="grid md:grid-cols-[22rem_1fr] gap-x-16 gap-y-3 py-10 border-t border-line first:border-t-0">
    <h2 className="text-xl font-semibold leading-snug">{title}</h2>
    <p className="max-w-[42em] text-lg text-text-secondary">{children}</p>
  </section>
)

export default async function Page(props: LanguageParams) {
  const { language } = await getPageLanguage(props)

  return (
    <>
      <PageHeader page="/privacy" title={<Localized name="privacy-policy-title" />}>
        <p className="mt-6 max-w-[42em] text-lg">
          <Localized name="privacy-policy-description" />
        </p>
      </PageHeader>

      <main className="page-width py-8 md:py-14">
        <Section title={<Localized name="privacy-data-title" />}>
          <Localized name="privacy-data-description" />
        </Section>

        <Section title={<Localized name="privacy-analytics-title" />}>
          <Localized name="privacy-analytics-description" />
        </Section>

        <p className="pt-10 border-t border-line text-sm text-text-secondary">
          <Localized name="privacy-updated" />
          {new Date("2024/05/03").toLocaleDateString(language)}
        </p>
      </main>

      <Footer page="/privacy" />
    </>
  )
}
