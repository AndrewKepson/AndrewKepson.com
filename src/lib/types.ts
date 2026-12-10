import type { CollectionEntry } from "astro:content"
import type { ImageMetadata } from "astro"

export type ThemeVariant = "primary" | "secondary" | "tertiary" | "quaternary" | "offwhite" | "ink"

export interface HeadingProps {
  id?: string
  text: string
  level?: 1 | 2 | 3 | 4
  class?: string
  highlight?: {
    text: string
    class?: string
  }
}

export interface ParagraphProps {
  id?: string
  text: string
  class?: string
}

export interface ButtonProps {
  id?: string
  variant?: ThemeVariant
  text: string
  href?: string
  class?: string
}

export interface ImageProps {
  id?: string
  src: ImageMetadata | string
  alt: string
  width?: number
  height?: number
  class?: string
  loading?: "eager" | "lazy"
  fetchpriority?: "high" | "low"
  decoding?: "async" | "sync"
  formats?: ("avif" | "webp")[]
}

export interface InputProps {
  id?: string
  label?: string
  type?:
    | "text"
    | "email"
    | "password"
    | "number"
    | "tel"
    | "url"
    | "search"
    | "date"
    | "time"
    | "datetime-local"
    | "month"
    | "week"
  placeholder?: string
  name?: string
  required?: boolean
  class?: string
}

export type Page = CollectionEntry<"pages">
export type BlogPost = CollectionEntry<"posts">
export type BlogCategory = CollectionEntry<"categories">

export interface PaginationLinks {
  first?: string
  prev?: string
  next?: string
  last?: string
}

export interface PaginationState {
  currentPage: number
  lastPage: number
  url: PaginationLinks
}
