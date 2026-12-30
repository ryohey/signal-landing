import { getMetadata } from "../../l18n/getMetadata"
import inter from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url"
import sourceSans from "@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2?url"

export function Head({
  title,
  description,
  alternates,
  openGraph,
  twitter,
}: ReturnType<typeof getMetadata>) {
  const [image] = openGraph.images
  return (
    <>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={alternates.canonical} />
      {Object.entries(alternates.languages ?? {}).map(([lang, url]) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={url} />
      ))}
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={openGraph.url} />
      <meta property="og:site_name" content={openGraph.siteName} />
      <meta property="og:image" content={image.url} />
      <meta property="og:image:width" content={String(image.width)} />
      <meta property="og:image:height" content={String(image.height)} />
      <meta property="og:image:alt" content={image.alt} />
      <meta name="twitter:card" content={twitter.card} />
      <meta name="twitter:title" content={title} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={image.url} />
      <meta name="twitter:image:width" content={String(image.width)} />
      <meta name="twitter:image:height" content={String(image.height)} />
      <meta name="twitter:image:alt" content={image.alt} />
      {[inter, sourceSans].map((href) => (
        <link
          key={href}
          rel="preload"
          href={href}
          as="font"
          crossOrigin="anonymous"
          type="font/woff2"
        />
      ))}
    </>
  )
}
