import { getPageLanguages, getUrl, PAGE_PATHS } from "../../l18n/languages"

export const dynamic = "force-static"

/**
 * The pages of this app. signalmidi.app/sitemap.xml belongs to the community
 * pages, so this one has a name of its own. The pages themselves say which of
 * them are the same in another language.
 */
export const GET = () => {
  const urls = PAGE_PATHS.flatMap((page) =>
    getPageLanguages(page).map((language) => getUrl(language, page)),
  )
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`
  return new Response(xml, { headers: { "Content-Type": "application/xml" } })
}
