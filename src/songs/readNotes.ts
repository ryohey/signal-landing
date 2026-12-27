export interface Note {
  /** MIDI note number */
  pitch: number
  /** Seconds */
  start: number
  length: number
}

export interface SongNotes {
  /** Seconds */
  duration: number
  /** One list per track and channel that has notes */
  parts: Note[][]
}

interface NoteInTicks {
  part: string
  pitch: number
  start: number
  end: number
}

const DRUM_CHANNEL = 9
const DEFAULT_TEMPO = 500_000

/** Reads the events of one track, and adds its notes and tempo changes */
const readTrack = (
  data: DataView,
  begin: number,
  end: number,
  trackIndex: number,
  notes: NoteInTicks[],
  tempos: { tick: number; tempo: number }[],
) => {
  let position = begin
  let tick = 0
  let status = 0
  const sounding = new Map<number, NoteInTicks>()

  const readVariableLength = () => {
    let value = 0
    let byte: number
    do {
      byte = data.getUint8(position++)
      value = (value << 7) | (byte & 0x7f)
    } while (byte & 0x80)
    return value
  }

  while (position < end) {
    tick += readVariableLength()
    // Without a status byte the one before applies again
    if (data.getUint8(position) & 0x80) {
      status = data.getUint8(position++)
    }

    if (status === 0xff) {
      const type = data.getUint8(position++)
      const length = readVariableLength()
      if (type === 0x51 && length === 3) {
        tempos.push({ tick, tempo: data.getUint32(position - 1) & 0xffffff })
      }
      position += length
    } else if (status >= 0xf0) {
      const length = readVariableLength()
      position += length
    } else {
      const type = status >> 4
      const channel = status & 0xf
      const pitch = data.getUint8(position)
      const hasSecondByte = type !== 0xc && type !== 0xd
      const isNoteOn = type === 0x9 && data.getUint8(position + 1) > 0
      position += hasSecondByte ? 2 : 1

      if (type === 0x8 || type === 0x9) {
        const key = channel * 128 + pitch
        const previous = sounding.get(key)
        if (previous !== undefined) {
          previous.end = tick
          sounding.delete(key)
        }
        // Drums are left out, their pitches mean nothing
        if (isNoteOn && channel !== DRUM_CHANNEL) {
          const part = `${trackIndex}/${channel}`
          const note = { part, pitch, start: tick, end: tick }
          sounding.set(key, note)
          notes.push(note)
        }
      }
    }
  }
}

/** The notes of a MIDI file. Throws when it is not one. */
export const readNotes = (file: ArrayBuffer): SongNotes => {
  const data = new DataView(file)
  if (data.getUint32(0) !== 0x4d546864) {
    throw new Error("Not a MIDI file")
  }
  const ticksPerBeat = data.getUint16(12)
  if (ticksPerBeat & 0x8000) {
    throw new Error("MIDI files with SMPTE time are not supported")
  }

  const notes: NoteInTicks[] = []
  const tempos = [{ tick: 0, tempo: DEFAULT_TEMPO }]
  let position = 8 + data.getUint32(4)
  for (let track = 0; position + 8 <= data.byteLength; track++) {
    const begin = position + 8
    position = begin + data.getUint32(position + 4)
    if (data.getUint32(begin - 8) === 0x4d54726b) {
      const end = Math.min(position, data.byteLength)
      readTrack(data, begin, end, track, notes, tempos)
    }
  }

  tempos.sort((a, b) => a.tick - b.tick)
  const toSeconds = (tick: number) => {
    let microseconds = 0
    for (const [i, { tick: from, tempo }] of tempos.entries()) {
      if (from >= tick) {
        break
      }
      const to = Math.min(tempos[i + 1]?.tick ?? tick, tick)
      microseconds += ((to - from) / ticksPerBeat) * tempo
    }
    return microseconds / 1_000_000
  }

  const parts = new Map<string, Note[]>()
  let duration = 0
  for (const { part, pitch, start: startTick, end: endTick } of notes) {
    const start = toSeconds(startTick)
    const end = toSeconds(endTick)
    duration = Math.max(duration, end)
    const list = parts.get(part) ?? []
    list.push({ pitch, start, length: end - start })
    parts.set(part, list)
  }
  return { duration, parts: [...parts.values()] }
}
