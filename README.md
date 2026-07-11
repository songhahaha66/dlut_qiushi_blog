# 求实博客 · Qiushi Blog

> 大连理工大学软件学院 · 信息技术实践与拓展课程项目

一个使用 **Nuxt 3 + Vue 3 + TypeScript** 构建的轻量、响应式个人博客系统。
文章以 TypeScript 数据文件集中维护，正文由一套**自研的零依赖 Markdown 解析器**渲染，
无需数据库或后端内容管理服务即可运行。

## ✨ 功能特性

- **首页**：Hero 区 + 精选文章 + 最新发布 + 分类导航
- **文章模块**：列表按分类实时筛选；详情页含封面、目录、阅读进度条、相关推荐
- **聚合浏览**：分类页、标签页、按年份的时间线归档
- **关键词搜索**：对标题 / 摘要 / 标签实时检索的搜索弹窗
- **明暗双主题**：跟随系统、持久化、无刷新闪烁（FOUC）
- **响应式**：适配桌面 / 平板 / 移动端
- **SEO 友好**：服务端渲染（SSR）首屏直出，自定义 404 页

## 🛠️ 技术栈

| 类别 | 选型 |
| --- | --- |
| 框架 | Nuxt 3（文件路由、SSR/SSG、自动导入） |
| 视图 | Vue 3 组合式 API |
| 语言 | TypeScript（类型安全的数据契约） |
| 样式 | 原生 CSS 变量驱动的主题系统 |
| 内容 | 自研零依赖 Markdown 解析器 |

## 📁 目录结构

```text
app/
├── assets/css/main.css     # 设计系统（CSS 变量 + 令牌）
├── components/             # PostCard / ThemeToggle / SearchModal / MarkdownRenderer ...
├── composables/            # usePosts / useTheme / useMarkdown（逻辑复用）
├── data/posts.ts           # 文章与分类数据源
├── types/post.ts           # 数据类型契约
├── layouts/default.vue     # 导航 + 页脚布局
├── pages/                  # 文件路由（首页 / posts / categories / tags / archive / about）
├── app.vue                 # 根组件（主题初始化）
└── error.vue               # 自定义错误页
```

## 🚀 本地运行

```bash
# 安装依赖
npm install

# 开发服务器（http://localhost:3000）
npm run dev

# 生产构建
npm run build

# 本地预览生产构建
node .output/server/index.mjs
```

## 📝 新增一篇文章

编辑 `app/data/posts.ts`，向 `posts` 数组追加一个对象即可：

```ts
{
  slug: 'my-new-post',
  title: '文章标题',
  excerpt: '一句话摘要',
  content: '## 小标题\n\n正文（Markdown）……',
  category: 'frontend',
  tags: ['Vue', 'Nuxt'],
  author: '求实小组',
  date: '2026-05-25',
  readingTime: 6,
  emoji: '✨',
  gradient: 'linear-gradient(135deg, #2540d2 0%, #6a8bff 100%)',
  featured: false
}
```

首页、列表、分类、搜索、归档会自动同步，无需改动其它代码。

## 📄 相关文档

课程实践报告见仓库上级目录的《信息技术实践与拓展-报告模版.docx》。
