# Desktop history before GitHub Releases

`desktop-history.json` holds the reviewed, localized notes for editions that
shipped before the first GitHub Release. The static build appends these groups
in publication order and prefers a published GitHub Release with the same ID.
New versions come from GitHub automatically. There is no recurring export or
store scraping. Nothing in this file is submitted to a store.

## Evidence and boundaries

- The [Mac App Store version history](https://apps.apple.com/us/app/signal-midi-editor/id6499489458)
  lists 1.0.0 on 2024-06-01, then 0.1.0, 0.2.0, 0.3.0 and 0.4.0. The first
  edition has a Mac-specific ID to leave room for a future GitHub v1.0.0.
  The store descriptions supply the changes through 0.4.0. The corresponding
  version changes are [0.1](https://github.com/ryohey/signal/commit/96584561),
  [0.2](https://github.com/ryohey/signal/commit/fb1ea0a5),
  [0.3](https://github.com/ryohey/signal/commit/1775fced) and
  [0.4](https://github.com/ryohey/signal/commit/af4d0169).
- The [Microsoft Store listing](https://apps.microsoft.com/detail/9ntlrjsl8szc)
  establishes the first Windows release on 2024-10-03. It provides no complete
  sequence of versions. The launch therefore has its own ID and no inferred
  version number. Mac releases are labeled macOS.
- For [v0.5.0](https://github.com/ryohey/signal/tree/v0.5.0), the GitHub
  date is the tagged commit's UTC date, 2026-12-24. Apple lists the update
  on 2026-12-30. The release group covers changes verified in the
  [tagged source](https://github.com/ryohey/signal/compare/af4d0169...v0.5.0),
  including [desktop file and menu behavior](https://github.com/ryohey/signal/tree/v0.5.0/feature-map/desktop)
  and [SoundFont selection](https://github.com/ryohey/signal/commit/fbcca0e6).
  Store approval dates can differ.

## Static delivery

The site links to changelog pages using normal HTML anchors. Next.js includes
the initial data in each HTML file. `public/.assetsignore` excludes the extra
per-segment navigation files under changelog routes from Cloudflare uploads.
This keeps the five-language export within the free plan's asset limit.
Revisit this rule if these routes adopt client-side navigation.

Run `node scripts/changelog.test.mjs` to check order, IDs, locales and merging.
