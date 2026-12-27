import { FC, ReactNode } from "react"
import { PagePath } from "../../l18n/languages"
import { Navigation } from "../Navigation/Navigation"
import { defaultNotes } from "../PianoRoll/defaultNotes"

const ROW = 7
const TOP_PITCH = 72
const LOW_PITCH = 51
const ROWS = TOP_PITCH - LOW_PITCH + 1
const PIXELS_PER_SECOND = 110
const WIDTH = 2560
const COLORS = ["#ffffff", "#f2c14e"]

const { parts, duration } = defaultNotes
// The strip is lower than the piano roll, so the bass comes up an octave and
// the highest notes are left out
const notesByPart = parts.map((notes, part) =>
  notes
    .map((note) => (part === 1 ? { ...note, pitch: note.pitch + 12 } : note))
    .filter(({ pitch }) => pitch >= LOW_PITCH && pitch <= TOP_PITCH),
)

const isBlackKey = (pitch: number) => [1, 3, 6, 8, 10].includes(pitch % 12)

/** A still piece of the piano roll of the landing page */
const RollStrip: FC = () => {
  const repeats = Math.ceil(WIDTH / PIXELS_PER_SECOND / duration)
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${ROWS * ROW}`}
      preserveAspectRatio="xMinYMid slice"
      className="block w-full h-38.5"
      aria-hidden="true"
    >
      {Array.from({ length: ROWS }, (_, i) =>
        isBlackKey(TOP_PITCH - i) ? (
          <rect key={i} y={i * ROW} width={WIDTH} height={ROW} opacity={0.16} />
        ) : null,
      )}
      {notesByPart
        .map((notes, part) => (
          <path
            key={part}
            fill={COLORS[part]}
            d={Array.from({ length: repeats }, (_, repeat) =>
              notes
                .map(({ pitch, start, length }) => {
                  const x = (start + repeat * duration) * PIXELS_PER_SECOND
                  const width = length * PIXELS_PER_SECOND - 3
                  return `M${x.toFixed()} ${(TOP_PITCH - pitch) * ROW + 1}h${width.toFixed()}v${ROW - 2}h-${width.toFixed()}z`
                })
                .join(""),
            ).join("")}
          />
        ))
        // The bass lies under the chords
        .reverse()}
    </svg>
  )
}

/** The top of the pages beside the landing page */
export const PageHeader: FC<{
  page: PagePath
  title: ReactNode
  children?: ReactNode
}> = ({ page, title, children }) => (
  <div className="bg-hero">
    <Navigation page={page} />
    <div className="page-width pt-10 pb-12 md:pt-14">
      <h1 className="text-display text-5xl md:text-7xl">{title}</h1>
      {children}
    </div>
    <RollStrip />
  </div>
)
