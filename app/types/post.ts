/**
 * 博客数据类型定义
 * 集中维护文章、分类等数据结构，作为整个应用的数据契约（"类型即文档"）。
 */

/** 文章分类信息 */
export interface Category {
  /** 分类唯一标识（URL 友好） */
  slug: string
  /** 分类显示名称 */
  name: string
  /** 分类描述 */
  description: string
  /** 封面Emoji */
  emoji: string
}

/** 单篇文章 */
export interface Post {
  /** URL 标识 */
  slug: string
  /** 标题 */
  title: string
  /** 摘要（列表展示用） */
  excerpt: string
  /** 正文（Markdown 字符串，由 MarkdownRenderer 解析渲染） */
  content: string
  /** 所属分类 slug */
  category: string
  /** 标签列表 */
  tags: string[]
  /** 作者 */
  author: string
  /** 发布日期（ISO 8601） */
  date: string
  /** 预计阅读时长（分钟） */
  readingTime: number
  /** 封面 Emoji */
  emoji: string
  /** 封面渐变色（CSS gradient） */
  gradient: string
  /** 是否首页精选 */
  featured?: boolean
}
