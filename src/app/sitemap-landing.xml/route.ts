import { pages } from "../../changelog"
import { getPageLanguages, getUrl, PAGE_PATHS } from "../../l18n/languages"

export const dynamic = "force-static"

/**
 * The pages of this app. The name says so because other apps share the domain.
 * The pages themselves say which of them are the same in another language.
 */
export const GET = () => {
  const paths = new Set([...PAGE_PATHS, ...pages.keys()])
  const urls = Array.from(paths).flatMap((page) =>
    getPageLanguages(page).map((language) => getUrl(language, page)),
  )
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`
  return new Response(xml, { headers: { "Content-Type": "application/xml" } })
}
