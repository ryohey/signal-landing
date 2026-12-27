"use client"

import { LocalizationKey, useLanguage } from "../l18n/LanguageProvider"

export default function Localized({ name }: { name: LocalizationKey }) {
  return <>{useLanguage().strings[name]}</>
}
