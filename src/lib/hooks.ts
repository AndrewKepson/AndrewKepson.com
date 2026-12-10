import {
  fetchWordPressAPI,
  getAllCategories,
  getAllPages,
  getAllPosts,
  getMediaItem,
  getPageBySlug,
  getPostBySlug,
} from "./wordPressAPI"

export const useWordPressAPI = {
  fetchWordPressAPI,
  getAllPages,
  getPageBySlug,
  getAllPosts,
  getPostBySlug,
  getAllCategories,
  getMediaItem,
}
