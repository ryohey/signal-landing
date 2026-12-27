import { FC } from "react"
import { LocalizationKey } from "../../l18n/LanguageProvider"
import Localized from "../Localized"

interface FeatureProps {
  iconSrc: string
  titleKey: LocalizationKey
  descriptionKey: LocalizationKey
}

export const Feature: FC<FeatureProps> = ({
  iconSrc,
  titleKey,
  descriptionKey,
}) => {
  return (
    <li>
      <img
        src={iconSrc}
        alt=""
        className="h-8 w-9 object-contain object-left"
      />
      <h3 className="text-lg font-semibold mt-4 mb-2 leading-snug">
        <Localized name={titleKey} />
      </h3>
      <p className="text-text-secondary">
        <Localized name={descriptionKey} />
      </p>
    </li>
  )
}
