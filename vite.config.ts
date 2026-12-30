import { defineConfig, loadEnv } from "vite"
import react from "@vitejs/plugin-react"
import { readFileSync } from "node:fs"

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), [
    "VITE_",
    "NEXT_PUBLIC_SIGNAL_API_URL",
  ])
  return {
    appType: "custom",
    define: {
      "import.meta.env.VITE_SIGNAL_API_URL":
        JSON.stringify(
          env.VITE_SIGNAL_API_URL ?? env.NEXT_PUBLIC_SIGNAL_API_URL,
        ) ?? "undefined",
    },
    build: {
      assetsDir: "landing-assets",
      outDir: "out",
      assetsInlineLimit: 0,
      reportCompressedSize: false,
    },
    plugins: [
      react(),
      {
        name: "landing-pages",
        configureServer(server) {
          return () =>
            server.middlewares.use(async (req, res, next) => {
              try {
                const url = new URL(req.url ?? "/", "http://localhost")
                const path = url.pathname
                if (/^\/en(\/|$)/.test(path)) {
                  const target = path.slice(3).replace(/^\/+/, "")
                  res
                    .writeHead(308, { Location: "/" + target + url.search })
                    .end()
                  return
                }
                const lang = url.searchParams.get("lang")
                if (
                  path === "/" &&
                  lang &&
                  ["ja", "fr", "zh", "zh-Hans", "zh-Hant"].includes(lang)
                ) {
                  res
                    .writeHead(308, {
                      Location:
                        lang === "zh" ? "/zh-hans" : "/" + lang.toLowerCase(),
                    })
                    .end()
                  return
                }
                const site = await server.ssrLoadModule("/src/render.tsx")
                if (path === "/sitemap-landing.xml") {
                  res.setHeader("Content-Type", "application/xml")
                  res.end(site.sitemap())
                  return
                }
                const route = site.routes.get(path)
                if (!route) return next()
                const template = await server.transformIndexHtml(
                  path,
                  readFileSync("index.html", "utf8"),
                )
                res.setHeader("Content-Type", "text/html; charset=utf-8")
                res.end(await site.render(template, route))
              } catch (error) {
                next(error)
              }
            })
        },
      },
    ],
  }
})
