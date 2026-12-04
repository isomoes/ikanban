import { sentryVitePlugin } from "@sentry/vite-plugin"
import { createRequire } from "node:module"
import { basename, dirname } from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig, normalizePath } from "vite"
import { viteStaticCopy } from "vite-plugin-static-copy"
import appPlugin, { channel } from "./vite.js"
import { icons } from "./vite.icons.ts"
import { serviceWorker } from "./vite.pwa.ts"

const require = createRequire(import.meta.url)
const pdfjs = normalizePath(dirname(require.resolve("pdfjs-dist/package.json")))

const sentry =
  process.env.SENTRY_AUTH_TOKEN && process.env.SENTRY_ORG && process.env.SENTRY_PROJECT
    ? sentryVitePlugin({
        authToken: process.env.SENTRY_AUTH_TOKEN,
        org: process.env.SENTRY_ORG,
        project: process.env.SENTRY_PROJECT,
        telemetry: false,
        release: {
          name: process.env.SENTRY_RELEASE ?? process.env.VITE_SENTRY_RELEASE,
        },
        sourcemaps: {
          assets: "./dist/**",
          filesToDeleteAfterUpload: "./dist/**/*.map",
        },
      })
    : false

export default defineConfig({
  base: "/ikanban/",
  plugins: [
    appPlugin,
    viteStaticCopy({
      targets: ["cmaps", "iccs", "standard_fonts", "wasm", "legacy/web/images"].map((directory) => ({
        src: `${pdfjs}/${directory}/*`,
        dest: `assets/pdfjs/${basename(directory)}`,
        rename: { stripBase: true },
      })),
    }),
    icons(channel),
    {
      name: "ikanban:pages-fallback",
      enforce: "post",
      generateBundle(_options, bundle) {
        const index = bundle["index.html"]
        if (index?.type !== "asset") throw new Error("Missing Pages entry point")
        this.emitFile({ type: "asset", fileName: "404.html", source: index.source })
        this.emitFile({ type: "asset", fileName: ".nojekyll", source: "" })
      },
    },
    serviceWorker(fileURLToPath(new URL("./dist", import.meta.url))),
    sentry,
  ],
  server: {
    host: "0.0.0.0",
    allowedHosts: true,
    port: 3000,
  },
  build: {
    assetsDir: "_assets",
    target: "esnext",
    sourcemap: true,
  },
})
