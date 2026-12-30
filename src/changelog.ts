import { readFileSync } from "node:fs"
import type { Language } from "./l18n/languages"

export type Channel = "web" | "desktop"
type Item = {
  id: string
  text: Partial<Record<Language, string>> & { en: string }
}
type Group = {
  id: string
  items: Item[]
  title?: string
  date?: string
  source?: "mac" | "windows"
}

const history: Record<Channel, Group[]> = JSON.parse(
  readFileSync("changelog.generated.json", "utf8"),
)

// One URL per list, week or version, and individual changelog entry.
// The lists below also supply the sitemap, metadata and language links.
export type ChangelogPath =
  | `/changelog/${Channel}`
  | `/changelog/${Channel}/${string}`
export type HistoryPage = { channel: Channel; groups: Group[]; detail?: string }
export const pages = new Map<ChangelogPath, HistoryPage>()
for (const channel of ["web", "desktop"] as const) {
  const groups = history[channel]
  pages.set(`/changelog/${channel}`, { channel, groups })
  for (const group of groups) {
    pages.set(`/changelog/${channel}/${group.id}`, {
      channel,
      groups: [group],
      detail: group.id,
    })
    for (const item of group.items) {
      const path = `/changelog/${channel}/${item.id}` as const
      const existing = pages.get(path)
      // Two platforms may have different wording for the same change.
      if (existing) {
        existing.groups[0].items.push(item)
      } else {
        pages.set(path, {
          channel,
          detail: item.id,
          groups: [{ ...group, items: [item] }],
        })
      }
    }
  }
}
