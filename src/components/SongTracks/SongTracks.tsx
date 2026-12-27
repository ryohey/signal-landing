import { FC } from "react"
import { FeaturedSong } from "../../songs/loadFeaturedSongs"
import { SongNotes } from "../../songs/readNotes"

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

/** Every track shows the same stretch of time, like in the arrange view */
const SECONDS = 60
const SECONDS_PER_MARK = 10
const MARKS = Array.from(
  { length: SECONDS / SECONDS_PER_MARK },
  (_, i) => i * SECONDS_PER_MARK,
)

const WIDTH = 1800
const HEIGHT = 200
const PADDING = 20
const MIN_PITCHES = 24

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`

/** One path per part, which is far smaller than one element per note */
const getPaths = ({ parts }: SongNotes) => {
  const visible = parts
    .map((notes) => notes.filter(({ start }) => start < SECONDS))
    .filter((notes) => notes.length > 0)
  const all = visible.flat().map(({ pitch }) => pitch)
  const low = all.reduce((a, b) => Math.min(a, b), 127)
  const high = all.reduce((a, b) => Math.max(a, b), 0)
  const pitches = Math.max(MIN_PITCHES, high - low + 1)
  const top = (low + high + pitches) / 2
  const row = (HEIGHT - PADDING * 2) / pitches
  const scale = WIDTH / SECONDS

  return visible.map((notes) =>
    notes
      .map(({ pitch, start, length }) => {
        const x = Math.round(start * scale)
        const y = Math.round(PADDING + (top - pitch - 0.5) * row)
        const width = Math.max(Math.round(length * scale) - 1, 2)
        const height = Math.max(Math.round(row), 7)
        return `M${x} ${y}h${width}v${height}h-${width}z`
      })
      .join(""),
  )
}

const SongTrack: FC<{ song: FeaturedSong; color: string }> = ({
  song: { id, name, authorName, notes },
  color,
}) => (
  <li className="border-t border-line">
    <a
      href={`/songs/${id}`}
      className="group grid md:grid-cols-[18rem_1fr] hover:bg-surface-raised"
    >
      <div className="flex items-center gap-4 pt-4 pb-3 md:py-0 md:pr-4 min-w-0">
        <span
          className="grid place-items-center size-11 shrink-0 rounded-full border-2 group-hover:bg-(--track)"
          style={
            { borderColor: color, "--track": color } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 16 16" className="size-4 fill-white" aria-hidden>
            <path d="M5 2.5l8.5 5.5L5 13.5z" />
          </svg>
        </span>
        <span className="min-w-0">
          <span className="line-clamp-2 break-words font-semibold leading-snug">
            {name}
          </span>
          <span className="block truncate text-sm text-text-secondary">
            {authorName}
          </span>
        </span>
      </div>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        className="w-full h-20 md:h-24 bg-surface"
        aria-hidden="true"
      >
        {MARKS.slice(1).map((mark) => (
          <path
            key={mark}
            d={`M${(mark / SECONDS) * WIDTH} 0V${HEIGHT}`}
            className="stroke-line"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <rect
          width={Math.min(notes.duration / SECONDS, 1) * WIDTH}
          height={HEIGHT}
          fill={color}
          opacity={0.16}
        />
        {getPaths(notes).map((path, i) => (
          <path key={i} d={path} fill={color} opacity={i === 0 ? 1 : 0.7} />
        ))}
      </svg>
    </a>
  </li>
)

/** Songs as the tracks of an arrangement */
export const SongTracks: FC<{ songs: FeaturedSong[] }> = ({ songs }) => (
  <div>
    <div
      className="md:ml-72 flex text-xs text-text-secondary tabular-nums"
      aria-hidden="true"
    >
      {MARKS.map((mark) => (
        <span key={mark} className="flex-1 border-l border-line pl-1.5 pb-2">
          {formatTime(mark)}
        </span>
      ))}
    </div>
    <ul className="border-b border-line">
      {songs.map((song, i) => (
        <SongTrack
          key={song.id}
          song={song}
          color={TRACK_COLORS[i % TRACK_COLORS.length]}
        />
      ))}
    </ul>
  </div>
)
