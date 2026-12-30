import { notFound } from "next/navigation"
import { pages, type ChangelogPath } from "../../../../changelog"
import { Footer } from "../../../../components/Footer/Footer"
import { PageHeader } from "../../../../components/PageHeader/PageHeader"
import { getMetadata } from "../../../../l18n/getMetadata"
import { getPageLanguage } from "../../../../l18n/getPageLanguage"
import { getPath } from "../../../../l18n/languages"

const sources = {
  mac: ["Mac App Store", "https://apps.apple.com/app/id6499489458"],
  windows: ["Microsoft Store", "https://apps.microsoft.com/detail/9ntlrjsl8szc"],
}

type Props = { params: Promise<{ lang: string; path: string[] }> }
export const dynamicParams = false
export const generateStaticParams = () =>
  Array.from(pages.keys(), page => ({ path: page.split("/").slice(2) }))

async function pageData(props: Props) {
  const { path } = await props.params
  const page = ("/changelog/" + path.join("/")) as ChangelogPath
  const data = pages.get(page)
  if (!data) notFound()
  const { language, strings } = await getPageLanguage(props)
  return { page, language, strings, ...data }
}

export async function generateMetadata(props: Props) {
  const { page, language, strings, channel, groups, detail } = await pageData(props)
  const first = groups[0]?.items[0]?.text
  const title = detail && detail !== groups[0].id
    ? first?.[language] ?? first?.en
    : detail ? groups[0]?.title ?? detail : undefined
  return getMetadata(language, page, {
    title: [title, strings.changelog, strings[channel]].filter(Boolean).join(" · ") + " | signal",
  })
}

export default async function Page(props: Props) {
  const { page, language, strings, channel, groups, detail } = await pageData(props)
  const format = new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" })
  const macDate = new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "Asia/Tokyo" })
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
          {!groups.length && <p className="py-10 text-text-secondary">{strings.emptyNotes}</p>}
          {groups.map(({ id, items, title, date, source }) => (
            <section key={id} id={id} className="py-9 border-b border-line last:border-0 scroll-mt-6">
              <h2 className="text-2xl font-semibold">
                <a className="hover:underline" href={getPath(language, `/changelog/${channel}/${id}`)}>
                  {channel === "web" ? <time dateTime={id}>{format.format(new Date(id))}</time> : title ?? id}
                </a>
              </h2>
              {date && source && (
                <p className="text-sm text-text-secondary">
                  <a className="hover:underline" href={sources[source][1]}>{sources[source][0]} ↗</a>
                  {" · "}
                  <time dateTime={date}>
                    {source === "mac" ? macDate.format(new Date(date)) + " (JST)" : format.format(new Date(date))}
                  </time>
                </p>
              )}
              <ul className="mt-5 ml-5 list-disc space-y-3 leading-relaxed marker:text-primary">
                {items.map((item, i) => {
                  const line = item.text[language] ?? item.text.en
                  return (
                    <li className="pl-1" key={i}>
                      {detail === item.id ? line : (
                        <a className="hover:underline" href={getPath(language, `/changelog/${channel}/${item.id}`)}>{line}</a>
                      )}
                    </li>
                  )
                })}
              </ul>
              {channel === "desktop" && !source && (
                <a className="inline-block mt-4 text-sm text-text-secondary hover:underline"
                  href={`https://github.com/ryohey/signal/releases/tag/${id}`}>
                  GitHub Releases ↗
                </a>
              )}
            </section>
          ))}
        </div>
      </main>
      <Footer page={page} />
    </>
  )
}
