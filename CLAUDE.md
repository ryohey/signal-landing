# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start the development server on http://localhost:3000
- `npm run build` - Build the production application
- `npm run start` - Start the production server (needs a build with `VERCEL=1`)
- `npm run preview` - Serve a build like Cloudflare does
- `npm run lint` - Run Next.js linting

## Project Architecture

This is a Next.js 16 application for the Signal MIDI Editor landing page. The project uses:

- **Next.js App Router** (`src/app/`) - Modern Next.js routing with React Server Components
- **Tailwind CSS v4** - Utility-first CSS framework with custom theme configuration
- **Internationalization** - One address per language, built as static pages from a table of strings

### Key Directories

- `src/app/[lang]/` - Next.js app router pages and layouts, built once per language
  - `layout.tsx` - Root layout with Google Analytics and multilingual meta tags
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
  - `loadFeaturedSongs.ts` - Reads them from the API of [signal-backend](https://github.com/ryohey/signal-backend) (`NEXT_PUBLIC_SIGNAL_API_URL` points it somewhere else)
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

The page is static and built again at most every ten minutes, with the songs in it, so visitors never wait for the API (on Cloudflare every hour). When the API fails, Next.js keeps the page it has. When it fails during a deployment, the section with the songs is left out and the piano roll shows a pattern of its own, until the page is built again.

Sound is off until somebody asks for it. The audio engine, the SoundFont (10 MB) and the MIDI file are loaded with the first click, never before. A song that plays for five seconds is counted as a play, like on the community pages.

`https://signalmidi.app` forwards only some paths to this app (`vercel.json` in the signal repository), so while Vercel is the fallback, a new page or route needs an entry there. `/edit`, `/home` and `/songs/*` belong to other apps, and links to them only work on `signalmidi.app`.

### Hosting

signalmidi.app is on Cloudflare Workers. Vercel stays ready to take over for some time, so both build this repository:

- On Vercel, `next.config.mjs` has the rewrites and redirects.
- For Cloudflare, `next build` writes files to `out/` (`output: "export"`), and `public/_redirects` does the same as `next.config.mjs`. Change both together. `_redirects` cannot see queries, so the old `/?lang=ja` links show the English page.
- The route in `wrangler.jsonc` gets everything that the Workers `signal-app` (signal repository) and `signal-community` have no route for, so a new page needs no route.
- `.github/workflows/deploy.yml` deploys `main` to production and pull requests to previews, and builds every hour to update the songs. It does nothing until the repository has the variable `CLOUDFLARE_ACCOUNT_ID` and the secret `CLOUDFLARE_API_TOKEN` (Cloudflare's token template "Edit Cloudflare Workers"). GitHub stops the hourly builds after 60 days without a commit; turn them on again under Actions.

### Internationalization System

Every language has addresses of its own: English at `/`, `/support`, `/privacy`, `/terms` and `/ai`, the others below `/ja`, `/fr`, `/zh-hans` and `/zh-hant`. Rules that follow from the [guidance of Google](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites):

- The address alone decides the language. The server never looks at the language of the browser, and nobody is redirected because of it. `LanguageSuggestion` offers the other language with a link.
- Each page has itself as its canonical address and names all versions with hreflang. English is also `x-default`. hreflang must not point to an address that redirects.
- A page that is not translated points to the English one. Now that is the privacy policy in Chinese, and the terms and `/ai` in French and Chinese.
- `next.config.mjs` shows `/en` at `/`, redirects `/en` to `/`, and redirects the old `/?lang=ja` links.

`<Localized name="key" />` shows a string of `localization.ts`. A new language needs its strings, an entry in each table of `languages.ts` and `LanguageSuggestion.tsx`, a route in `wrangler.jsonc`, and entries in `vercel.json` and `hosting/src/routes.ts` of the signal repository. In `vercel.json`, `/ja` needs a rule of its own beside `/ja/:path*`: Vercel turns the latter into `/ja/` with a slash, which Next.js redirects to `/ja`, without end.

### Key Features

- Landing page for Signal MIDI Editor with hero section, published songs, features list, and sponsor information
- Multi-language support (English, French, Japanese, Simplified Chinese, Traditional Chinese)
- External integrations: Google Analytics, Carbon Ads, GitHub Sponsors
- Links to app stores (Mac App Store, Microsoft Store) and social platforms
- Privacy policy, terms and support pages, and a guide for the app in ChatGPT and Claude
- Responsive design for desktop, tablet and phone
