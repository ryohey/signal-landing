import { FC } from "react"
import { Feature } from "./Feature"
import chartIcon from "./images/iconmonstr-chart-21.svg"
import midiLogo from "./images/midi-logo.svg"
import pwaLogo from "./images/pwa-logo.svg"
import soundFontIcon from "./images/soundfont-icon.svg"
import synthesizerKeyboard from "./images/synthesizer-keyboard-svgrepo-com.svg"
import wavFile from "./images/wav-file.svg"

export const FeatureList: FC = () => {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
      <Feature
        iconSrc={midiLogo.src}
        titleKey="feature-midi-file"
        descriptionKey="feature-midi-file-description"
      />
      <Feature
        iconSrc={soundFontIcon.src}
        titleKey="feature-soundfont"
        descriptionKey="feature-soundfont-description"
      />
      <Feature
        iconSrc={wavFile.src}
        titleKey="feature-export-audio"
        descriptionKey="feature-export-audio-description"
      />
      <Feature
        iconSrc={synthesizerKeyboard.src}
        titleKey="feature-midi-io"
        descriptionKey="feature-midi-io-description"
      />
      <Feature
        iconSrc={chartIcon.src}
        titleKey="feature-time-signature"
        descriptionKey="feature-time-signature-description"
      />
      <Feature
        iconSrc={pwaLogo.src}
        titleKey="feature-pwa"
        descriptionKey="feature-pwa-description"
      />
    </ul>
  )
}
