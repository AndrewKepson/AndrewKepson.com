import * as cheerio from "cheerio"

import type { AnyNode, Element as CheerioElement } from "domhandler"
import type { ThemeVariant } from "../types"
import { type ParsedNode, WP_BLOCK_CLASSES } from "./types"

type GalleryImage = NonNullable<ParsedNode["gallery"]>["images"][number]
type NodeWithAttribs = AnyNode & {
  attribs?: Record<string, string | undefined>
}

function deriveAltFallback(src: string, captionText?: string): string {
  const cleanCaption = captionText?.replace(/\s+/g, " ").trim()
  if (cleanCaption) {
    return cleanCaption
  }
  const filename = src.split("/").pop()?.split("?")[0] ?? ""
  const base = filename
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/-\d+x\d+$/i, "")
    .replace(/[-_]+/g, " ")
    .trim()
  if (!base) {
    return "Article illustration"
  }
  return base.charAt(0).toUpperCase() + base.slice(1)
}

function parseDimension(value?: string | null): number | undefined {
  if (!value) {
    return undefined
  }
  const parsed = Number.parseInt(value, 10)
  return Number.isFinite(parsed) ? parsed : undefined
}

function parseLoadingAttr(value?: string | null): "lazy" | "eager" | undefined {
  return value === "lazy" || value === "eager" ? value : undefined
}

function parseDecodingAttr(value?: string | null): "async" | "sync" | undefined {
  return value === "async" || value === "sync" ? value : undefined
}

function hasAttribs(node?: AnyNode | null): node is NodeWithAttribs {
  if (!node) {
    return false
  }

  return typeof (node as NodeWithAttribs).attribs === "object"
}

function cloneAttributes(node?: AnyNode | null): Record<string, string> | undefined {
  if (!hasAttribs(node) || !node.attribs) {
    return undefined
  }

  const entries = Object.entries(node.attribs ?? {}).filter(
    (entry): entry is [string, string] => typeof entry[1] === "string",
  )
  if (entries.length === 0) {
    return undefined
  }

  return entries.reduce(
    (acc, [key, attrValue]) => {
      acc[key] = attrValue
      return acc
    },
    {} as Record<string, string>,
  )
}

const THEME_VARIANTS: ThemeVariant[] = [
  "primary",
  "secondary",
  "tertiary",
  "quaternary",
  "offwhite",
  "ink",
]

const LANGUAGE_ALIASES: Record<string, string> = {
  js: "javascript",
  cjs: "javascript",
  mjs: "javascript",
  ts: "typescript",
  jsx: "tsx",
  tsx: "tsx",
  sh: "bash",
  bash: "bash",
  shell: "bash",
  py: "python",
  ps: "powershell",
  ps1: "powershell",
  powershell: "powershell",
  yml: "yaml",
  yaml: "yaml",
  jsonc: "json",
  json5: "json",
  css: "css",
  scss: "scss",
  sass: "scss",
  cs: "csharp",
  "c#": "csharp",
  "f#": "fsharp",
  cpp: "cpp",
  c: "c",
  objc: "objective-c",
  "objective-c": "objective-c",
  html: "html",
  xml: "xml",
  md: "markdown",
  markdown: "markdown",
  svelte: "svelte",
  vue: "vue",
}

const KNOWN_LANGUAGE_TOKENS = Array.from(
  new Set([...Object.keys(LANGUAGE_ALIASES), ...Object.values(LANGUAGE_ALIASES)]),
)

function parseThemeVariant(value?: string | null): ThemeVariant | undefined {
  const normalized = value?.trim().toLowerCase() as ThemeVariant | undefined
  if (!normalized) {
    return undefined
  }

  return THEME_VARIANTS.includes(normalized) ? normalized : undefined
}

function parseVariantFromClass(classAttr?: string | null): ThemeVariant | undefined {
  if (!classAttr?.trim()) {
    return undefined
  }

  const tokens = classAttr.split(/\s+/)
  for (const token of tokens) {
    const match = token.match(/(?:variant|button)-([a-z0-9-]+)/i)
    if (!match) {
      continue
    }
    const candidate = match[1].toLowerCase() as ThemeVariant
    if (THEME_VARIANTS.includes(candidate)) {
      return candidate
    }
  }

  return undefined
}

function normalizeLanguage(lang?: string | null): string | undefined {
  if (!lang) {
    return undefined
  }

  const normalized = lang.trim().toLowerCase()
  if (!normalized) {
    return undefined
  }

  return LANGUAGE_ALIASES[normalized] ?? normalized
}

function inferLanguageFromTitle(title?: string | null): string | undefined {
  if (!title) {
    return undefined
  }

  const trimmed = title.trim()
  if (!trimmed) {
    return undefined
  }

  const extensionMatch = trimmed.match(/\.([a-z0-9+#]+)(?:\s|$)/i)
  if (extensionMatch?.[1]) {
    const normalized = normalizeLanguage(extensionMatch[1])
    if (normalized) {
      return normalized
    }
  }

  const lowerTitle = trimmed.toLowerCase()
  for (const token of KNOWN_LANGUAGE_TOKENS) {
    if (lowerTitle.includes(token)) {
      const normalized = normalizeLanguage(token)
      if (normalized) {
        return normalized
      }
    }
  }

  return undefined
}

function extractLanguageFromClasses(classAttr?: string | null): string | undefined {
  if (!classAttr) {
    return undefined
  }

  for (const token of classAttr.split(/\s+/)) {
    const lower = token.toLowerCase()
    const classMatch = lower.match(/^(?:language|lang|brush)-([a-z0-9+#]+)/)
    if (classMatch?.[1]) {
      const normalized = normalizeLanguage(classMatch[1])
      if (normalized) {
        return normalized
      }
    }

    const alias = LANGUAGE_ALIASES[lower]
    if (alias) {
      return alias
    }
  }

  return undefined
}

function extractLanguageFromNode($element: cheerio.Cheerio<any>): string | undefined {
  const attrsToCheck = ["data-language", "data-lang", "data-code-language", "data-language-code"]

  for (const attr of attrsToCheck) {
    const value = normalizeLanguage($element.attr(attr))
    if (value) {
      return value
    }
  }

  const ariaLabel = $element.attr("aria-label")
  if (ariaLabel) {
    const match = ariaLabel.match(/code\s+language:\s*([a-z0-9+#]+)/i)
    if (match?.[1]) {
      const normalized = normalizeLanguage(match[1])
      if (normalized) {
        return normalized
      }
    }
  }

  const classLanguage = extractLanguageFromClasses($element.attr("class"))
  if (classLanguage) {
    return classLanguage
  }

  const dataAttributeLanguage = $element.attr("data-language")
  if (dataAttributeLanguage) {
    const normalized = normalizeLanguage(dataAttributeLanguage)
    if (normalized) {
      return normalized
    }
  }

  return undefined
}

function extractLanguage($element: cheerio.Cheerio<any>): string | undefined {
  let current = $element
  for (let depth = 0; depth < 4 && current.length > 0; depth += 1) {
    const language = extractLanguageFromNode(current)
    if (language) {
      return language
    }

    current = current.parent()
  }

  return undefined
}

export function processWpButtonBlock($: cheerio.CheerioAPI, el: unknown): ParsedNode {
  const $button = $(el as any)
  const text = $button.text().trim()
  const variant =
    parseThemeVariant($button.attr("data-variant")) ?? parseVariantFromClass($button.attr("class"))

  return {
    type: "button",
    html: $.html(el as any),
    button: {
      text,
      href: $button.attr("href") ?? undefined,
      id: $button.attr("id")?.trim() || undefined,
      variant,
    },
  }
}

export function processWpCodeSnippetBlock($: cheerio.CheerioAPI, el: unknown): ParsedNode | null {
  const $block = $(el as any)
  const $figure = $block.find("figure").first()
  const $scope = $figure.length ? $figure : $block
  const $code = $scope.find("pre code").first()

  if ($code.length === 0) {
    return null
  }

  const rawHtml = $code.html() ?? ""
  const codeText = cheerio.load(`<div>${rawHtml}</div>`)("div").text().trim()

  const title = $figure.find("span").first().text().trim() || undefined
  const caption = $figure.find("figcaption").first().text().trim() || undefined

  const language =
    extractLanguage($code) ??
    extractLanguage($scope) ??
    extractLanguage($block) ??
    inferLanguageFromTitle(title)

  return {
    type: "code-snippet",
    html: $.html(el as any),
    codeSnippet: {
      title,
      code: codeText,
      caption,
      language,
    },
  }
}

function inferLanguageFromCode(code: string): string | undefined {
  const trimmed = code.trim()
  if (!trimmed) {
    return undefined
  }
  if (/^---\s*\n[\s\S]*?\n---/.test(trimmed)) {
    return "astro"
  }
  if (/^(?:query|mutation|fragment)\s+\w*/m.test(trimmed) && /\{[\s\S]*\}/.test(trimmed)) {
    return "graphql"
  }
  if (/^\s*[[{][\s\S]*"[^"]+"\s*:/.test(trimmed)) {
    return "json"
  }
  if (/^(?:npm|pnpm|yarn|npx|git|curl|brew|astro)\s+/m.test(trimmed)) {
    return "bash"
  }
  if (
    /(?:^|\n)\s*(?:import\s+.+\s+from|export\s+(?:default|const|async|function|interface|type)|interface\s+\w+|type\s+\w+\s*=)/.test(
      trimmed,
    )
  ) {
    return "typescript"
  }
  if (
    /(?:^|\n)\s*(?:const|let|var|function|async\s+function|document\.|window\.|console\.)/.test(
      trimmed,
    )
  ) {
    return "javascript"
  }
  if (/<\/?[a-z][\w-]*[\s>]/i.test(trimmed)) {
    return "html"
  }
  if (/[.#@:a-z][\w-]*\s*\{[\s\S]*?:[\s\S]*?;\s*\}/i.test(trimmed)) {
    return "css"
  }
  return undefined
}

export function processWpCodeBlock($: cheerio.CheerioAPI, el: unknown): ParsedNode {
  const codeEl = $(el as any)
    .find("code")
    .first()

  // remove highlighting spans and decode entities
  const rawHtml = codeEl.html() ?? ""
  const cleanText = cheerio.load(`<div>${rawHtml}</div>`)("div").text()
  const trimmedCode = cleanText.trim()

  const normalizedLanguage =
    extractLanguage(codeEl) ??
    extractLanguage($(el as any)) ??
    inferLanguageFromTitle($(el as any).attr("title")) ??
    inferLanguageFromTitle(codeEl.attr("title")) ??
    inferLanguageFromCode(trimmedCode)

  return {
    type: "code",
    html: $.html(el as any),
    code: trimmedCode,
    codeLanguage: normalizedLanguage,
  }
}

function parseWpChildren($: cheerio.CheerioAPI, collection: cheerio.Cheerio<any>): ParsedNode[] {
  const nodes: ParsedNode[] = []

  collection.each((_, child) => {
    if (!child || (child as CheerioElement).type !== "tag") {
      return
    }

    const parsed = parseWpElement($, child as CheerioElement)
    if (parsed) {
      nodes.push(parsed)
    }
  })

  return nodes
}

export function processWpCenteredContentBlock(
  $: cheerio.CheerioAPI,
  el: unknown,
): ParsedNode | null {
  const $section = $(el as any)
  const containerEl = $section.get(0)
  if (!containerEl) {
    return null
  }

  const contentWrapper = $section.find(".block-content").first()
  const contentNodes = parseWpChildren(
    $,
    contentWrapper.length ? contentWrapper.children() : $section.children(),
  )
  const variant =
    parseThemeVariant($section.attr("data-variant")) ??
    parseVariantFromClass($section.attr("class"))

  return {
    type: "centered-content",
    html: $.html(el as any),
    centeredContent: {
      id: $section.attr("id")?.trim() || undefined,
      variant,
      content: contentNodes,
    },
  }
}

export function processWpBlockquote($: cheerio.CheerioAPI, el: unknown): ParsedNode | null {
  const $blockquote = $(el as any)
  const contentWrapper = $blockquote.find(".block-content").first()
  const citationText = $blockquote.find("cite").first().text().trim() || undefined

  const contentCollection = contentWrapper.length
    ? contentWrapper.children()
    : $blockquote.children().filter((_, node) => node.tagName !== "cite")

  const quoteNodes = parseWpChildren(
    $,
    contentCollection.filter((_, node) => (node as CheerioElement).type === "tag"),
  )

  return {
    type: "blockquote",
    html: $.html(el as any),
    blockquote: {
      id: $blockquote.attr("id")?.trim() || undefined,
      citation: citationText,
      content: quoteNodes,
    },
  }
}

export function processWpGalleryBlock($: cheerio.CheerioAPI, el: unknown): ParsedNode | null {
  const $gallery = $(el as any)
  const containerEl = $gallery.get(0)
  const containerClass = containerEl?.attribs?.class ?? undefined
  let containerAttributes = cloneAttributes(containerEl)
  if (containerAttributes?.class) {
    delete containerAttributes.class
  }
  if (containerAttributes && Object.keys(containerAttributes).length === 0) {
    containerAttributes = undefined
  }

  const images: GalleryImage[] = []
  const nestedFigures = $gallery.find(`.${WP_BLOCK_CLASSES.IMAGE}`).toArray()

  if (nestedFigures.length > 0) {
    for (const figureEl of nestedFigures) {
      const $figure = $(figureEl)
      const $img = $figure.find("img").first()
      if ($img.length === 0) {
        continue
      }

      const src = $img.attr("src")?.trim()
      if (!src) {
        continue
      }

      const linkEl = $img.parent("a").first()
      const captionEl = $figure.find("figcaption").first()
      let wrapperAttributes = cloneAttributes($figure.get(0))
      if (wrapperAttributes?.class) {
        delete wrapperAttributes.class
      }
      if (wrapperAttributes && Object.keys(wrapperAttributes).length === 0) {
        wrapperAttributes = undefined
      }
      let linkAttributes = linkEl.length ? cloneAttributes(linkEl.get(0)) : undefined
      if (linkAttributes?.href) {
        delete linkAttributes.href
      }
      if (linkAttributes && Object.keys(linkAttributes).length === 0) {
        linkAttributes = undefined
      }

      images.push({
        src,
        alt: $img.attr("alt") ?? "",
        width: parseDimension($img.attr("width")),
        height: parseDimension($img.attr("height")),
        loading: parseLoadingAttr($img.attr("loading")),
        decoding: parseDecodingAttr($img.attr("decoding")),
        class: $img.attr("class") ?? undefined,
        sizes: $img.attr("sizes") ?? undefined,
        wrapperClass: $figure.attr("class") ?? undefined,
        wrapperAttributes,
        captionHtml: captionEl.length ? captionEl.html()?.trim() || undefined : undefined,
        linkHref: linkEl.length ? (linkEl.attr("href") ?? undefined) : undefined,
        linkAttributes,
      })
    }
  } else {
    $gallery.find("img").each((_, imgEl) => {
      const $img = $(imgEl)
      const src = $img.attr("src")?.trim()
      if (!src) {
        return
      }

      const $wrapper = $img.closest("figure")
      const captionEl = $wrapper.length
        ? $wrapper.find("figcaption").first()
        : $gallery.find("figcaption").first()
      const linkEl = $img.parent("a").first()
      let wrapperAttributes = $wrapper.length ? cloneAttributes($wrapper.get(0)) : undefined
      if (wrapperAttributes?.class) {
        delete wrapperAttributes.class
      }
      if (wrapperAttributes && Object.keys(wrapperAttributes).length === 0) {
        wrapperAttributes = undefined
      }
      let linkAttributes = linkEl.length ? cloneAttributes(linkEl.get(0)) : undefined
      if (linkAttributes?.href) {
        delete linkAttributes.href
      }
      if (linkAttributes && Object.keys(linkAttributes).length === 0) {
        linkAttributes = undefined
      }

      images.push({
        src,
        alt: $img.attr("alt") ?? "",
        width: parseDimension($img.attr("width")),
        height: parseDimension($img.attr("height")),
        loading: parseLoadingAttr($img.attr("loading")),
        decoding: parseDecodingAttr($img.attr("decoding")),
        class: $img.attr("class") ?? undefined,
        sizes: $img.attr("sizes") ?? undefined,
        wrapperClass: $wrapper.length ? ($wrapper.attr("class") ?? undefined) : undefined,
        wrapperAttributes,
        captionHtml: captionEl.length ? captionEl.html()?.trim() || undefined : undefined,
        linkHref: linkEl.length ? (linkEl.attr("href") ?? undefined) : undefined,
        linkAttributes,
      })
    })
  }

  if (images.length === 0) {
    return null
  }

  return {
    type: "gallery",
    html: $.html(el as any),
    gallery: {
      class: containerClass,
      attributes: containerAttributes,
      images,
    },
  }
}

export function parseHTML(html: string): ParsedNode[] {
  const $ = cheerio.load(html)
  return parseWpChildren($, $("body").children())
}

function parseWpElement($: cheerio.CheerioAPI, el: CheerioElement): ParsedNode | null {
  const $el = $(el as any)
  const tag = el.tagName?.toLowerCase() || "unknown"

  // Centered Content Blocks
  if ($el.hasClass(WP_BLOCK_CLASSES.CENTERED_CONTENT)) {
    const centered = processWpCenteredContentBlock($, el)
    if (centered) {
      return centered
    }
  }

  // Gallery Blocks
  if ($el.hasClass(WP_BLOCK_CLASSES.GALLERY)) {
    return processWpGalleryBlock($, el)
  }

  // Blockquote Blocks
  if ($el.hasClass(WP_BLOCK_CLASSES.BLOCKQUOTE)) {
    return processWpBlockquote($, el)
  }

  // Code Snippet Blocks
  if ($el.hasClass(WP_BLOCK_CLASSES.CODE_SNIPPET)) {
    return processWpCodeSnippetBlock($, el)
  }

  // Standard WordPress Code Blocks
  if ($el.hasClass(WP_BLOCK_CLASSES.CODE)) {
    return processWpCodeBlock($, el)
  }

  // Button Blocks
  if ($el.hasClass(WP_BLOCK_CLASSES.BUTTON)) {
    return processWpButtonBlock($, el)
  }

  // Heading Blocks
  if (["h1", "h2", "h3", "h4"].includes(tag)) {
    return {
      type: tag,
      text: $el.text().trim(),
      id: $el.attr("id") ?? undefined,
      html: $.html(el as any),
    }
  }

  // Image Blocks
  if ($el.hasClass(WP_BLOCK_CLASSES.IMAGE)) {
    const img = $el.find("img").first()
    if (img.length) {
      const src = img.attr("src") || ""
      const captionText = $el.find("figcaption").first().text()
      const rawAlt = img.attr("alt")?.trim()
      return {
        type: "image",
        html: $.html(el as any),
        image: {
          src,
          alt: rawAlt || deriveAltFallback(src, captionText),
          width: Number(img.attr("width")) || undefined,
          height: Number(img.attr("height")) || undefined,
          loading: img.attr("loading") as "lazy" | "eager" | undefined,
          decoding: img.attr("decoding") as "async" | "sync" | undefined,
          class: img.attr("class") ?? undefined,
          sizes: img.attr("sizes") ?? undefined,
        },
      }
    }
  }

  // Default fallback
  return {
    type: tag,
    html: $.html(el as any),
  }
}

export function processSchemaMarkup(schemaMarkup: string): string {
  if (!schemaMarkup?.trim()) {
    return ""
  }

  const $ = cheerio.load(schemaMarkup)
  const scripts: string[] = []

  $("script[type='application/ld+json']").each((_, scriptEl) => {
    const $script = $(scriptEl)
    const rawJson = $script.html() ?? ""
    let minifiedJson = rawJson.trim()

    if (minifiedJson) {
      try {
        minifiedJson = JSON.stringify(JSON.parse(minifiedJson))
      } catch {
        minifiedJson = minifiedJson.replace(/\s+/g, " ").trim()
      }
    }

    $script.html(minifiedJson)
    scripts.push($.html(scriptEl))
  })

  if (scripts.length === 0) {
    return schemaMarkup
      .replace(/^<p>/i, "")
      .replace(/<\/p>$/i, "")
      .trim()
  }

  return scripts.join("\n")
}
