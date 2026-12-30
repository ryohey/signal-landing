import assert from "node:assert/strict"
import { test } from "node:test"
import { desktopRelease, snapshot } from "./changelog.mjs"

const release = {
  tag_name: "v1.2.0",
  body: [
    "## English", "", "- One.", "- Two.", "",
    "## 日本語", "", "- その一。", "- その二。", "",
    "<!-- signal-entries: 20261230-one 20261230-two -->",
  ].join("\r\n"),
}

test("keeps the same IDs across languages and skips unpublished releases", () => {
  assert.deepEqual(desktopRelease(release), {
    id: "v1.2.0",
    items: [
      { id: "20261230-one", text: { en: "One.", ja: "その一。" } },
      { id: "20261230-two", text: { en: "Two.", ja: "その二。" } },
    ],
  })
  assert.equal(desktopRelease({ ...release, draft: true }), null)
  assert.equal(desktopRelease({ ...release, prerelease: true }), null)
  assert.throws(() => desktopRelease({ ...release, body: release.body.replace("- Two.", "") }))
})

test("reads the Web feed once and follows every page of GitHub releases", async () => {
  const urls = []
  const week = { week: "2026-12-28", items: [{ id: "20261230-web", text: { en: "Web." } }] }
  const data = await snapshot(async url => {
    urls.push(url)
    if (url.endsWith(".json")) return Response.json({ weeks: [week] })
    return Response.json(url.endsWith("page=1") ? Array(100).fill({ draft: true }) : [release])
  })
  assert.equal(urls.length, 3)
  assert.deepEqual(data.web, [{ id: week.week, items: week.items }])
  assert.deepEqual(data.desktop, [desktopRelease(release)])
})

test("allows the first deploy before the feed exists and fails closed on outages", async () => {
  const empty = await snapshot(async url => url.endsWith(".json")
    ? new Response(null, { status: 404 })
    : Response.json([]))
  assert.deepEqual(empty, { web: [], desktop: [] })
  await assert.rejects(snapshot(async () => new Response(null, { status: 503 })), /503/)
})
