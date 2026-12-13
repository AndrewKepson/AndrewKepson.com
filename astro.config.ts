import { fileURLToPath } from "node:url"
import alpinejs from "@astrojs/alpinejs"
import sitemap from "@astrojs/sitemap"
import { redRocksGpc } from "@redrockswebdevelopment/astro-gpc-compliance/integration"
import { immutableAssetHeaders } from "@redrockswebdevelopment/astro-toolkit/astro/immutable-headers"
import { designMdWatch } from "@redrockswebdevelopment/astro-toolkit/vite/design-md-watch"
import { defineConfig } from "astro/config"
import pagefind from "astro-pagefind"
import { siteConfig } from "./site.config.js"
import { styleEngine } from "./style.config.js"

export default defineConfig({
  compressHTML: true,
  image: {
    domains: ["headless.andrewkepson.com"],
  },
  integrations: [
    ...styleEngine.integrations,
    sitemap(),
    alpinejs({ entrypoint: "/src/scripts/alpine.ts" }),
    pagefind({
      indexConfig: {
        rootSelector: "[data-pagefind-body]",
      },
    }),
    immutableAssetHeaders(),
    redRocksGpc({ wellKnownLastUpdate: "2026-12-13" }),
  ],
  output: "static",
  prefetch: true,
  redirects: {
    "/blog/create-headless-wordpress-source-gatsby-wordpress-api/":
      "/blog/headless-wordpress/create-headless-wordpress-source-gatsby-wordpress-api/",
    "/blog/how-and-why-nike-is-using-blockchain/":
      "/blog/blockchain/how-and-why-nike-is-using-blockchain/",
    "/development/": "/projects/",
  },
  site: siteConfig.origin,
  trailingSlash: "always",
  vite: {
    plugins: [designMdWatch(), ...styleEngine.vitePlugins],
    resolve: {
      alias: {
        "@icons": fileURLToPath(new URL("./src/assets/icons", import.meta.url)),
      },
    },
  },
})
