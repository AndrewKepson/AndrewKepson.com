import { SOCIAL_LINKS } from "@lib/store"
import type { BlogPost } from "@lib/types"
import {
  createSchemaGraph,
  createWebPageSchema,
  defineSchemaDefaults,
} from "@redrockswebdevelopment/astro-helmet/schema/site-defaults"
import type { JsonLdSchema } from "@redrockswebdevelopment/schema-org-ts/schema/schema"
import { article } from "@redrockswebdevelopment/schema-org-ts/schema/thing/creative-work/article/article"
import {
  type ImageObjectSchema,
  imageObject,
} from "@redrockswebdevelopment/schema-org-ts/schema/thing/creative-work/media-object/image-object/image-object"
import { website } from "@redrockswebdevelopment/schema-org-ts/schema/thing/creative-work/web-site/web-site"
import { person } from "@redrockswebdevelopment/schema-org-ts/schema/thing/person/person"
import { siteConfig } from "../../site.config"

const origin = siteConfig.origin.replace(/\/$/, "")

export const authorSchema = defineSchemaDefaults(
  person({
    name: "Andrew Kepson",
    url: `${origin}/`,
    jobTitle: "Software Engineer & Web Developer",
    description: siteConfig.description,
    sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin, SOCIAL_LINKS.x],
  }),
)

export const websiteSchema = defineSchemaDefaults(
  website({
    name: siteConfig.name,
    url: `${origin}/`,
    publisher: authorSchema,
  }),
)

export function pageUrl(path = "/"): string {
  return new URL(path, `${origin}/`).toString()
}

export function schemaImage(input: { src: string; alt?: string }): ImageObjectSchema {
  const resolved = pageUrl(input.src)
  return imageObject({
    url: resolved,
    contentUrl: resolved,
    ...(input.alt ? { description: input.alt } : {}),
  })
}

export function webPageSchema(input: {
  title: string
  description?: string
  canonical?: string
}): JsonLdSchema {
  return createWebPageSchema(
    {
      name: input.title,
      url: pageUrl(input.canonical),
      ...(input.description ? { description: input.description } : {}),
    },
    {
      isPartOf: websiteSchema,
      publisher: authorSchema,
    },
  )
}

export function articleSchema(post: BlogPost["data"]): JsonLdSchema {
  const featuredImage = post.featuredImage?.url
    ? schemaImage({
        src: post.featuredImage.url,
        alt: post.featuredImage.altText || post.title,
      })
    : undefined

  return article({
    headline: post.title,
    description:
      post.seo?.description || post.excerpt?.replace(/<[^>]*>/g, "").trim() || post.title,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    url: pageUrl(post.uri),
    author: authorSchema,
    publisher: authorSchema,
    ...(featuredImage ? { image: featuredImage } : {}),
    ...(post.category ? { articleSection: post.category } : {}),
  })
}

export function pageGraph(
  ...schemas: Array<JsonLdSchema | JsonLdSchema[] | null | undefined>
): JsonLdSchema[] {
  return createSchemaGraph(...schemas)
}
