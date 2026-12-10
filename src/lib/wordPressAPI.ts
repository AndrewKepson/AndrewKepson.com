import dotenv from "dotenv"
import type {
  Category,
  FlattenedPage,
  FlattenedPost,
  PaginatedResponse,
  PostInCategory,
  QueryResult,
} from "./wordPressAPI.types"

dotenv.config()

const WP_API_URL = process.env.WPGRAPHQL_ENDPOINT

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

export const fetchWordPressAPI = async <T = unknown>(
  query: string,
  variables: Record<string, unknown> = {},
  retries = 3,
): Promise<T> => {
  if (!WP_API_URL) {
    throw new Error("WPGRAPHQL_ENDPOINT is not set in the environment variables")
  }

  const headers = {
    "Content-Type": "application/json",
  }

  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const res = await fetch(WP_API_URL, {
        method: "POST",
        headers,
        body: JSON.stringify({ query, variables }),
      })

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`)
      }

      const contentType = res.headers.get("content-type")
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error(`Unexpected content type: ${contentType}`)
      }

      const json = (await res.json()) as { data?: T; errors?: unknown }

      if (json.errors) {
        throw new Error(`GraphQL errors: ${JSON.stringify(json.errors)}`)
      }

      return json.data as T
    } catch (error) {
      console.error(`Attempt ${attempt + 1} failed:`, error)
      if (attempt === retries - 1) {
        throw error
      }
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }
  }
  throw new Error("Failed to fetch WordPress API after all retries")
}

const paginatedQuery = async <T, U = T>(
  queryGenerator: (cursor: string | null) => string,
  dataTransformer: (node: T) => U,
  limit = Number.POSITIVE_INFINITY,
): Promise<U[]> => {
  let allItems: U[] = []
  let cursor: string | null = null
  let hasMore = true

  const fetchBatch = async (): Promise<PaginatedResponse<T> | null> => {
    const query = queryGenerator(cursor)
    const data = await fetchWordPressAPI<QueryResult<T>>(query, { cursor })
    const queryKey = Object.keys(data)[0]
    return queryKey ? (data[queryKey] ?? null) : null
  }

  while (hasMore && allItems.length < limit) {
    try {
      const response = await fetchBatch()
      if (!response) break

      const newItems = response.edges.map((edge) => dataTransformer(edge.node))
      allItems = [...allItems, ...newItems]
      cursor = response.pageInfo.endCursor
      hasMore = response.pageInfo.hasNextPage

      if (allItems.length >= limit) {
        break
      }
    } catch (error) {
      console.error("Failed to fetch items:", error)
      break
    }
  }

  if (allItems.length > limit) {
    allItems = allItems.slice(0, limit)
  }

  return allItems
}

interface RawPageNode {
  id?: string
  slug?: string
  title?: string
  content?: string
  schemaMarkup?: { schemaMarkup?: string }
  seo?: {
    description?: string
    title?: string
    openGraph?: { image?: { url?: string } }
  }
}

export const getAllPages = async (limit = Number.POSITIVE_INFINITY): Promise<FlattenedPage[]> => {
  const pageQuery = (_cursor: string | null) => `
    query GetAllPages($cursor: String) {
      pages(first: 100, after: $cursor) {
        edges {
          node {
            id
            slug
            title
            content(format: RENDERED)
            schemaMarkup {
              schemaMarkup
            }
            seo {
              description
              title
              openGraph {
                image {
                  url
                }
              }
            }
          }
          cursor
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `

  const pageTransformer = (node: RawPageNode): FlattenedPage => ({
    id: node.id || "",
    slug: node.slug || "",
    title: node.title || "",
    content: node.content || "",
    schemaMarkup: node.schemaMarkup?.schemaMarkup || "",
    seo: {
      description: node.seo?.description || "",
      title: node.seo?.title || "",
      openGraph: {
        image: {
          url: node.seo?.openGraph?.image?.url || "",
        },
      },
    },
  })

  try {
    return await paginatedQuery<RawPageNode, FlattenedPage>(pageQuery, pageTransformer, limit)
  } catch (error) {
    throw new Error(`Failed to fetch pages: ${getErrorMessage(error)}`)
  }
}

export const getPageBySlug = async (slug: string): Promise<FlattenedPage | null> => {
  const data = await fetchWordPressAPI<{ page: FlattenedPage | null }>(`
    {
      page(id: "${slug}", idType: URI) {
        id
        slug
        title
        content(format: RENDERED)
        seo {
          description
          title
          openGraph {
            image {
              url
            }
          }
        }
      }
    }
  `)
  return data?.page ?? null
}

interface RawPostNode {
  id?: string
  slug?: string
  uri?: string
  title?: string
  featuredImage?: { node?: { mediaItemUrl?: string; altText?: string } }
  date?: string
  excerpt?: string
  content?: string
  seo?: {
    title?: string
    description?: string
    canonicalUrl?: string
    robots?: string
    openGraph?: { image?: { url?: string } }
  }
  tags?: { edges?: Array<{ node: { name: string } }> }
  categories?: { edges?: Array<{ node: { name: string } }> }
}

export const getAllPosts = async (limit = Number.POSITIVE_INFINITY): Promise<FlattenedPost[]> => {
  const postQuery = (_cursor: string | null) => `
    query GetAllPosts($cursor: String) {
      posts(first: 100, after: $cursor) {
        edges {
          node {
            id
            slug
            uri
            title
            featuredImage {
              node {
                mediaItemUrl
                altText
              }
            }
            date
            excerpt
            content(format: RENDERED)
            seo {
              title
              description
              canonicalUrl
              robots
              openGraph {
                image {
                  url
                }
              }
            }
            tags {
              edges {
                node {
                  name
                }
              }
            }
            categories {
              edges {
                node {
                  name
                }
              }
            }
          }
          cursor
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `

  const postTransformer = (node: RawPostNode): FlattenedPost => ({
    id: node.id || "",
    slug: node.slug || "",
    uri: node.uri || "",
    title: node.title || "",
    featuredImage: {
      url: node.featuredImage?.node?.mediaItemUrl || "",
      altText: node.featuredImage?.node?.altText || "",
    },
    date: node.date || "",
    excerpt: node.excerpt || "",
    content: node.content || "",
    seo: {
      title: node.seo?.title || "",
      description: node.seo?.description || "",
      canonicalUrl: node.seo?.canonicalUrl || "",
      robots: node.seo?.robots || "",
      ogImage: node.seo?.openGraph?.image?.url || "",
    },
    tags: node.tags?.edges?.map((edge) => edge.node.name) || [],
    category: node.categories?.edges?.[0]?.node.name || undefined,
  })

  try {
    return await paginatedQuery<RawPostNode, FlattenedPost>(postQuery, postTransformer, limit)
  } catch (error) {
    throw new Error(`Failed to fetch posts: ${getErrorMessage(error)}`)
  }
}

export const getPostBySlug = async (slug: string) => {
  const data = await fetchWordPressAPI<{
    post: { content: string; date: string; slug: string; title: string } | null
  }>(`
    {
      post(id: "${slug}", idType: SLUG) {
        content(format: RENDERED)
        date
        slug
        title
      }
    }
  `)

  return data?.post ?? null
}

interface RawCategoryPostNode {
  id: string
  title: string
  uri: string
  featuredImage?: { node?: { altText?: string; mediaItemUrl?: string } }
  excerpt?: string
  author?: { node?: { name?: string } }
  categories?: { nodes?: Array<{ name: string }> }
  tags?: { nodes?: Array<{ name: string }> }
}

interface RawCategoryNode {
  id?: string
  uri?: string
  name?: string
  posts?: { nodes?: RawCategoryPostNode[] }
}

export const getAllCategories = async (limit = Number.POSITIVE_INFINITY): Promise<Category[]> => {
  const categoryQuery = (_cursor: string | null) => `
    query GetAllCategories($cursor: String) {
      categories(first: 100, after: $cursor) {
        edges {
          node {
            id
            uri
            name
            posts {
              nodes {
                id
                title
                uri
                featuredImage {
                  node {
                    altText
                    mediaItemUrl
                  }
                }
                excerpt
                author {
                  node {
                    name
                  }
                }
                categories {
                  nodes {
                    name
                  }
                }
                tags {
                  nodes {
                    name
                  }
                }
              }
            }
          }
          cursor
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `

  const transformPost = (post: RawCategoryPostNode): PostInCategory => ({
    id: post.id,
    title: post.title,
    uri: post.uri,
    featuredImage: post.featuredImage?.node
      ? {
          altText: post.featuredImage.node.altText,
          url: post.featuredImage.node.mediaItemUrl,
        }
      : undefined,
    excerpt: post.excerpt,
    author: post.author?.node?.name || undefined,
    categories: post.categories?.nodes?.map((cat) => cat.name) || undefined,
    tags: post.tags?.nodes?.map((tag) => tag.name) || undefined,
  })

  const categoryTransformer = (node: RawCategoryNode): Category => ({
    id: node.id || "",
    uri: node.uri || "",
    name: node.name || "",
    posts: node.posts?.nodes?.map(transformPost) || [],
  })

  try {
    return await paginatedQuery<RawCategoryNode, Category>(
      categoryQuery,
      categoryTransformer,
      limit,
    )
  } catch (error) {
    throw new Error(`Failed to fetch categories: ${getErrorMessage(error)}`)
  }
}

export const getMediaItem = async (
  slug: string,
  idType: "SLUG" | "URI" | "DATABASE_ID" = "SLUG",
): Promise<{ src: string; alt: string; width: number; height: number }> => {
  const data = await fetchWordPressAPI<{
    mediaItem?: {
      id: string
      mediaItemUrl: string
      altText: string
      mediaDetails: { width: number; height: number }
    }
  }>(`
    {
      mediaItem(id: "${slug}", idType: ${idType}) {
        id
        mediaItemUrl
        altText
        mediaDetails {
          width
          height
        }
      }
    }
  `)

  return {
    src: data?.mediaItem?.mediaItemUrl ?? "",
    alt: data?.mediaItem?.altText ?? "",
    width: data?.mediaItem?.mediaDetails?.width ?? 800,
    height: data?.mediaItem?.mediaDetails?.height ?? 600,
  }
}
