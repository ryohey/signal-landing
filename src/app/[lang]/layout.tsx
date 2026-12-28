import { GoogleAnalytics } from "@next/third-parties/google"
import { Inter, Source_Sans_3 } from "next/font/google"
import { getPageLanguage, LanguageParams } from "../../l18n/getPageLanguage"
import { LanguageProvider } from "../../l18n/LanguageProvider"
import { LANGUAGE_PATHS, LANGUAGES } from "../../l18n/languages"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
})

export const dynamicParams = false

export const generateStaticParams = () =>
  LANGUAGES.map((language) => ({ lang: LANGUAGE_PATHS[language] }))

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode } & LanguageParams>) {
  const { language, strings } = await getPageLanguage({ params })

  return (
    <html
      lang={language}
      className={`${inter.variable} ${sourceSans.variable}`}
    >
      <GoogleAnalytics gaId="G-C4N96XS293" />
      <head>
        {/* For services that can not draw the other one. Both are in the editor. */}
        <link
          rel="icon"
          type="image/png"
          sizes="192x192"
          href="/icon-192x192.png"
        />
        <link rel="icon" type="image/svg+xml" sizes="any" href="/favicon.svg" />
      </head>
      <body className={inter.className}>
        <LanguageProvider language={language} strings={strings}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
