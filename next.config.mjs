import { PHASE_PRODUCTION_BUILD } from "next/constants.js"

/** The links to languages before each language had an address of its own */
const OLD_LANGUAGE_LINKS = {
  fr: "/fr",
  ja: "/ja",
  zh: "/zh-hans",
  "zh-Hans": "/zh-hans",
  "zh-Hant": "/zh-hant",
}

/**
 * For `next dev` and Vercel. On Cloudflare, public/_redirects does the same.
 *
 * @type {import('next').NextConfig}
 */
const serverConfig = {
  // English has no language in its address, so that links to / keep working
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/en" },
        { source: "/changelog/:channel", destination: "/en/changelog/:channel" },
        { source: "/support", destination: "/en/support" },
        { source: "/privacy", destination: "/en/privacy" },
        { source: "/terms", destination: "/en/terms" },
        { source: "/ai", destination: "/en/ai" },
      ],
    }
  },
  async redirects() {
    return [
      // Only one address per page
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path+", destination: "/:path+", permanent: true },
      ...Object.entries(OLD_LANGUAGE_LINKS).map(([value, destination]) => ({
        source: "/",
        has: [{ type: "query", key: "lang", value }],
        destination,
        permanent: true,
      })),
    ]
  },
}

/** @type {import('next').NextConfig} */
const exportConfig = { output: "export" }

/** @param {string} phase */
const getConfig = (phase) =>
  phase === PHASE_PRODUCTION_BUILD && !process.env.VERCEL
    ? exportConfig
    : serverConfig

export default getConfig
