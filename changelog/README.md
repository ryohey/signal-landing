# Desktop history before GitHub Releases

`desktop-history.json` holds the reviewed, localized notes for editions that
shipped before the first GitHub Release. The static build appends these groups
in publication order and prefers a published GitHub Release with the same ID.
New versions come from GitHub automatically. There is no recurring export or
store scraping. Nothing in this file is submitted to a store.

## Evidence and boundaries

- The maintainer supplied six [Mac App Store](https://apps.apple.com/us/app/signal-midi-editor/id6499489458)
  release timestamps. Keep the +09:00 offset and render the calendar day in
  Japan across all site languages. Converting the four early-morning releases
  to UTC would move them to the previous day. The first release on 2024-06-02
  was 1.0.0 and numbering restarted at 0.1.0. The original Mac-specific ID
  leaves room for a future GitHub v1.0.0. Published entry IDs are permanent
  URL components. Always read the release date from the group.
  The store descriptions supply the changes through 0.4.0. The corresponding
  version changes are [0.1](https://github.com/ryohey/signal/commit/96584561),
  [0.2](https://github.com/ryohey/signal/commit/fb1ea0a5),
  [0.3](https://github.com/ryohey/signal/commit/1775fced) and
  [0.4](https://github.com/ryohey/signal/commit/af4d0169).
- The [Microsoft Store listing](https://apps.microsoft.com/detail/9ntlrjsl8szc)
  establishes the first Windows release on 2024-10-03. It provides no complete
  sequence of versions. The launch therefore has its own ID and no inferred
  version number. Windows updates shipped around the corresponding Mac
  updates. The store label identifies whose release date is shown.
- [v0.5.0](https://github.com/ryohey/signal/tree/v0.5.0) reached the Mac App
  Store on 2026-12-30. The tagged commit dated 2026-12-24 establishes the
  scope of changes. The release group covers changes verified in the
  [tagged source](https://github.com/ryohey/signal/compare/af4d0169...v0.5.0),
  including [desktop file and menu behavior](https://github.com/ryohey/signal/tree/v0.5.0/feature-map/desktop)
  and [SoundFont selection](https://github.com/ryohey/signal/commit/fbcca0e6).
  Store approval dates can differ.

## Static delivery

The build writes one HTML file per list, week, version and entry in every
language. Normal links work without JavaScript. The changelog snapshot and
the renderer stay outside the deployed directory. The sitemap contains the
public URLs, including the English pages at the root.

Run `npm test` to check order, IDs, locales and merging. After a build,
`node scripts/check-build.mjs` checks that the snapshot is covered by the
sitemap and its URLs resolve to static files with canonical links.
