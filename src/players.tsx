import { hydrateRoot } from "react-dom/client"
import { Hero } from "./app/[lang]/Hero"
import { SongTracks } from "./components/SongTracks/SongTracks"
import type { HomeData } from "./app/[lang]/page"
import { LanguageProvider } from "./l18n/LanguageProvider"
import type { PageLanguage } from "./l18n/getPageLanguage"

export function hydratePlayers({
  heroSong,
  tracks,
  language,
  strings,
}: HomeData & PageLanguage) {
  hydrateRoot(
    document.getElementById("hero")!,
    <LanguageProvider language={language} strings={strings}>
      <Hero heroSong={heroSong} />
    </LanguageProvider>,
  )
  const rows = document.getElementById("tracks")
  if (rows)
    hydrateRoot(
      rows,
      <LanguageProvider language={language} strings={strings}>
        <SongTracks tracks={tracks} />
      </LanguageProvider>,
    )
}
