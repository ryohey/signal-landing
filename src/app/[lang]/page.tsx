import { FeatureList } from "../../components/FeatureList/FeatureList"
import { Footer } from "../../components/Footer/Footer"
import Localized from "../../components/Localized"
import { Navigation } from "../../components/Navigation/Navigation"
import { PageLink } from "../../components/PageLink"
import { defaultNotes } from "../../components/PianoRoll/defaultNotes"
import { PianoRoll } from "../../components/PianoRoll/PianoRoll"
import { SongTracks } from "../../components/SongTracks/SongTracks"
import discordIcon from "../../components/Navigation/images/discord-icon.svg"
import { CLAUDE_LISTING_URL } from "../../l18n/aiGuide"
import { getMetadata } from "../../l18n/getMetadata"
import { getPageLanguage, LanguageParams } from "../../l18n/getPageLanguage"
import { loadFeaturedSongs } from "../../songs/loadFeaturedSongs"
import { SongNotes } from "../../songs/readNotes"
import "./carbon.css"
import githubIcon from "./images/github-icon.svg"
import twitterIcon from "./images/iconmonstr-twitter-1.svg"
import macAppStore from "./images/mac-app-store.svg"
import microsoftStore from "./images/microsoft-store.svg"
import screenshot from "./images/screenshot.png"

export async function generateMetadata(props: LanguageParams) {
  const { language, strings } = await getPageLanguage(props)
  return getMetadata(language, "/", {
    title: strings["landing-title"],
    description: strings["landing-description"],
  })
}

/** Only what the piano roll repeats, since all of it is sent to the browser */
const HERO_SECONDS = 60

const cutNotes = ({ parts, duration }: SongNotes): SongNotes => ({
  duration: Math.min(duration, HERO_SECONDS),
  parts: parts
    .map((notes) =>
      notes
        .filter(({ start }) => start < HERO_SECONDS)
        .map(({ pitch, start, length }) => ({
          pitch,
          start: Math.round(start * 1000) / 1000,
          length: Math.round(length * 1000) / 1000,
        })),
    )
    .filter((notes) => notes.length > 0),
})

const Section = ({
  title,
  children,
}: {
  title: React.ReactNode
  children: React.ReactNode
}) => (
  <section className="page-width py-16 md:py-24">
    <h2 className="text-display text-4xl md:text-5xl">{title}</h2>
    {children}
  </section>
)

const StoreLink = ({
  href,
  src,
  alt,
}: {
  href: string
  src: string
  alt: string
}) => (
  <a href={href} target="_blank">
    <img
      src={src}
      alt={alt}
      className="h-11 bg-black border border-black rounded-md hover:border-white"
    />
  </a>
)

const SupportRow = ({
  href,
  iconSrc,
  linkText,
  description,
}: {
  href: string
  iconSrc: string
  linkText: React.ReactNode
  description: React.ReactNode
}) => (
  <li>
    <a
      href={href}
      className="flex items-center gap-4 -mx-3 p-3 rounded-lg hover:bg-surface-raised"
    >
      <img src={iconSrc} alt="" className="size-6" />
      <span>
        <span className="block font-semibold">{linkText}</span>
        <span className="block text-sm text-text-secondary">{description}</span>
      </span>
    </a>
  </li>
)

export default async function Home() {
  const songs = await loadFeaturedSongs()
  const heroSong = songs.at(0)

  return (
    <>
      <div className="bg-hero">
        <Navigation page="/" />

        <section>
          <div className="page-width pt-10 pb-12 md:pt-16 md:pb-14">
            <h1 className="text-display text-[clamp(2.75rem,7.2vw,6.25rem)] max-w-[14em]">
              <Localized name="app-intro" />
            </h1>
            <p className="text-xl md:text-2xl mt-5">
              <Localized name="app-desc" />
            </p>
            <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8 mt-10">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href="/edit"
                  className="bg-white text-hero px-10 py-4 rounded-full font-bold text-xl shrink-0 hover:bg-[#ccd5ff]"
                >
                  <Localized name="launch" />
                </a>
                <p className="text-sm text-white/75">
                  <Localized name="supported-browsers-label" />
                  <br />
                  <Localized name="supported-browsers-body" />
                </p>
              </div>
              <div>
                <p className="text-sm text-white/75 mb-2">
                  <Localized name="store-intro" />
                </p>
                <div className="flex gap-3">
                  <StoreLink
                    href="https://apps.apple.com/us/app/signal-midi-editor/id6499489458"
                    src={macAppStore.src}
                    alt="Mac App Store"
                  />
                  <StoreLink
                    href="https://apps.microsoft.com/store/detail/9NTLRJSL8SZC?cid=DevShareMCLPCB"
                    src={microsoftStore.src}
                    alt="Microsoft Store"
                  />
                </div>
              </div>
            </div>
          </div>

          <PianoRoll
            notes={heroSong ? cutNotes(heroSong.notes) : defaultNotes}
            songId={heroSong?.id}
          >
            {heroSong && (
              <a
                href={`/songs/${heroSong.id}`}
                className="ml-2 min-w-0 truncate text-sm hover:underline"
              >
                <span className="font-semibold">{heroSong.name}</span>
                {heroSong.authorName && (
                  <span className="ml-3 text-white/75">
                    {heroSong.authorName}
                  </span>
                )}
              </a>
            )}
          </PianoRoll>
        </section>
      </div>

      {songs.length > 0 && (
        <Section title={<Localized name="songs-title" />}>
          <p className="mt-4 mb-10 text-lg text-text-secondary">
            <Localized name="songs-description" />
          </p>
          <SongTracks songs={songs} />
          <a
            href="/home"
            className="inline-block mt-8 px-6 py-3 rounded-full font-semibold bg-surface-raised hover:bg-primary"
          >
            <Localized name="songs-more" />
          </a>
        </Section>
      )}

      <Section title={<Localized name="ai-title" />}>
        <p className="mt-4 text-lg text-text-secondary">
          <Localized name="ai-description" />
        </p>
        <div className="flex flex-wrap gap-4 mt-8">
          <a
            href={CLAUDE_LISTING_URL}
            className="px-6 py-3 rounded-full font-semibold bg-surface-raised hover:bg-primary"
          >
            <Localized name="ai-open-claude" />
          </a>
          <PageLink
            page="/ai"
            className="px-6 py-3 rounded-full font-semibold bg-surface-raised hover:bg-primary"
          >
            <Localized name="ai-more" />
          </PageLink>
        </div>
      </Section>

      <Section title={<Localized name="features" />}>
        <img
          src={screenshot.src}
          alt="Screenshot"
          width={screenshot.width}
          height={screenshot.height}
          loading="lazy"
          className="w-full h-auto mt-10 mb-16 rounded-lg md:rounded-2xl border border-line"
        />
        <FeatureList />
      </Section>

      <div className="page-width grid md:grid-cols-2 gap-x-16 gap-y-16 py-16 md:py-24 border-t border-line">
        <section>
          <h2 className="text-display text-4xl">
            <Localized name="become-sponsor" />
          </h2>
          <p className="mt-5 mb-8 text-lg text-text-secondary">
            <Localized name="sponsor-intro" />
          </p>
          <a
            href="https://github.com/sponsors/ryohey"
            className="inline-flex items-center gap-3 font-semibold bg-pink-500/25 rounded-full px-6 py-3 hover:bg-pink-500"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5 fill-[#ff9fcd]"
              aria-hidden
            >
              <path d="M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 4-3 7.5-10 13z" />
            </svg>
            <Localized name="open-github-sponsors" />
          </a>
        </section>

        <section>
          <h2 className="text-display text-4xl">
            <Localized name="support" />
          </h2>
          <ul className="mt-4">
            <SupportRow
              href="https://discord.com/invite/XQxzNdDJse"
              iconSrc={discordIcon.src}
              linkText={<Localized name="join-discord" />}
              description={<Localized name="community-description" />}
            />
            <SupportRow
              href="https://twitter.com/signalmidi"
              iconSrc={twitterIcon.src}
              linkText="@signalmidi"
              description={<Localized name="follow-twitter" />}
            />
            <SupportRow
              href="https://github.com/ryohey/signal"
              iconSrc={githubIcon.src}
              linkText="ryohey/signal"
              description={<Localized name="support-github-desctiption" />}
            />
          </ul>
        </section>
      </div>

      <Footer page="/" />

      {/* The ad stays in the corner of the window. Where it could cover the footer,
          it also takes its height at the end of the page, so the footer scrolls clear of it. */}
      <div
        className="sticky right-0 bottom-0 ml-auto w-fit lg:fixed"
        dangerouslySetInnerHTML={{
          __html: `
      <script
        async
        type="text/javascript"
        src="https://cdn.carbonads.com/carbon.js?serve=CESI52QY&placement=signalvercelapp"
        id="_carbonads_js"
      ></script>
  `,
        }}
      />
    </>
  )
}
