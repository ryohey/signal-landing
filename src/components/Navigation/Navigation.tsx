import Localized from "../Localized"
import discordIcon from "./images/discord-icon.svg"
import githubIcon from "./images/github-icon.svg"
import logoWhite from "./images/logo-white.svg"

export const Navigation = () => {
  return (
    <header className="page-width flex items-center h-20 gap-5 text-sm font-medium [&>a]:hover:opacity-70">
      <a href="/" className="mr-auto">
        <img src={logoWhite.src} alt="signal" className="h-7" />
      </a>
      <a href="/home">
        <Localized name="songs" />
      </a>
      <a href="/support">
        <Localized name="support" />
      </a>
      <a href="https://discord.com/invite/XQxzNdDJse">
        <img src={discordIcon.src} alt="Discord" className="size-6" />
      </a>
      <a href="https://github.com/ryohey/signal/" id="github-link">
        <img src={githubIcon.src} alt="GitHub" className="size-6" />
      </a>
    </header>
  )
}
