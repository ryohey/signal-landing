"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "../../../../l18n/LanguageProvider"
import type { Language } from "../../../../l18n/languages"

type Group = { id: string; lines: string[]; url?: string }
type Week = { week: string; items: { text: Record<string, string> }[] }
type Release = { tag_name: string; body: string | null; draft: boolean; prerelease: boolean }
const headings = { en: "English", ja: "日本語", fr: "Français", "zh-Hans": "简体中文", "zh-Hant": "繁體中文" }
const repo = "ryohey/signal"

async function load(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw Error(String(response.status))
  return response.json()
}

async function web(language: Language, signal: AbortSignal): Promise<Group[]> {
  const { weeks }: { weeks: Week[] } = await load("/edit-changelog.json", signal)
  return weeks.map(({ week, items }) => ({
    id: week,
    lines: items.map(({ text }) => text[language] ?? text.en),
  }))
}

async function desktop(language: Language, signal: AbortSignal) {
  const result: Group[] = []
  for (let page = 1; ; page++) {
    const releases: Release[] = await load(
      `https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}`, signal)
    for (const { tag_name: id, body, draft, prerelease } of releases) {
      if (draft || prerelease || !body || !/^v\d+\.\d+\.\d+$/.test(id)) continue
      const sections = body.replaceAll("\r", "").split(/^## /m)
      const section = sections.find(s => s.startsWith(headings[language] + "\n"))
        ?? sections.find(s => s.startsWith("English\n")) ?? sections[0]
      const lines = section.split("\n").filter(line => line.startsWith("- ")).map(line => line.slice(2))
      if (lines.length) result.push({ id, lines, url: `https://github.com/${repo}/releases/tag/${id}` })
    }
    if (releases.length < 100) return result
  }
}

export function ReleaseList({ channel }: { channel: "web" | "desktop" }) {
  const { language, strings } = useLanguage()
  const [groups, setGroups] = useState<Group[] | null>()
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    const read = channel === "web" ? web : desktop
    read(language, signal).then(data => {
      if (!signal.aborted) setGroups(data)
    }).catch(() => {
      if (!signal.aborted) setGroups(null)
    })
    return () => controller.abort()
  }, [channel, language, attempt])

  useEffect(() => {
    if (groups && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [groups])

  if (groups === undefined) return <div role="status" className="py-10">{strings.loadingNotes}</div>
  if (!groups) return (
    <div role="alert" className="py-10">
      <button className="underline" onClick={() => { setGroups(undefined); setAttempt(attempt + 1) }}>
        {strings.retryNotes}
      </button>
    </div>
  )
  if (!groups.length) return <p className="py-10 text-text-secondary">{strings.emptyNotes}</p>
  const format = new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" })
  return groups.map(({ id, lines, url }) => (
    <section key={id} id={id} className="py-9 border-b border-line last:border-0 scroll-mt-6">
      <h2 className="text-2xl font-semibold">
        <a className="hover:underline" href={url ?? "#"+id}>
          {url ? id + " ↗" : <time dateTime={id}>{format.format(new Date(id))}</time>}
        </a>
      </h2>
      <ul className="mt-5 ml-5 list-disc space-y-3 leading-relaxed marker:text-primary">
        {lines.map((line,i) => <li className="pl-1" key={i}>{line}</li>)}
      </ul>
    </section>
  ))
}
