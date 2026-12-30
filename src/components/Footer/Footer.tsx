import { FC } from "react"
import { PagePath } from "../../l18n/languages"
import { LanguageLinks } from "../LanguageLinks/LanguageLinks"
import Localized from "../Localized"
import { PageLink } from "../PageLink"

const LINK_CLASS = "text-xs text-white opacity-50 no-underline hover:opacity-100"

export const Footer: FC<{ page: PagePath }> = ({ page }) => {
  return (
    <footer className="page-width py-8">
      <LanguageLinks page={page} />
      <div className="flex flex-wrap gap-4 mt-5 justify-center items-center">
        <PageLink page="/changelog/web" className={LINK_CLASS}>
          <Localized name="changelog" />
        </PageLink>
        <PageLink page="/support" className={LINK_CLASS}>
          <Localized name="support" />
        </PageLink>
        <PageLink page="/privacy" className={LINK_CLASS}>
          <Localized name="privacy-policy-title" />
        </PageLink>
        <PageLink page="/terms" className={LINK_CLASS}>
          <Localized name="terms-title" />
        </PageLink>
      </div>
    </footer>
  )
}
