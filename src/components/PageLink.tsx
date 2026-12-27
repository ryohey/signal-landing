"use client"

import { FC, ReactNode } from "react"
import { useLanguage } from "../l18n/LanguageProvider"
import { getPath, PagePath } from "../l18n/languages"

/** A link to another page of this app, in the language of this page */
export const PageLink: FC<{
  page: PagePath
  className?: string
  children: ReactNode
}> = ({ page, className, children }) => (
  <a href={getPath(useLanguage().language, page)} className={className}>
    {children}
  </a>
)
