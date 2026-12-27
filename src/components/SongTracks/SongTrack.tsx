"use client"

import { FC, MouseEvent, ReactNode, useEffect, useRef } from "react"
import {
  getCurrentTime,
  pause,
  play,
  resume,
  seek,
  stop,
  usePlaybackStatus,
} from "../../player/playback"
import { LoadingIcon, PauseIcon, PlayIcon } from "../icons"
import Localized from "../Localized"

export const SongTrack: FC<{
  id: string
  name: string
  authorName: string | null
  color: string
  /** Seconds. The first and the last note */
  start: number
  end: number
  /** The notes */
  children: ReactNode
}> = ({ id, name, authorName, color, start, end, children }) => {
  const status = usePlaybackStatus(id)
  const isActive = status === "playing" || status === "loading"
  const isAudible = status === "playing" || status === "paused"
  const playhead = useRef<HTMLDivElement>(null)

  // Written to the element, so that nothing renders again while it plays
  useEffect(() => {
    if (!isAudible) {
      return
    }
    let frame = requestAnimationFrame(function update() {
      const time = getCurrentTime(id) ?? start
      const progress = Math.min(Math.max((time - start) / (end - start), 0), 1)
      playhead.current?.style.setProperty("left", `${progress * 100}%`)
      frame = requestAnimationFrame(update)
    })
    return () => cancelAnimationFrame(frame)
  }, [isAudible, id, start, end])

  const toggle = () => {
    switch (status) {
      case "playing":
        pause()
        break
      case "paused":
        resume()
        break
      case "loading":
        stop()
        break
      default:
        void play(id, id, () => start)
    }
  }

  const playFrom = (e: MouseEvent<HTMLDivElement>) => {
    if (status === "loading") {
      return
    }
    const { left, width } = e.currentTarget.getBoundingClientRect()
    const time = start + ((e.clientX - left) / width) * (end - start)
    if (isAudible) {
      seek(time)
      resume()
    } else {
      void play(id, id, () => time)
    }
  }

  return (
    <li
      className="grid md:grid-cols-[20rem_1fr] border-t border-line"
      style={{ "--track": color } as React.CSSProperties}
    >
      <div className="flex items-center gap-4 pt-4 pb-3 md:py-0 md:pr-4 min-w-0">
        <button
          onClick={toggle}
          aria-busy={status === "loading"}
          className={`grid place-items-center size-11 shrink-0 rounded-full border-2 border-(--track) cursor-pointer hover:bg-(--track) hover:text-background ${
            isActive ? "bg-(--track) text-background" : ""
          }`}
        >
          <span className="sr-only">
            <Localized name={isActive ? "pause" : "play"} /> {name}
          </span>
          {status === "loading" ? (
            <LoadingIcon />
          ) : isActive ? (
            <PauseIcon />
          ) : (
            <PlayIcon />
          )}
        </button>
        <div className="min-w-0">
          <a
            href={`/songs/${id}`}
            className="line-clamp-2 break-words font-semibold leading-snug hover:underline"
          >
            {name}
          </a>
          {status === "failed" ? (
            <p role="alert" className="text-sm text-[#ff9f9f]">
              <Localized name="play-failed" />
            </p>
          ) : (
            <p className="truncate text-sm text-text-secondary">{authorName}</p>
          )}
        </div>
      </div>
      <div
        onClick={playFrom}
        className="relative h-20 md:h-24 overflow-hidden cursor-pointer text-(--track) bg-[color-mix(in_srgb,var(--track)_17%,var(--color-background))] hover:bg-[color-mix(in_srgb,var(--track)_24%,var(--color-background))]"
      >
        {children}
        {isAudible && (
          // Dims what is still to come
          <div
            ref={playhead}
            className="absolute inset-y-0 right-0 border-l-2 border-white bg-background/60"
          />
        )}
      </div>
    </li>
  )
}
