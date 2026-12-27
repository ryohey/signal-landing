import { Footer } from "../../../components/Footer/Footer"
import Localized from "../../../components/Localized"
import discordIcon from "../../../components/Navigation/images/discord-icon.svg"
import { PageHeader } from "../../../components/PageHeader/PageHeader"
import { getMetadata } from "../../../l18n/getMetadata"
import { getPageLanguage, LanguageParams } from "../../../l18n/getPageLanguage"
import githubIcon from "../images/github-icon.svg"
import twitterIcon from "../images/iconmonstr-twitter-1.svg"

export async function generateMetadata(props: LanguageParams) {
  const { language, strings } = await getPageLanguage(props)
  return getMetadata(language, "/support", {
    title: `${strings["support"]} | signal`,
  })
}

const Section = ({
  title,
  description,
  iconSrc,
  color,
  href,
  linkText,
}: {
  title: React.ReactNode
  description: React.ReactNode
  iconSrc: string
  color: string
  href: string
  linkText: React.ReactNode
}) => (
  <section className="grid grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_auto] items-center gap-x-5 md:gap-x-8 gap-y-6 py-10 border-t border-line first:border-t-0">
    <div
      className="grid place-items-center size-14 md:size-18 rounded-full border-2 self-start lg:self-center"
      style={{ borderColor: color }}
    >
      <img src={iconSrc} alt="" className="size-6 md:size-8" />
    </div>
    <div>
      <h2 className="text-xl md:text-2xl font-semibold leading-snug">
        {title}
      </h2>
      <p className="mt-2 max-w-[38em] text-lg text-text-secondary">
        {description}
      </p>
    </div>
    <a
      href={href}
      className="max-lg:col-start-2 justify-self-start px-6 py-3 rounded-full font-semibold bg-surface-raised hover:bg-primary"
    >
      {linkText}
    </a>
  </section>
)

export default function Page() {
  return (
    <>
      <PageHeader page="/support" title={<Localized name="support" />} />

      <main className="page-width py-8 md:py-14">
        <Section
          title={<Localized name="bug-report" />}
          description={<Localized name="bug-report-description" />}
          iconSrc={githubIcon.src}
          color="#7f95ff"
          href="https://github.com/ryohey/signal/issues"
          linkText={<Localized name="open-github-issues" />}
        />
        <Section
          title={<Localized name="community" />}
          description={<Localized name="community-description" />}
          iconSrc={discordIcon.src}
          color="#e5bd3c"
          href="https://discord.com/invite/XQxzNdDJse"
          linkText={<Localized name="join-discord" />}
        />
        <Section
          title={<Localized name="twitter" />}
          description={<Localized name="follow-twitter" />}
          iconSrc={twitterIcon.src}
          color="#3ddc97"
          href="https://twitter.com/signalmidi"
          linkText="@signalmidi"
        />
      </main>

      <Footer page="/support" />
    </>
  )
}
