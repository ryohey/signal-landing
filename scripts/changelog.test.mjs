import assert from "node:assert/strict"
import { test } from "node:test"
import { desktopRelease, groupWebEntries, snapshot, withDesktopHistory } from "./changelog.mjs"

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
  const entries = [{ id: "web", date: "2026-12-30", text: { en: "Web." } }]
  const data = await snapshot(async url => {
    urls.push(url)
    if (url === "https://signalmidi.app/app-changelog.json") return Response.json({ entries })
    return Response.json(url.endsWith("page=1") ? Array(100).fill({ draft: true }) : [release])
  })
  assert.equal(urls.length, 3)
  assert.deepEqual(data.web, [{ id: "2026-12-28", items: entries }])
  assert.deepEqual(data.desktop, [desktopRelease(release), ...withDesktopHistory([])])
})

test("allows the first deploy before the feed exists and fails closed on outages", async () => {
  const empty = await snapshot(async url => url.endsWith(".json")
    ? new Response(null, { status: 404 })
    : Response.json([]))
  assert.deepEqual(empty, { web: [], desktop: withDesktopHistory([]) })
  await assert.rejects(snapshot(async () => new Response(null, { status: 503 })), /503/)
})

test("groups by explicit date across year boundaries without reading the IDs", () => {
  const sunday = { id: "20270104-not-the-date", date: "2027-01-03" }
  const monday = { id: "opaque", date: "2027-01-04" }
  const december = { id: "another", date: "2026-12-28" }
  assert.deepEqual(groupWebEntries([sunday, monday, december]), [
    { id: "2027-01-04", items: [monday] },
    { id: "2026-12-28", items: [sunday, december] },
  ])
  assert.throws(() => groupWebEntries([{ date: "2026-02-29" }]))
  assert.throws(() => groupWebEntries([{ id: "20260101-missing-date" }]))
})

test("historical editions stay in publication order and retain five translations", () => {
  const history = withDesktopHistory([])
  assert.deepEqual(history.map(g => g.id), [
    "v0.5.0", "v0.4.0", "v0.3.0", "windows-20241003", "v0.2.0", "v0.1.0", "mac-1.0.0",
  ])
  const ids = new Set()
  for (const [i, group] of history.entries()) {
    assert.equal(new Date(group.date).toISOString().slice(0, 10), group.date)
    if (i) assert.ok(history[i - 1].date > group.date)
    assert.ok(["mac", "windows", "tag"].includes(group.source))
    assert.ok(group.items.length)
    for (const item of group.items) {
      assert.ok(!ids.has(item.id))
      ids.add(item.id)
      for (const lang of ["en", "ja", "fr", "zh-Hans", "zh-Hant"]) {
        assert.ok(item.text[lang]?.trim(), item.id + " " + lang)
      }
    }
  }
})

test("a published GitHub Release wins over a historical snapshot of the same tag", () => {
  const live = desktopRelease({ ...release, tag_name: "v0.5.0" })
  const newer = desktopRelease({ ...release, tag_name: "v1.0.0" })
  const list = withDesktopHistory([newer, live])
  assert.deepEqual(list.slice(0, 2), [newer, live])
  assert.equal(list.filter(g => g.id === live.id).length, 1)
  assert.equal(list.at(-1).id, "mac-1.0.0")
})
