import { FC } from "react"
import type { FeaturedSong } from "../../songs/loadFeaturedSongs"
import type { SongNotes } from "../../songs/readNotes"
import { SongTrack } from "./SongTrack"

// The colors that the editor gives to tracks
const TRACK_COLORS = [
  "#7f95ff",
  "#f0944a",
  "#e5bd3c",
  "#38c3dd",
  "#3ddc97",
  "#a98bff",
  "#f56aa3",
]

const WIDTH = 1800
const HEIGHT = 200
const PADDING = 24
const MIN_PITCHES = 12

/** From the first note to the last one, so that every track is filled */
const getRange = ({ parts, duration }: SongNotes) => ({
  start: Math.min(...parts.map(([first]) => first.start)),
  end: duration,
})

/** One path per part, which is far smaller than one element per note */
const getPaths = (song: SongNotes) => {
  const { start: songStart, end: songEnd } = getRange(song)
  let low = 127
  let high = 0
  for (const { pitch } of song.parts.flat()) {
    low = Math.min(low, pitch)
    high = Math.max(high, pitch)
  }
  const pitches = Math.max(MIN_PITCHES, high - low + 1)
  const top = (low + high + pitches) / 2
  const row = (HEIGHT - PADDING * 2) / pitches
  const scale = WIDTH / (songEnd - songStart)

  return song.parts.map((notes) => {
    const shapes = notes.map(({ pitch, start, length }) => {
      const x = Math.round((start - songStart) * scale)
      const y = Math.round(PADDING + (top - pitch - 0.5) * row)
      const width = Math.max(Math.round(length * scale) - 2, 3)
      const height = Math.max(Math.round(row) - 1, 6)
      return `M${x} ${y}h${width}v${height}h-${width}z`
    })
    // Notes of long songs can end up in the same place
    return [...new Set(shapes)].join("")
  })
}

// The browser only needs the drawing and the playback range.
export function prepareTracks(songs: FeaturedSong[]) {
  return songs.map(({ id, name, authorName, notes }) => ({
    id,
    name,
    authorName,
    ...getRange(notes),
    paths: getPaths(notes),
  }))
}

export const SongTracks: FC<{ tracks: ReturnType<typeof prepareTracks> }> = ({
  tracks,
}) => (
  <ul className="border-b border-line">
    {tracks.map(({ id, name, authorName, paths, start, end }, i) => (
      <SongTrack
        key={id}
        id={id}
        name={name}
        authorName={authorName}
        color={TRACK_COLORS[i % TRACK_COLORS.length]}
        start={start}
        end={end}
      >
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          preserveAspectRatio="none"
          fill="currentColor"
          className="size-full"
          aria-hidden="true"
        >
          {paths.map((path, part) => (
            <path key={part} d={path} opacity={part === 0 ? 1 : 0.7} />
          ))}
        </svg>
      </SongTrack>
    ))}
  </ul>
)
