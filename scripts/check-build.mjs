// Check the files that will be served by the static host, without executing JS.
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { getPath, LANGUAGES, SITE_URL } from "../src/l18n/languages.ts"

const snapshot = JSON.parse(readFileSync("changelog.generated.json", "utf8"))
const sitemap = readFileSync("out/sitemap-landing.xml", "utf8")
const urls = new Set(
  Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1]),
)
const assets = new Set()

for (const language of LANGUAGES) {
  for (const [channel, groups] of Object.entries(snapshot)) {
    const ids = groups.flatMap((group) => [
      group.id,
      ...group.items.map((item) => item.id),
    ])
    for (const id of ["", ...ids]) {
      const path = getPath(
        language,
        "/changelog/" + channel + (id ? "/" + id : ""),
      )
      assert(urls.has(SITE_URL + path), "Missing from sitemap: " + path)
    }
  }
}

for (const url of urls) {
  const { pathname } = new URL(url)
  const file = pathname === "/" ? "out/index.html" : "out" + pathname + ".html"
  const html = readFileSync(file, "utf8")
  assert(html.includes('<link rel="canonical" href="' + url + '"'), file)
  assert.match(html, /<h1[ >]/, file)
  assert.match(html, /rel="stylesheet"[^>]*href="\/landing-assets\//, file)
  assert.match(html, /<script type="module"[^>]*src="\/landing-assets\//, file)
  for (const [, asset] of html.matchAll(
    /(?:src|href|content)="(?:https:\/\/signalmidi\.app)?(\/landing-assets\/[^"]+)"/g,
  )) {
    assets.add(asset)
  }
  if (pathname.includes("/changelog/")) {
    assert.match(html, /<main[ >]/, file)
    assert.doesNotMatch(html, /id="players"|app-changelog\.json/, file)
  }
}
for (const asset of assets) assert(existsSync("out" + asset), asset)
console.log(
  "Checked",
  urls.size,
  "sitemap URLs and",
  assets.size,
  "linked assets",
)
