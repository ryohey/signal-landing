"use client"

import { useSyncExternalStore } from "react"
import { API_URL } from "../songs/api"
import type { SongPlayer } from "./SongPlayer"

/** Skipping through the songs does not count as playing them */
const COUNTED_AFTER_MS = 5000

/** The piano roll at the top, which repeats its song. Tracks use song ids. */
export const HERO = "hero"

export interface PlaybackState {
  /** Who plays: HERO, the id of a song in the tracks, or null for silence */
  source: string | null
  status: "loading" | "playing" | "paused" | "failed"
}

const silence: PlaybackState = { source: null, status: "paused" }
let state = silence
/** Whether the sound follows state. It does not while a song loads. */
let isLoaded = false
let hasEnded = false
let player: SongPlayer | null = null
let countTimer: ReturnType<typeof setTimeout> | undefined
const midiFiles = new Map<string, Promise<ArrayBuffer>>()
const listeners = new Set<() => void>()

const setState = (next: PlaybackState) => {
  state = next
  for (const listener of listeners) {
    listener()
  }
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** What the source is doing, or null when it is silent */
export const usePlaybackStatus = (source: string) =>
  useSyncExternalStore(
    subscribe,
    () => (state.source === source ? state.status : null),
    () => null,
  )

/**
 * Seconds, or null while the source makes no sound. Read it in animation
 * frames, because it changes all the time.
 */
export const getCurrentTime = (source: string) =>
  state.source === source && isLoaded && player !== null
    ? player.currentTime
    : null

/** Only HERO, because tracks are silent after their end */
export const getHasEnded = () => hasEnded

const loadMidi = (songId: string) => {
  let file = midiFiles.get(songId)
  if (file === undefined) {
    file = fetch(`${API_URL}/songs/${songId}/midi`).then((res) => {
      if (!res.ok) {
        throw new Error(`The API answered ${res.status} for ${songId}`)
      }
      return res.arrayBuffer()
    })
    file.catch(() => midiFiles.delete(songId))
    midiFiles.set(songId, file)
  }
  return file
}

const countPlayLater = (songId: string) => {
  countTimer = setTimeout(() => {
    fetch(`${API_URL}/songs/${songId}/plays`, { method: "POST" }).catch((e) =>
      console.error(e),
    )
  }, COUNTED_AFTER_MS)
}

const onEnded = () => {
  if (state.source === HERO) {
    hasEnded = true
  } else {
    stop()
  }
}

let context: AudioContext | null = null

/** Safari only allows sound that starts right in the handler of a click */
const unlock = () => {
  context ??= new AudioContext()
  void context.resume()
  return context
}

/** Loads the code of the player, which nobody needs who does not listen */
const loadPlayer = async (context: AudioContext) => {
  const { SongPlayer } = await import("./SongPlayer")
  player ??= new SongPlayer(context, onEnded)
  await player.load()
  return player
}

/** Call it right in the handler of a click */
export const play = async (
  source: string,
  songId: string,
  /** Read when the song has loaded. Seconds. */
  getStart: () => number,
) => {
  const context = unlock()
  stop()
  const loading: PlaybackState = { source, status: "loading" }
  setState(loading)
  try {
    const [player, midi] = await Promise.all([
      loadPlayer(context),
      loadMidi(songId),
    ])
    // Something else was chosen in the meantime
    if (state !== loading) {
      return
    }
    player.play(midi, getStart())
    isLoaded = true
    setState({ source, status: "playing" })
    countPlayLater(songId)
  } catch (e) {
    console.error(e)
    if (state === loading) {
      setState({ source, status: "failed" })
    }
  }
}

export const pause = () => {
  if (state.status === "playing") {
    clearTimeout(countTimer)
    player?.pause()
    setState({ ...state, status: "paused" })
  }
}

export const resume = () => {
  if (state.status === "paused" && isLoaded) {
    unlock()
    if (!hasEnded) {
      player?.resume()
    }
    setState({ ...state, status: "playing" })
  }
}

export const stop = () => {
  clearTimeout(countTimer)
  player?.pause()
  isLoaded = false
  hasEnded = false
  setState(silence)
}

/** Goes to another place of the song that is loaded */
export const seek = (seconds: number) => {
  player?.seek(seconds)
  if (hasEnded) {
    hasEnded = false
    player?.resume()
  }
}
