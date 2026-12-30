import "@fontsource-variable/inter/wght.css"
import "@fontsource-variable/source-sans-3/wght.css"
import "./app/[lang]/globals.css"
import "./app/[lang]/carbon.css"
import { showLanguageSuggestion } from "./components/LanguageLinks/showLanguageSuggestion"

const suggestion = document.getElementById("language-suggestion")
if (suggestion) showLanguageSuggestion(suggestion)

// Only the home page needs React in the browser.
const payload = document.getElementById("players")
if (payload) {
  void import("./players").then(({ hydratePlayers }) =>
    hydratePlayers(JSON.parse(payload.textContent!)),
  )
}

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}
if (import.meta.env.PROD) {
  const id = "G-C4N96XS293"
  const tag = document.createElement("script")
  tag.async = true
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id
  const dataLayer = (window.dataLayer ??= [])
  function gtag(..._args: unknown[]) {
    dataLayer.push(arguments)
  }
  gtag("js", new Date())
  gtag("config", id)
  document.head.appendChild(tag)
}
