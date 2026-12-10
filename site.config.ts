import { defineSiteConfig } from "@redrockswebdevelopment/astro-helmet/schema/site-config"

export const siteConfig = defineSiteConfig({
  name: "Andrew Kepson",
  origin: "https://andrewkepson.com",
  description:
    "Andrew Kepson — software engineer, automation architect, and writer exploring TypeScript, Astro, headless WordPress, and thoughtful web systems.",
  inLanguage: "en-US",
  metadata: {
    backgroundColor: "#fafaf9",
    favicon: "/favicon.ico",
    locale: "en_US",
    sitemap: "/sitemap-index.xml",
    themeColor: "#3c4858",
    titleTemplate: "%s — Andrew Kepson",
  },
  organization: {
    name: "Andrew Kepson",
    url: "https://andrewkepson.com",
  },
})
