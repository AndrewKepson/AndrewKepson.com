import { defineCollection } from "astro:content"
import { useWordPressAPI } from "@lib/hooks"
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

export const collections = {
  pages: pagesCollection,
  posts: postsCollection,
  categories: categoriesCollection,
}
