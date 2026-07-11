import { categories, posts } from '~/data/posts'
import type { Category, Post } from '~/types/post'

/**
 * 文章数据访问层
 * 集中封装所有对 posts/categories 的查询逻辑，组件与页面只消费这些函数。
 */

/** 获取分类对象（按 slug） */
export const useCategory = (slug: string): Category | undefined =>
  categories.find((c) => c.slug === slug)

/** 全部分类列表 */
export const useCategories = (): Category[] => categories

/** 全部文章，按发布日期降序 */
export const useAllPosts = (): Post[] =>
  [...posts].sort((a, b) => (a.date < b.date ? 1 : -1))

/** 首页精选文章 */
export const useFeaturedPosts = (): Post[] => useAllPosts().filter((p) => p.featured)

/** 按 slug 获取单篇文章 */
export const usePost = (slug: string): Post | undefined =>
  posts.find((p) => p.slug === slug)

/** 某分类下的全部文章 */
export const usePostsByCategory = (slug: string): Post[] =>
  useAllPosts().filter((p) => p.category === slug)

/** 某分类的文章数量 */
export const usePostCountByCategory = (slug: string): number =>
  posts.filter((p) => p.category === slug).length

/** 全部标签（去重）及每项文章数 */
export const useAllTags = (): { name: string; count: number }[] => {
  const map = new Map<string, number>()
  for (const p of posts) {
    for (const t of p.tags) map.set(t, (map.get(t) ?? 0) + 1)
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
}

/** 按标签筛选文章 */
export const usePostsByTag = (tag: string): Post[] =>
  useAllPosts().filter((p) => p.tags.includes(tag))

/** 关键词搜索（标题、摘要、标签） */
export const useSearchPosts = (keyword: string): Post[] => {
  const kw = keyword.trim().toLowerCase()
  if (!kw) return []
  return useAllPosts().filter(
    (p) =>
      p.title.toLowerCase().includes(kw) ||
      p.excerpt.toLowerCase().includes(kw) ||
      p.tags.some((t) => t.toLowerCase().includes(kw))
  )
}

/** 与给定文章相关的推荐（同分类优先，其次同标签），排除自身 */
export const useRelatedPosts = (post: Post, limit = 3): Post[] => {
  return useAllPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => {
      let score = 0
      if (p.category === post.category) score += 3
      score += p.tags.filter((t) => post.tags.includes(t)).length
      return { post: p, score }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.post)
}

/** 格式化日期为中文 */
export const useFormatDate = (iso: string): string => {
  const d = new Date(iso)
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
}

/** 按年份归档 */
export const useArchive = (): { year: number; posts: Post[] }[] => {
  const groups = new Map<number, Post[]>()
  for (const p of useAllPosts()) {
    const year = new Date(p.date).getFullYear()
    if (!groups.has(year)) groups.set(year, [])
    groups.get(year)!.push(p)
  }
  return [...groups.entries()]
    .map(([year, list]) => ({ year, posts: list }))
    .sort((a, b) => b.year - a.year)
}
