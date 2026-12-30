// Take one snapshot before Next starts its parallel static generation workers.
import { writeFileSync } from "node:fs"
import desktopHistory from "../changelog/desktop-history.json" with { type: "json" }

const headings = {
  en: "English",
  ja: "日本語",
  fr: "Français",
  "zh-Hans": "简体中文",
  "zh-Hant": "繁體中文",
}

export function desktopRelease({ tag_name: id, draft, prerelease, body }) {
  if (draft || prerelease || !body || !/^v\d+\.\d+\.\d+$/.test(id)) return null
  const sections = body.replaceAll("\r", "").split(/^## /m)
  const ids = body.match(/^<!-- signal-entries: (.+) -->$/m)?.[1].split(" ")
  const items = []
  for (const [language, heading] of Object.entries(headings)) {
    const section = sections.find(s => s.startsWith(heading + "\n"))
      ?? (language === "en" ? sections[0] : undefined)
    if (!section) continue
    const lines = section.split("\n").filter(line => line.startsWith("- "))
    if (ids && ids.length !== lines.length) throw Error("Mismatched entries for " + id)
    lines.forEach((line, i) => {
      // Older releases have no IDs. Their version and line number are stable.
      items[i] ??= { id: ids?.[i] ?? id + "-" + (i + 1), text: {} }
      items[i].text[language] = line.slice(2)
    })
  }
  return items.length ? { id, items } : null
}

// Presentation policy only. The feed supplies ISO dates and opaque IDs.
function groupDate(date) {
  const day = new Date(date)
  if (day.toISOString().slice(0, 10) !== date) throw Error("Invalid entry date")
  day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7))
  return day.toISOString().slice(0, 10)
}

export function groupWebEntries(entries) {
  const groups = new Map()
  for (const item of entries) {
    const id = groupDate(item.date)
    if (!groups.has(id)) groups.set(id, { id, items: [] })
    groups.get(id).items.push(item)
  }
  return [...groups.values()].sort((a, b) => b.id.localeCompare(a.id))
}

// These store editions predate GitHub Releases. Keep their publication order:
// the Mac App Store called its first version 1.0.0, then switched to 0.1.0.
export function withDesktopHistory(published) {
  const tags = new Set(published.map(group => group.id))
  return [...published, ...desktopHistory.filter(group => !tags.has(group.id))]
}

export async function snapshot(request = fetch) {
  async function read(url, initial) {
    const response = await request(url, { signal: AbortSignal.timeout(30000) })
    if (response.status === 404 && initial) return initial
    if (!response.ok) throw Error(url + " returned " + response.status)
    return response.json()
  }

  const { entries } = await read("https://signalmidi.app/app-changelog.json", { entries: [] })
  const web = groupWebEntries(entries)
  const published = []
  for (let page = 1; ; page++) {
    const batch = await read(
      "https://api.github.com/repos/ryohey/signal/releases?per_page=100&page=" + page,
    )
    for (const release of batch) {
      const group = desktopRelease(release)
      if (group) published.push(group)
    }
    if (batch.length < 100) break
  }
  const desktop = withDesktopHistory(published)
  for (const group of [...web, ...desktop]) {
    if (!/^(?:\d{4}-\d{2}-\d{2}|(?:v|mac-)\d+\.\d+\.\d+|windows-\d{8})$/.test(group.id)) {
      throw Error("Invalid group ID")
    }
    for (const item of group.items) {
      if (!/^[a-z0-9.-]+$/.test(item.id) || !item.text.en) throw Error("Invalid entry in " + group.id)
    }
  }
  return { web, desktop }
}

if (import.meta.main) {
  const data = await snapshot()
  writeFileSync("changelog.generated.json", JSON.stringify(data))
}
