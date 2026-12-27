"use client"

import { FC, PropsWithChildren, useEffect, useState } from "react"
import {
  LocalizationContext,
  useCurrentLanguage,
} from "../l18n/useLocalization"

/**
 * Tells the browser the language, which decides the shapes of Chinese and
 * Japanese characters. It is only known in the browser.
 */
const DocumentLanguage: FC = () => {
  const language = useCurrentLanguage()
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])
  return null
}

export const Provider: FC<PropsWithChildren> = ({ children }) => {
  const [isMounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <LocalizationContext.Provider value={{ language: null }}>
      {isMounted && <DocumentLanguage />}
      {children}
    </LocalizationContext.Provider>
  )
}
