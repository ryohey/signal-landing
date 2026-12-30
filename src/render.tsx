import { renderToStaticMarkup, renderToString } from "react-dom/server"
import { LanguageProvider } from "./l18n/LanguageProvider"
import {
  LANGUAGES,
  PAGE_PATHS,
  getPath,
  type PagePath,
  type Language,
} from "./l18n/languages"
import { getPageLanguage } from "./l18n/getPageLanguage"
import { pages, type ChangelogPath } from "./changelog"
import { loadFeaturedSongs } from "./songs/loadFeaturedSongs"
import { Head } from "./app/[lang]/layout"
import Home, {
  prepareHome,
  type HomeData,
  generateMetadata as homeMetadata,
} from "./app/[lang]/page"
import Changelog, {
  generateMetadata as changelogMetadata,
} from "./app/[lang]/changelog/[...path]/page"
import * as ai from "./app/[lang]/ai/page"
import * as support from "./app/[lang]/support/page"
import * as privacy from "./app/[lang]/privacy/page"
import * as terms from "./app/[lang]/terms/page"
export { sitemap } from "./app/sitemap-landing.xml/route"

const otherPages = {
  "/ai": ai,
  "/support": support,
  "/privacy": privacy,
  "/terms": terms,
}
function isChangelog(page: PagePath): page is ChangelogPath {
  return page.startsWith("/changelog/")
}
type Route = { language: Language; page: PagePath }
export const routes = new Map<string, Route>()
for (const page of new Set([...PAGE_PATHS, ...pages.keys()])) {
  for (const language of LANGUAGES) {
    routes.set(getPath(language, page), { language, page })
  }
}

// Fetch and prepare the songs once, shared by all languages.
let songs: Promise<HomeData> | undefined
async function content({ language, page }: Route) {
  const props = getPageLanguage(language)
  if (page === "/") {
    songs ??= loadFeaturedSongs().then(prepareHome)
    const data = await songs
    // Titles and author names are user input. Escape the HTML script terminator.
    const payload = JSON.stringify({ ...data, ...props }).replaceAll(
      "<",
      "\\u003c",
    )
    return {
      meta: homeMetadata(props),
      body: (
        <>
          <Home {...data} />
          <script
            type="application/json"
            id="players"
            dangerouslySetInnerHTML={{ __html: payload }}
          />
        </>
      ),
    }
  }
  if (isChangelog(page)) {
    const entry = { ...props, page, ...pages.get(page)! }
    return { meta: changelogMetadata(entry), body: <Changelog {...entry} /> }
  }
  const { default: Page, generateMetadata } = otherPages[page]
  return { meta: generateMetadata(props), body: <Page {...props} /> }
}

export async function render(template: string, route: Route) {
  const { meta, body } = await content(route)
  const props = getPageLanguage(route.language)
  const markup = renderToString(
    <LanguageProvider {...props}>{body}</LanguageProvider>,
  )
  return template
    .replace('lang="en"', 'lang="' + route.language + '"')
    .replace("<!--page-head-->", () => renderToStaticMarkup(<Head {...meta} />))
    .replace("<!--page-body-->", () => markup)
}
