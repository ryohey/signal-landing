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
        iconSrc={midiLogo}
        titleKey="feature-midi-file"
        descriptionKey="feature-midi-file-description"
      />
      <Feature
        iconSrc={soundFontIcon}
        titleKey="feature-soundfont"
        descriptionKey="feature-soundfont-description"
      />
      <Feature
        iconSrc={wavFile}
        titleKey="feature-export-audio"
        descriptionKey="feature-export-audio-description"
      />
      <Feature
        iconSrc={synthesizerKeyboard}
        titleKey="feature-midi-io"
        descriptionKey="feature-midi-io-description"
      />
      <Feature
        iconSrc={chartIcon}
        titleKey="feature-time-signature"
        descriptionKey="feature-time-signature-description"
      />
      <Feature
        iconSrc={pwaLogo}
        titleKey="feature-pwa"
        descriptionKey="feature-pwa-description"
      />
    </ul>
  )
}
