import type { BlogPost, PaginationLinks, PaginationState } from "@lib/types"
import * as cheerio from "cheerio"

export interface TocHeading {
  heading: string
  key: number
  level: 2 | 3
  classes: string
  slug: string
}

export const getHeadingsFromMarkdown = (html = ""): TocHeading[] => {
  if (!html) {
    return []
  }

  const $ = cheerio.load(html)

  return $("h2, h3")
    .map((index, element) => {
      const $el = $(element)
      const isH2 = $el.is("h2")
      const slug = $el.attr("id") ?? ""

      return {
        heading: $el.text().trim(),
        key: index,
        level: (isH2 ? 2 : 3) as 2 | 3,
        classes: isH2 ? "ak-toc__link ak-toc__link--h2" : "ak-toc__link ak-toc__link--h3",
        slug,
      }
    })
    .get()
    .filter((item) => Boolean(item.heading && item.slug))
}

export const formatDate = (
  dateString: string,
  format: "readable" | "ISO" | "short" = "readable",
): string => {
  const dateObj = new Date(dateString)

  if (format === "readable") {
    return dateObj.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  if (format === "short") {
    return dateObj.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    })
  }

  if (format === "ISO") {
    return dateObj.toISOString()
  }

  throw new Error("Invalid format. Use 'readable', 'short', or 'ISO'.")
}

export const estimateReadTime = (html = ""): string => {
  const words = html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean).length
  const minutes = Math.max(1, Math.round(words / 220))
  return `${minutes} min read`
}

const normalizePaginationBasePath = (basePath: string): string => {
  if (!basePath) {
    return ""
  }

  const trimmed = basePath.trim()
  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`
  return withLeadingSlash.endsWith("/") ? withLeadingSlash.slice(0, -1) : withLeadingSlash
}

export const BLOG_PAGINATION_BASE_PATH = "/blog"
export const BLOG_INDEX_POST_COUNT = 6
export const BLOG_PAGINATION_PAGE_SIZE = 6
export const getCategoryPaginationBasePath = (categorySlug: string): string =>
  normalizePaginationBasePath(`/blog/category/${categorySlug}`)

export const sortPostsByDate = (posts: BlogPost[]): BlogPost[] =>
  [...posts].sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime())

export const buildPaginationPageUrl = (basePath: string, pageNumber: number): string => {
  const normalizedBase = normalizePaginationBasePath(basePath)

  if (!normalizedBase) {
    return pageNumber <= 1 ? "/" : `/${pageNumber}/`
  }

  if (pageNumber <= 1) {
    return `${normalizedBase}/`
  }

  return `${normalizedBase}/${pageNumber}/`
}

export const getPaginationNavUrls = (
  basePath: string,
  currentPage: number,
  totalPages: number,
): PaginationLinks => {
  if (totalPages <= 1) {
    return {}
  }

  return {
    first: buildPaginationPageUrl(basePath, 1),
    prev: currentPage > 1 ? buildPaginationPageUrl(basePath, currentPage - 1) : undefined,
    next: currentPage < totalPages ? buildPaginationPageUrl(basePath, currentPage + 1) : undefined,
    last: totalPages > 1 ? buildPaginationPageUrl(basePath, totalPages) : undefined,
  }
}

export const createPaginationState = (
  basePath: string,
  currentPage: number,
  totalPages: number,
): PaginationState => ({
  currentPage,
  lastPage: Math.max(totalPages, 1),
  url: getPaginationNavUrls(basePath, currentPage, totalPages),
})
