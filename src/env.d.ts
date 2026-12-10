/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface Window {
  Alpine: import("alpinejs").Alpine
}

declare module "slugger" {
  export default function slugger(
    value: string,
    options?: {
      replacement?: string
      decode?: boolean
      maintainCase?: boolean
    },
  ): string
}

declare module "@pagefind/default-ui" {
  export interface PagefindUIOptions {
    element: string | HTMLElement
    bundlePath?: string
    showSubResults?: boolean
    showImages?: boolean
    [key: string]: unknown
  }

  export class PagefindUI {
    constructor(options: PagefindUIOptions)
  }
}
