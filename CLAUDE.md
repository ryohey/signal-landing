# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start the development server on http://localhost:3000
- `npm run build` - Build the production application
- `npm run start` - Start the production server
- `npm run lint` - Run Next.js linting

## Project Architecture

This is a Next.js 16 application for the Signal MIDI Editor landing page. The project uses:

- **Next.js App Router** (`src/app/`) - Modern Next.js routing with React Server Components
- **Tailwind CSS v4** - Utility-first CSS framework with custom theme configuration
- **Internationalization** - Multi-language support with custom localization system

### Key Directories

- `src/app/` - Next.js app router pages and layouts
  - `layout.tsx` - Root layout with Google Analytics and multilingual meta tags
  - `page.tsx` - Main landing page with hero, published songs, features, sponsor and support sections
  - `privacy/` - Privacy policy page with localized content
  - `support/` - Support page
- `src/components/` - Reusable React components
  - `FeatureList/` - Product features display
  - `Footer/` - Site footer
  - `Navigation/` - Header navigation with logo and social links
  - `Localized.tsx` - Internationalization helper component
  - `PianoRoll/` - The song that scrolls under the hero, drawn on a canvas in the browser
  - `SongTracks/` - Published songs as tracks that can be played. The server draws the notes
  - `PageHeader/` - The top of the privacy and support pages
- `src/songs/` - The songs that people published with signal
  - `featured.ts` - Which songs are on the page, picked by hand
  - `loadFeaturedSongs.ts` - Reads them from the API of [signal-backend](https://github.com/ryohey/signal-backend) (`NEXT_PUBLIC_SIGNAL_API_URL` points it somewhere else)
  - `readNotes.ts` - Reads the notes of a MIDI file
- `src/player/` - Plays songs in the page
  - `playback.ts` - What is playing, shared by the piano roll and the tracks
  - `SongPlayer.ts` - The audio engine ([spessasynth_lib](https://github.com/spessasus/spessasynth_lib))
- `src/l18n/` - Localization system
  - `localization.ts` - Translation strings for en, fr, ja, zh-Hans, zh-Hant
  - `useLocalization.ts` - React hook for accessing translations

### Styling Architecture

The project uses Tailwind CSS v4 for styling:
- Custom theme colors defined in `@theme` directive in `globals.css`
- Responsive design with Tailwind's responsive prefixes (e.g., `max-md:`, `lg:`)
- Reusable React components with Tailwind classes for styling
- Custom CSS variables for brand colors (primary, background, text colors)

### Published songs

The page is static and built again at most every ten minutes, with the songs in it, so visitors never wait for the API. When the API fails, Next.js keeps the page it has. When it fails during a deployment, the section with the songs is left out and the piano roll shows a pattern of its own, until the page is built again.

Sound is off until somebody asks for it. The audio engine, the SoundFont (10 MB) and the MIDI file are loaded with the first click, never before. A song that plays for five seconds is counted as a play, like on the community pages.

`https://signalmidi.app` forwards only some paths to this app (`vercel.json` in the signal repository), so a new page or route needs an entry there. `/edit`, `/home` and `/songs/*` belong to other apps, and links to them only work on `signalmidi.app`.

### Internationalization System

Custom i18n implementation:
- `LocalizationContext` provides language context throughout the app
- `<Localized name="key" />` component renders translated strings
- Translation keys stored in `localization.ts` with support for 5 languages
- SEO-optimized with hrefLang meta tags for each supported language

### Key Features

- Landing page for Signal MIDI Editor with hero section, published songs, features list, and sponsor information
- Multi-language support (English, French, Japanese, Simplified Chinese, Traditional Chinese)
- External integrations: Google Analytics, Carbon Ads, GitHub Sponsors
- Links to app stores (Mac App Store, Microsoft Store) and social platforms
- Privacy policy and support pages
- Responsive design for desktop, tablet and phone
