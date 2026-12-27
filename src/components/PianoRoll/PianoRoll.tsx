"use client"

import { FC, useEffect, useRef, useState } from "react"
import {
  getCurrentTime,
  getHasEnded,
  HERO,
  pause,
  play,
  resume,
  seek,
  stop,
  usePlaybackStatus,
} from "../../player/playback"
import { SongNotes } from "../../songs/readNotes"
import {
  LoadingIcon,
  PauseIcon,
  PlayIcon,
  SpeakerIcon,
  SpeakerOffIcon,
} from "../icons"
import Localized from "../Localized"

// Colors that stay readable on the blue
const PART_COLORS = ["#ffffff", "#f2c14e", "#74d6b8", "#ee93b3", "#93a6ff"]

const KEY_COLOR = "#c3c9dd"
const KEY_LINE_COLOR = "#99a1bd"
const BLACK_KEY_COLOR = "#161a2b"

const PIXELS_PER_SECOND = 130
const GAP_BEFORE_REPEAT = 1.5
const MIN_PITCHES = 30

const isBlackKey = (pitch: number) => [1, 3, 6, 8, 10].includes(pitch % 12)

const draw = (
  canvas: HTMLCanvasElement,
  { parts, duration }: SongNotes,
  time: number,
) => {
  const context = canvas.getContext("2d")
  const { clientWidth: width, clientHeight: height } = canvas
  if (context === null || width === 0) {
    return
  }
  const ratio = Math.min(window.devicePixelRatio, 2)
  if (canvas.width !== Math.round(width * ratio)) {
    canvas.width = Math.round(width * ratio)
  }
  if (canvas.height !== Math.round(height * ratio)) {
    canvas.height = Math.round(height * ratio)
  }
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  context.clearRect(0, 0, width, height)

  let low = 127
  let high = 0
  for (const { pitch } of parts.flat()) {
    low = Math.min(low, pitch)
    high = Math.max(high, pitch)
  }
  const pitches = Math.max(MIN_PITCHES, high - low + 5)
  const top = Math.round((low + high + pitches) / 2)
  const row = height / pitches
  const keyboard = width < 640 ? 44 : 88
  const getY = (pitch: number) => (top - pitch) * row

  for (let pitch = top - pitches; pitch <= top; pitch++) {
    if (isBlackKey(pitch)) {
      context.fillStyle = "rgb(0 0 0 / 0.16)"
      context.fillRect(keyboard, getY(pitch), width, row)
    }
    if (pitch % 12 === 0) {
      context.fillStyle = "rgb(255 255 255 / 0.12)"
      context.fillRect(keyboard, getY(pitch) + row, width, 1)
    }
  }

  const pressed = new Map<number, string>()
  const period = duration + GAP_BEFORE_REPEAT
  for (const [i, notes] of parts.entries()) {
    const color = PART_COLORS[i % PART_COLORS.length]
    context.fillStyle = color
    context.beginPath()
    for (const { pitch, start, length } of notes) {
      // The song again and again, until the width is full
      let from = start - (time % period)
      if (from + length < 0) {
        from += period
      }
      for (; from * PIXELS_PER_SECOND < width; from += period) {
        if (from <= 0) {
          pressed.set(pitch, color)
        }
        context.roundRect(
          keyboard + from * PIXELS_PER_SECOND,
          getY(pitch) + 0.5,
          // A gap keeps repeated notes apart
          Math.max(length * PIXELS_PER_SECOND - 1.5, 2),
          row - 1,
          Math.min(row / 4, 3),
        )
      }
    }
    context.fill()
  }

  // The keyboard covers the notes that were played
  context.fillStyle = KEY_COLOR
  context.fillRect(0, 0, keyboard, height)
  for (let pitch = top - pitches; pitch <= top; pitch++) {
    const pressedColor = pressed.get(pitch)
    if (isBlackKey(pitch)) {
      context.fillStyle = KEY_LINE_COLOR
      context.fillRect(0, getY(pitch) + row / 2, keyboard, 1)
      context.fillStyle = pressedColor ?? BLACK_KEY_COLOR
      context.fillRect(0, getY(pitch), keyboard * 0.62, row)
    } else {
      if (pressedColor !== undefined) {
        context.fillStyle = pressedColor
        context.fillRect(0, getY(pitch), keyboard, row)
      }
      if (pitch % 12 === 0 || pitch % 12 === 5) {
        context.fillStyle = KEY_LINE_COLOR
        context.fillRect(0, getY(pitch) + row, keyboard, 1)
      }
    }
  }
}

/**
 * The notes of a song on their way to the keys, like in the editor. Moves in
 * silence until somebody turns on the sound, and then follows the sound.
 */
export const PianoRoll: FC<{
  notes: SongNotes
  /** Without it there is nothing to listen to */
  songId?: string
  children?: React.ReactNode
}> = ({ notes, songId, children }) => {
  const canvas = useRef<HTMLCanvasElement>(null)
  const time = useRef(0)
  const [isMoving, setMoving] = useState(false)
  const status = usePlaybackStatus(HERO)
  const hasSound = status !== null && status !== "failed"
  const period = notes.duration + GAP_BEFORE_REPEAT

  useEffect(() => {
    const { matches } = window.matchMedia("(prefers-reduced-motion: reduce)")
    setMoving(!matches)
  }, [])

  useEffect(() => {
    const element = canvas.current
    if (element === null) {
      return
    }
    let frame = 0
    let previous: number | null = null
    const update = (now: number) => {
      const next =
        time.current + (previous === null ? 0 : (now - previous) / 1000)
      previous = now
      const soundTime = getCurrentTime(HERO)
      if (soundTime !== null && !getHasEnded() && soundTime < notes.duration) {
        time.current = soundTime
      } else if (next < period) {
        time.current = next
      } else {
        time.current = 0
        if (soundTime !== null) {
          seek(0)
        }
      }
      draw(element, notes, time.current)
      frame = requestAnimationFrame(update)
    }

    const resize = new ResizeObserver(() => draw(element, notes, time.current))
    resize.observe(element)
    // Rests while it is out of sight
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      previous = null
      if (entry?.isIntersecting && isMoving) {
        frame = requestAnimationFrame(update)
      }
    })
    visibility.observe(element)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visibility.disconnect()
    }
  }, [notes, period, isMoving])

  const toggleMoving = () => {
    if (hasSound) {
      if (isMoving) {
        pause()
      } else {
        resume()
      }
    }
    setMoving(!isMoving)
  }

  const toggleSound = () => {
    if (songId === undefined) {
      return
    }
    if (hasSound) {
      stop()
    } else {
      setMoving(true)
      void play(HERO, songId, () =>
        // Joins the notes where they are, and not in the pause at the end
        time.current < notes.duration ? time.current : 0,
      )
    }
  }

  return (
    <div>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="block w-full h-[clamp(15rem,38svh,24rem)]"
      />
      <div className="page-width flex items-center gap-x-4 min-h-18 py-3">
        {songId !== undefined && (
          <button
            onClick={toggleSound}
            aria-busy={status === "loading"}
            className={`flex items-center gap-2 shrink-0 h-10 pl-3.5 pr-4 rounded-full text-sm font-semibold cursor-pointer ${
              hasSound ? "bg-white text-hero" : "bg-white/15 hover:bg-white/25"
            }`}
          >
            {status === "loading" ? (
              <LoadingIcon />
            ) : hasSound ? (
              <SpeakerIcon className="size-4.5" />
            ) : (
              <SpeakerOffIcon className="size-4.5" />
            )}
            <Localized name={hasSound ? "sound-off" : "sound-on"} />
          </button>
        )}
        {status === "failed" ? (
          <p role="alert" className="text-sm">
            <Localized name="play-failed" />
          </p>
        ) : (
          children
        )}
        <button
          onClick={toggleMoving}
          className="grid place-items-center size-10 -mr-3 ml-auto shrink-0 rounded-full cursor-pointer hover:bg-white/15"
        >
          <span className="sr-only">
            <Localized name={isMoving ? "roll-pause" : "roll-play"} />
          </span>
          {isMoving ? <PauseIcon /> : <PlayIcon />}
        </button>
      </div>
    </div>
  )
}
