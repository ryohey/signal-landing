import { FC } from "react"
import { PagePath } from "../../l18n/languages"
import { LanguageSuggestion } from "../LanguageLinks/LanguageSuggestion"
import Localized from "../Localized"
import { PageLink } from "../PageLink"
import discordIcon from "./images/discord-icon.svg"
import githubIcon from "./images/github-icon.svg"
import logoWhite from "./images/logo-white.svg"

export const Navigation: FC<{ page: PagePath }> = ({ page }) => {
  return (
    <header className="page-width relative flex items-center h-20 gap-4 sm:gap-6 text-sm font-medium whitespace-nowrap [&>a]:hover:opacity-70">
      <PageLink page="/" className="mr-auto">
        <img src={logoWhite.src} alt="signal" className="h-6 sm:h-7" />
      </PageLink>
      <a href="/home">
        <Localized name="songs" />
      </a>
      <PageLink page="/support">
        <Localized name="support" />
      </PageLink>
      <a href="https://discord.com/invite/XQxzNdDJse">
        <img src={discordIcon.src} alt="Discord" className="size-6" />
      </a>
      <a href="https://github.com/ryohey/signal/" id="github-link">
        <img src={githubIcon.src} alt="GitHub" className="size-6" />
      </a>
      <LanguageSuggestion page={page} />
    </header>
  )
}
