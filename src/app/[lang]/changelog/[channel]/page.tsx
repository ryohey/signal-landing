import { notFound } from "next/navigation"
import { Footer } from "../../../../components/Footer/Footer"
import { PageHeader } from "../../../../components/PageHeader/PageHeader"
import { getMetadata } from "../../../../l18n/getMetadata"
import { getPageLanguage } from "../../../../l18n/getPageLanguage"
import { getPath } from "../../../../l18n/languages"
import { ReleaseList } from "./ReleaseList"

type Props = { params: Promise<{ lang: string; channel: string }> }
export const dynamicParams = false
export const generateStaticParams = () => [{ channel: "web" }, { channel: "desktop" }]

async function pageData(props: Props) {
  const { channel } = await props.params
  if (channel !== "web" && channel !== "desktop") notFound()
  const { language, strings } = await getPageLanguage(props)
  const page = `/changelog/${channel}` as const
  return { page, language, strings, channel } as const
}

export async function generateMetadata(props: Props) {
  const { page, language, strings, channel } = await pageData(props)
  return getMetadata(language, page, {
    title: `${strings.changelog} · ${strings[channel]} | signal`,
  })
}

export default async function Page(props: Props) {
  const { page, language, strings, channel } = await pageData(props)
  return (
    <>
      <PageHeader page={page} title={strings.changelog} />
      <main className="page-width min-h-[50vh] py-8 md:py-14">
        <div className="max-w-3xl mx-auto">
          <nav className="flex gap-7 border-b border-line" aria-label={strings.changelog}>
            {(["web", "desktop"] as const).map(key => (
              <a key={key} href={getPath(language, `/changelog/${key}`)}
                aria-current={key === channel ? "page" : undefined}
                className="border-b-2 border-transparent pb-3 font-semibold text-text-secondary hover:text-white aria-[current=page]:border-primary aria-[current=page]:text-white">
                {strings[key]}
              </a>
            ))}
          </nav>
          <ReleaseList channel={channel} />
        </div>
      </main>
      <Footer page={page} />
    </>
  )
}
