import type { Sequencer } from "spessasynth_lib"

// The same file as in the editor and on the community pages
const SOUND_FONT_URL =
  "https://cdn.jsdelivr.net/gh/ryohey/signal@4569a31/public/A320U.sf2"

const loadSoundFont = async () => {
  const res = await fetch(SOUND_FONT_URL)
  if (!res.ok) {
    throw new Error(`The SoundFont answered ${res.status}`)
  }
  return res.arrayBuffer()
}

/**
 * Plays a MIDI file from start to end. The audio engine and the SoundFont are
 * large, so they are loaded with the first song.
 */
export class SongPlayer {
  private loading: Promise<Sequencer> | null = null
  private sequencer: Sequencer | null = null

  constructor(
    private readonly context: AudioContext,
    private readonly onEnded: () => void,
  ) {}

  /** Seconds from the start of the song */
  get currentTime() {
    return this.sequencer?.currentTime ?? 0
  }

  load() {
    this.loading ??= this.createSequencer().catch((e) => {
      // Try again with the next song
      this.loading = null
      throw e
    })
    return this.loading
  }

  /** Only after load */
  play(midi: ArrayBuffer, from: number) {
    // The sequencer takes the buffer over, so it gets its own copy
    this.sequencer?.loadNewSongList([{ binary: midi.slice(0) }])
    this.sequencer?.play()
    if (from > 0) {
      this.seek(from)
    }
  }

  seek(seconds: number) {
    if (this.sequencer !== null) {
      this.sequencer.currentTime = seconds
    }
  }

  resume() {
    this.sequencer?.play()
  }

  pause() {
    this.sequencer?.pause()
  }

  private async createSequencer() {
    const { context } = this
    const [soundFont, { Sequencer, WorkletSynthesizer }] = await Promise.all([
      loadSoundFont(),
      import("spessasynth_lib"),
      context.audioWorklet.addModule(
        new URL(
          "spessasynth_lib/dist/spessasynth_processor.min.js",
          import.meta.url,
        ),
      ),
    ])
    const synth = new WorkletSynthesizer(context)
    synth.connect(context.destination)
    await synth.soundBankManager.addSoundBank(soundFont, "main")
    await synth.isReady
    const sequencer = new Sequencer(synth, { skipToFirstNoteOn: false })
    sequencer.eventHandler.addEvent("songEnded", "song-player", this.onEnded)
    this.sequencer = sequencer
    return sequencer
  }
}
