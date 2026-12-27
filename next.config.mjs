/** The links to languages before each language had an address of its own */
const OLD_LANGUAGE_LINKS = {
  fr: "/fr",
  ja: "/ja",
  zh: "/zh-hans",
  "zh-Hans": "/zh-hans",
  "zh-Hant": "/zh-hant",
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // English has no language in its address, so that links to / keep working
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/en" },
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

export default nextConfig
