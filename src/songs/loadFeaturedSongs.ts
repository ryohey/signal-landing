import { API_URL } from "./api"
import { featuredSongIds } from "./featured"
import { readNotes, SongNotes } from "./readNotes"

const TIMEOUT_MS = 10_000

export interface FeaturedSong {
  id: string
  name: string
  authorName: string | null
  notes: SongNotes
}

/** Returns null for a song that is not published any more */
const get = async (path: string) => {
  const res = await fetch(`${API_URL}${path}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (res.status === 404) {
    return null
  }
  if (!res.ok) {
    throw new Error(`The API answered ${res.status} to ${path}`)
  }
  return res
}

const loadSong = async (id: string): Promise<FeaturedSong | null> => {
  const [song, midi] = await Promise.all([
    get(`/songs/${id}`),
    get(`/songs/${id}/midi`),
  ])
  if (song === null || midi === null) {
    return null
  }
  const { name, author } = (await song.json()) as {
    name: string
    author: { name: string | null }
  }
  const notes = readNotes(await midi.arrayBuffer())
  return notes.parts.length > 0
    ? { id, name, authorName: author.name || null, notes }
    : null
}

// Cloudflare must retain the previous build on an upstream outage.
// Local and fallback builds can still show the songs that loaded.
export const loadFeaturedSongs = async (): Promise<FeaturedSong[]> => {
  const loading = featuredSongIds.map(loadSong)
  if (import.meta.env.DEV || process.env.REQUIRE_SONGS === "true") {
    return (await Promise.all(loading)).filter((song) => song !== null)
  }
  return (await Promise.allSettled(loading)).flatMap((result) => {
    if (result.status === "rejected") {
      console.warn("Failed to load a featured song", result.reason)
      return []
    }
    return result.value === null ? [] : [result.value]
  })
}
