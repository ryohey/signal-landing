# signal landing site

[signalmidi.app](https://signalmidi.app) is built with Vite 8, React 19 and Tailwind CSS. The landing site exports HTML for five languages, including every Web and desktop changelog entry.

## Development

Use Node 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Both development and production builds read the public changelog feed and GitHub Releases at startup. Set `VITE_SIGNAL_API_URL` to use a local signal-backend for featured songs.

## Verify and preview

```sh
npm test
npm run build
node scripts/check-build.mjs
npm run preview
```

The build type-checks the project, takes a changelog snapshot, and runs Vite for the browser and the build-time renderer. Only `out/` is deployed. The preview uses Wrangler to exercise clean URLs, redirects, caching and the 404 page. The editor and community sections live in other repositories.

## How pages are generated

- `src/render.tsx` maps public paths to React pages. The Vite development server and `scripts/build.mjs` use the same renderer.
- `src/client.ts` offers the browser's preferred language. Only the home page loads React to hydrate the piano roll and song controls. Audio loads on demand.
- `scripts/changelog.mjs` groups Web entries for display and combines desktop releases with the [store history](changelog/README.md).
- `/landing-assets/` contains hashed JS, CSS, fonts and images. The editor owns `/assets/` on the shared domain.

For pull requests from this repository, GitHub Actions posts a Cloudflare preview link on the PR. Each successful push updates the same preview and comment. Forks have no access to the deployment token.

GitHub Actions updates production on main and hourly. CI sets `REQUIRE_SONGS=true` to keep the last deployment if the music API fails. Vercel also serves the static export as a fallback.
