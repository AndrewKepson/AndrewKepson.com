import { defineCollection } from "astro:content"
import { useWordPressAPI } from "@lib/hooks"
import { glob } from "astro/loaders"
import { z } from "astro/zod"
import { categorySchema, pageSchema, postSchema } from "./content/wordPressSchema"

export const pagesCollection = defineCollection({
  schema: pageSchema,
  loader: async () => {
    const pages = await useWordPressAPI.getAllPages()
    return pages.map((page) => ({
      ...page,
      id: page.id,
    }))
  },
})

export const postsCollection = defineCollection({
  schema: postSchema,
  loader: async () => {
    const posts = await useWordPressAPI.getAllPosts()
    return posts.map((post) => ({
      ...post,
      id: post.id,
    }))
  },
})

export const categoriesCollection = defineCollection({
  schema: categorySchema,
  loader: async () => {
    const categories = await useWordPressAPI.getAllCategories()
    return categories.map((category) => ({
      ...category,
      id: category.id,
    }))
  },
})

export const projectsCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    year: z.string(),
    status: z.enum(["Live", "Open Source", "In Preparation", "Case Study"]),
    category: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    repoUrl: z.url().optional(),
    npmUrl: z.url().optional(),
    liveUrl: z.url().optional(),
    articleUrl: z.string().optional(),
    featured: z.boolean().default(true),
    placeholder: z.boolean().default(false),
  }),
})

export const collections = {
  pages: pagesCollection,
  posts: postsCollection,
  categories: categoriesCollection,
  projects: projectsCollection,
}
