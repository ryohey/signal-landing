import { defaultNotes } from "../../components/PianoRoll/defaultNotes"
import { PianoRoll } from "../../components/PianoRoll/PianoRoll"
import type { FeaturedSong } from "../../songs/loadFeaturedSongs"

export function Hero({ heroSong }: { heroSong?: FeaturedSong }) {
  return (
    <PianoRoll
      notes={heroSong ? heroSong.notes : defaultNotes}
      songId={heroSong?.id}
    >
      {heroSong && (
        <a
          href={`/songs/${heroSong.id}`}
          className="ml-2 min-w-0 truncate text-sm hover:underline"
        >
          <span className="font-semibold">{heroSong.name}</span>
          {heroSong.authorName && (
            <span className="ml-3 text-white/75">{heroSong.authorName}</span>
          )}
        </a>
      )}
    </PianoRoll>
  )
}
