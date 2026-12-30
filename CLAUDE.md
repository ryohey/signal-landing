# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start the development server on http://localhost:3000
- `npm run build` - Build the production application
- `npm run start` - Serve the static output locally with Wrangler
- `npm run preview` - Serve a build like Cloudflare does
- `npm run lint` - Type-check with TypeScript 7
- `npm test` - Test the changelog snapshot
- `node scripts/check-build.mjs` - Check the generated pages, sitemap and linked assets after a build

## Project Architecture

The signal landing site uses Vite 8 and React 19.

- `src/render.tsx` maps paths to React pages and renders their HTML for both Vite development and static generation.
- `scripts/build.mjs` builds the browser bundle in `out/` and the server renderer in `.ssg/`, then writes the pages and sitemap into `out/`.
- `src/client.ts` offers a language link, starts production analytics and loads `src/players.tsx` only on the home page.
- **Tailwind CSS v4** - Utility-first CSS framework with custom theme configuration
- **Internationalization** - One address per language, built as static pages from a table of strings

### Key Directories

- `src/app/[lang]/` - React pages and metadata, built once per language
  - `layout.tsx` - Multilingual meta tags and font preloads
  - `page.tsx` - Main landing page with hero, published songs, the app for ChatGPT and Claude, features, sponsor and support sections
  - `privacy/`, `terms/` - Privacy policy and terms of service, with the text of `legal.ts`
  - `support/` - Support page
  - `ai/` - How to use signal in ChatGPT and Claude, with the text of `aiGuide.ts`. Their stores link to it
- `src/components/` - Reusable React components
  - `FeatureList/` - Product features display
  - `Footer/` - Site footer
  - `Navigation/` - Header navigation with logo and social links
  - `Localized.tsx` - Shows a translated string
  - `PageLink.tsx` - A link to another page of this app, in the language of this page
  - `LanguageLinks/` - Links to the other languages, and the one offered to browsers set to another language
  - `PianoRoll/` - The song that scrolls under the hero, drawn on a canvas in the browser
  - `SongTracks/` - Published songs as tracks that can be played. The server draws the notes
  - `PageHeader/` - The top of the privacy, terms and support pages
  - `LegalText/` - The privacy policy and the terms, with their date
  - `TextSections/` - The sections of the pages that are mostly text
- `src/songs/` - The songs that people published with signal
  - `featured.ts` - Which songs are on the page, picked by hand
  - `loadFeaturedSongs.ts` - Reads them from the API of [signal-backend](https://github.com/ryohey/signal-backend) (`VITE_SIGNAL_API_URL` overrides the API, with `NEXT_PUBLIC_SIGNAL_API_URL` supported for existing deployments)
  - `readNotes.ts` - Reads the notes of a MIDI file
- `src/player/` - Plays songs in the page
  - `playback.ts` - What is playing, shared by the piano roll and the tracks
  - `SongPlayer.ts` - The audio engine ([spessasynth_lib](https://github.com/spessasus/spessasynth_lib))
- `src/app/sitemap-landing.xml/` - The addresses of all pages
- `src/l18n/` - Localization system
  - `localization.ts` - Translation strings for en, fr, ja, zh-Hans, zh-Hant
  - `legal.ts` - The privacy policy and the terms, in the languages they are written in
  - `aiGuide.ts` - The guide for ChatGPT and Claude, in English and Japanese
  - `languages.ts` - The address of each language, and which pages are translated
  - `getMetadata.ts` - Title, canonical address and hreflang of a page
  - `LanguageProvider.tsx` - Gives the language and its strings to components

### Styling Architecture

The project uses Tailwind CSS v4 for styling:
- Custom theme colors defined in `@theme` directive in `globals.css`
- Responsive design with Tailwind's responsive prefixes (e.g., `max-md:`, `lg:`)
- Reusable React components with Tailwind classes for styling
- Custom CSS variables for brand colors (primary, background, text colors)

### Changelog

`npm run build` and `npm run dev` prepare `changelog.generated.json` once with
`scripts/changelog.mjs`. The build reads the flat `/app-changelog.json` feed and published
desktop GitHub Releases. Only `groupDate` in that script decides how Web
entries are grouped. Use each entry's ISO `date` and treat IDs as opaque. Nothing fetches release notes in the browser.
`src/changelog.ts` supplies all list, week, version and entry paths for static
generation and the sitemap. Keep the desktop language headings and hidden ID
list in sync with `changelog/entries.mjs` in ryohey/signal.

After the editor feed changes or a desktop release is published, the signal
repository rebuilds and deploys this repository's main branch. The existing
hourly build also picks up changes. To check parsing run
`node scripts/changelog.test.mjs`. Use Node 24 as in CI.

### Published songs

The renderer loads the songs once for all languages. Cloudflare rebuilds hourly with `REQUIRE_SONGS=true`. If the API fails, the deployment stops and the previous build stays live. An unpublished song (404) is skipped. Other production builds use the available songs and fall back to a built-in piano roll pattern if none load.

Sound is off until somebody asks for it. The audio engine, the SoundFont (10 MB) and the MIDI file are loaded with the first click, never before. A song that plays for five seconds is counted as a play, like on the community pages.

`https://signalmidi.app` forwards only some paths to this app (`vercel.json` in the signal repository), so while Vercel is the fallback, a new page or route needs an entry there. `/edit`, `/home` and `/songs/*` belong to other apps, and links to them only work on `signalmidi.app`.

### Hosting

signalmidi.app is on Cloudflare Workers. Vercel stays ready to take over for some time, so both build `main`. Only Cloudflare builds previews:

- Both hosts serve `out/` with clean URLs. English files are written directly at the root.
- Keep redirects in `public/_redirects` (Cloudflare) and `vercel.json` in sync. Only Vercel and the Vite dev server support the old `/?lang=ja` query redirects.
- The editor owns `/assets/`. Use `/landing-assets/` for hashed files and keep the immutable cache headers in `public/_headers` and `vercel.json` aligned with Vite.
- The route in `wrangler.jsonc` gets everything that the Workers `signal-app` (signal repository) and `signal-community` have no route for, so a new page needs no route.
- `.github/workflows/deploy.yml` deploys `main` to production and pull requests to previews, and builds every hour to update the songs. It does nothing until the repository has the variable `CLOUDFLARE_ACCOUNT_ID` and the secret `CLOUDFLARE_API_TOKEN` (Cloudflare's token template "Edit Cloudflare Workers"). GitHub stops the hourly builds after 60 days without a commit; turn them on again under Actions.

### Internationalization System

Every language has addresses of its own: English at `/`, `/support`, `/privacy`, `/terms` and `/ai`, the others below `/ja`, `/fr`, `/zh-hans` and `/zh-hant`. Rules that follow from the [guidance of Google](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites):

- The address alone decides the language. The server never looks at the language of the browser, and nobody is redirected because of it. `LanguageSuggestion` offers the other language with a link.
- Each page has itself as its canonical address and names all versions with hreflang. English is also `x-default`. hreflang must not point to an address that redirects.
- A page that is not translated points to the English one. Now that is the privacy policy in Chinese, and the terms and `/ai` in French and Chinese.
- Redirect `/en` and `/en/*` to their public addresses without the prefix.

`<Localized name="key" />` shows a string of `localization.ts`. A new language needs its strings, entries in `languages.ts` and `showLanguageSuggestion.ts`, and forwarding rules in the signal repository's `vercel.json`. Include an exact root rule alongside the wildcard to avoid a redirect loop.

### Key Features

- Landing page for Signal MIDI Editor with hero section, published songs, features list, and sponsor information
- Multi-language support (English, French, Japanese, Simplified Chinese, Traditional Chinese)
- External integrations: Google Analytics, Carbon Ads, GitHub Sponsors
- Links to app stores (Mac App Store, Microsoft Store) and social platforms
- Privacy policy, terms and support pages, and a guide for the app in ChatGPT and Claude
- Responsive design for desktop, tablet and phone
