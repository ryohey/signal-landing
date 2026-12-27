import { SongNotes } from "../../songs/readNotes"

const CHORDS = [
  [45, 60, 64, 67, 71],
  [41, 57, 60, 64, 69],
  [48, 55, 60, 64, 67],
  [43, 59, 62, 66, 69],
]
const STEP = 0.24
const STEPS_PER_CHORD = 8

/** Broken chords, for when no song could be loaded */
export const defaultNotes: SongNotes = {
  duration: CHORDS.length * STEPS_PER_CHORD * STEP,
  parts: [
    CHORDS.flatMap(([, ...tones], chord) =>
      Array.from({ length: STEPS_PER_CHORD }, (_, step) => ({
        pitch: tones[(step * 3) % tones.length] + (step % 4 === 3 ? 12 : 0),
        start: (chord * STEPS_PER_CHORD + step) * STEP,
        length: STEP,
      })),
    ),
    CHORDS.map(([bass], chord) => ({
      pitch: bass,
      start: chord * STEPS_PER_CHORD * STEP,
      length: STEPS_PER_CHORD * STEP,
    })),
  ],
}
