"use client"

import { FC, useEffect, useRef, useState } from "react"
import { SongNotes } from "../../songs/readNotes"
import Localized from "../Localized"

// White for the first part, then colors that stay readable on the blue
const PART_COLORS = ["#ffffff", "#ffd84d", "#8ff0d2", "#ffb3cd", "#b9c6ff"]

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
      context.fillStyle = "rgb(0 0 0 / 0.09)"
      context.fillRect(keyboard, getY(pitch), width, row)
    }
    if (pitch % 12 === 0) {
      context.fillStyle = "rgb(255 255 255 / 0.22)"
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
  context.fillStyle = "#ffffff"
  context.fillRect(0, 0, keyboard, height)
  for (let pitch = top - pitches; pitch <= top; pitch++) {
    const color = pressed.get(pitch)
    // White is the color of the keys, so the first part presses them in blue
    const pressedColor = color === "#ffffff" ? "#8ea2ff" : color
    if (isBlackKey(pitch)) {
      context.fillStyle = "#c9cfe4"
      context.fillRect(0, getY(pitch) + row / 2, keyboard, 1)
      context.fillStyle = pressedColor ?? "#1f2230"
      context.fillRect(0, getY(pitch), keyboard * 0.62, row)
    } else {
      if (pressedColor !== undefined) {
        context.fillStyle = pressedColor
        context.fillRect(0, getY(pitch), keyboard, row)
      }
      if (pitch % 12 === 0 || pitch % 12 === 5) {
        context.fillStyle = "#c9cfe4"
        context.fillRect(0, getY(pitch) + row, keyboard, 1)
      }
    }
  }
}

/** The notes of a song on their way to the keys, like in the editor */
export const PianoRoll: FC<{
  notes: SongNotes
  children?: React.ReactNode
}> = ({ notes, children }) => {
  const canvas = useRef<HTMLCanvasElement>(null)
  const time = useRef(0)
  const [isPlaying, setPlaying] = useState(false)

  useEffect(() => {
    const { matches } = window.matchMedia("(prefers-reduced-motion: reduce)")
    setPlaying(!matches)
  }, [])

  useEffect(() => {
    const element = canvas.current
    if (element === null) {
      return
    }
    let frame = 0
    let previous: number | null = null
    const update = (now: number) => {
      time.current += previous === null ? 0 : (now - previous) / 1000
      previous = now
      draw(element, notes, time.current)
      frame = requestAnimationFrame(update)
    }

    const resize = new ResizeObserver(() => draw(element, notes, time.current))
    resize.observe(element)
    // Rests while it is out of sight
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      previous = null
      if (entry?.isIntersecting && isPlaying) {
        frame = requestAnimationFrame(update)
      }
    })
    visibility.observe(element)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visibility.disconnect()
    }
  }, [notes, isPlaying])

  return (
    <div>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="block w-full h-[clamp(15rem,38svh,24rem)]"
      />
      <div className="page-width flex items-center gap-3 h-14">
        <button
          onClick={() => setPlaying(!isPlaying)}
          className="grid place-items-center size-9 -ml-2.5 rounded-full cursor-pointer hover:bg-white/15"
        >
          <span className="sr-only">
            <Localized name={isPlaying ? "roll-pause" : "roll-play"} />
          </span>
          <svg viewBox="0 0 16 16" className="size-4 fill-white" aria-hidden>
            <path
              d={
                isPlaying
                  ? "M3 2h3.5v12H3zM9.5 2H13v12H9.5z"
                  : "M4 2l10 6-10 6z"
              }
            />
          </svg>
        </button>
        {children}
      </div>
    </div>
  )
}
