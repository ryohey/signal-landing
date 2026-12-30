import { build } from "vite"
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname } from "node:path"

// Keep the server renderer outside the static directory.
await build()
await build({
  publicDir: false,
  build: {
    ssr: "src/render.tsx",
    outDir: ".ssg",
    emitAssets: true,
    rolldownOptions: { output: { chunkFileNames: "chunks/[name]-[hash].js" } },
  },
})
cpSync(".ssg/landing-assets", "out/landing-assets", { recursive: true })
const { routes, render, sitemap } = await import("../.ssg/render.js")
const template = readFileSync("out/index.html", "utf8")
for (const [path, route] of routes) {
  const file = path === "/" ? "out/index.html" : "out" + path + ".html"
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, await render(template, route))
}
writeFileSync("out/sitemap-landing.xml", sitemap())
console.log("Generated", routes.size, "static pages")
