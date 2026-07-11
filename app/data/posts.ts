import type { Category, Post } from '~/types/post'

/**
 * 分类列表
 * 新增分类只需在此追加，全站导航/筛选会自动同步。
 */
export const categories: Category[] = [
  {
    slug: 'frontend',
    name: '前端开发',
    description: 'Vue、Nuxt、CSS 与现代 Web 工程实践',
    emoji: '🎨'
  },
  {
    slug: 'engineering',
    name: '工程化',
    description: '构建工具、版本控制与团队协作',
    emoji: '🛠️'
  },
  {
    slug: 'learning',
    name: '学习方法',
    description: '费曼技巧、番茄钟与复盘',
    emoji: '📚'
  },
  {
    slug: 'essay',
    name: '随笔杂谈',
    description: '校园生活与项目复盘',
    emoji: '✏️'
  }
]

/**
 * 文章数据（正文采用 Markdown，运行时由轻量解析器渲染为 HTML）
 */
export const posts: Post[] = [
  {
    slug: 'build-nuxt-blog-from-scratch',
    title: '从零搭建一个 Nuxt 博客：架构与取舍',
    excerpt:
      '为什么选择 Nuxt 而不是纯 Vue？数据驱动还是 Markdown 文件？本文记录求实博客在技术选型时的思考与权衡。',
    category: 'frontend',
    tags: ['Nuxt', 'Vue', '架构', 'SSR'],
    author: '求实小组',
    date: '2026-05-08',
    readingTime: 8,
    emoji: '🚀',
    gradient: '#6f8b7d',
    featured: true,
    content: `## 为什么是 Nuxt

在课程项目启动时，摆在面前的第一个问题是：**用纯 Vue，还是用 Nuxt？**

求实博客是一个内容型站点，对 SEO（搜索引擎收录）、首屏速度和目录式路由都有要求。Nuxt 在 Vue 之上提供了文件路由、自动导入、服务端渲染（SSR）和静态生成（SSG），让我们能专注于业务本身，而不是手写路由表和打包配置。

> "用对的工具，把精力留给真正重要的问题。"

## 三种数据方案对比

| 方案 | 优点 | 缺点 |
| --- | --- | --- |
| @nuxt/content（Markdown 文件） | 写作体验好 | 增加依赖，构建慢 |
| 后端 API | 数据动态 | 需要额外服务端 |
| **TypeScript 数据文件（本项目）** | **零额外依赖、类型安全** | 内容多时文件偏长 |

考虑到课程项目要求"轻量、可控、可解释"，我们选择了第三种：把文章以 \`Post[]\` 的形式集中维护在一个 \`posts.ts\` 中，配合一个自研的轻量 Markdown 解析器渲染正文。

## 目录结构

\`\`\`text
app/
├── components/      # 可复用组件
├── composables/     # 组合式逻辑
├── data/posts.ts    # 文章数据源
├── pages/           # 文件路由
└── assets/css/      # 设计系统
\`\`\`

## 小结

技术选型没有银弹。对于学习性质的项目，**可读性和可解释性**往往比"工业级"更重要——你应当能向同学讲清楚每一行配置在做什么。这正是我们选择 Nuxt + TS 数据文件的初衷。`
  },
  {
    slug: 'vue3-composable-dark-mode',
    title: 'Vue 3 组合式 API 实战：可复用的暗色模式',
    excerpt:
      '把"切换主题"这件小事抽象成一个 composable，三处页面共享同一份状态，还能避免刷新闪烁。',
    category: 'frontend',
    tags: ['Vue 3', '组合式 API', 'CSS 变量', '暗色模式'],
    author: '求实小组',
    date: '2026-05-12',
    readingTime: 7,
    emoji: '🌙',
    gradient: '#4a4f55',
    featured: true,
    content: `## 痛点：刷新闪烁

最朴素的暗色模式实现，是在按钮里直接 \`document.documentElement.classList.toggle('dark')\`。它能用，但有两个问题：

1. **刷新闪烁（FOUC）**：页面加载时先显示浅色，再被脚本切回暗色。
2. **状态分散**：多个组件各管各的，状态不同步。

## 解决：组合式 API + 持久化

把逻辑抽成一个 \`useTheme\` 组合式函数，借助 Nuxt 的 \`useState\` 在全站共享同一份响应式状态：

\`\`\`ts
export const useTheme = () => {
  const theme = useState<'light' | 'dark'>('theme', () => 'light')

  const toggle = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    applyTheme()
    persist()
  }

  // 初始化时从 localStorage 读取，并立即写入 <html> class
  const initTheme = () => { /* ... */ }
  return { theme, toggle, initTheme }
}
\`\`\`

## 配合 CSS 变量

JS 只负责切换一个 \`dark\` 类名，**所有颜色变化交给 CSS 变量**完成。这样切换瞬间完成、零重排开销：

\`\`\`css
:root { --c-bg: #fbfbfa; }
html.dark { --c-bg: #0f1115; }
body { background: var(--c-bg); }
\`\`\`

## 避免 FOUC 的关键

在 \`app.vue\` 的 \`setup\` 阶段（最早执行的脚本）就调用 \`initTheme()\`，把正确的类名写到 \`<html>\` 上——在浏览器绘制第一帧之前就完成主题应用，用户便感知不到闪烁。

这一套组合拳，正是 Vue 3 "逻辑复用"理念的最小而美示例。`
  },
  {
    slug: 'typescript-model-blog-data',
    title: '用 TypeScript 给博客数据建模：类型即文档',
    excerpt:
      '一个 Post 接口，胜过十行注释。本文谈如何用类型系统约束数据、减少 bug，并让 IDE 成为你的助手。',
    category: 'frontend',
    tags: ['TypeScript', '类型系统', 'DX'],
    author: '求实小组',
    date: '2026-05-15',
    readingTime: 6,
    emoji: '🧩',
    gradient: '#5f817a',
    featured: false,
    content: `## 数据先于界面

在写第一个组件之前，我们先用 TypeScript 定义清楚"一篇文章长什么样"：

\`\`\`ts
export interface Post {
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  tags: string[]
  date: string
  readingTime: number
  // ...
}
\`\`\`

## 类型带来的三重收益

**1. 编译期防错**。给 \`readingTime\` 传字符串会直接报红，不用等运行时翻车。

**2. 自动补全**。在模板里写 \`post.\` 时，IDE 会列出全部合法字段，再也不用翻数据文件。

**3. 自文档化**。一份 \`Post\` 接口本身就是最权威的数据字典，新成员读懂类型，就读懂了数据结构。

## 用字面量联合类型约束取值

\`\`\`ts
type Theme = 'light' | 'dark'
\`\`\`

这比 \`string\` 安全得多——任何拼写错误（如 \`'drak'\`）都会被立刻捕获。

## 小结

"**类型即文档**"不是口号，而是一种用编译器替你检查文档是否过时的工作方式。一旦习惯，便再也回不去动态类型了。`
  },
  {
    slug: 'css-variable-theme-system',
    title: 'CSS 变量驱动的主题系统设计',
    excerpt:
      '不用 Sass、不用 CSS-in-JS，仅凭原生 CSS 变量，就能搭出一套可扩展、可换肤的设计系统。',
    category: 'frontend',
    tags: ['CSS', '设计系统', '暗色模式'],
    author: '求实小组',
    date: '2026-05-18',
    readingTime: 5,
    emoji: '🎯',
    gradient: '#b07a5c',
    featured: false,
    content: `## 把"令牌"抽离出来

设计系统的核心是**设计令牌（design tokens）**——颜色、圆角、间距、阴影这些会被反复使用的值。我们把它们定义为 CSS 变量：

\`\`\`css
:root {
  --c-primary: #0c8a5b;
  --radius-md: 8px;
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.06);
}
\`\`\`

## 换肤 = 覆盖变量

所有组件只引用变量，从不写死颜色。换肤时只需在另一作用域覆盖同名变量：

\`\`\`css
html.dark {
  --c-primary: #3fae7e;
  --c-bg: #141615;
}
\`\`\`

组件代码一行都不用改，整套界面就完成了明暗切换。

## 为什么不用预处理器

- **原生变量可运行时修改**，预处理器变量在编译后就消失了。
- **可被 JS 读写**，\`getComputedStyle\` 能拿到当前值，便于做动态主题。
- **零构建依赖**，浏览器原生支持。

## 命名约定

我们用语义化命名（\`--c-bg\`、\`--c-text-muted\`）而非具象命名（\`--blue-500\`）。这样当品牌色从蓝换成绿时，只需要改一处定义，而不必全站替换。

> 变量名描述"用途"，而非"外观"。这是设计系统可维护的关键。`
  },
  {
    slug: 'git-branch-workflow-team',
    title: 'Git 分支工作流：小组协作不踩坑',
    excerpt:
      '四个人一起写代码，merge 冲突天天上演？一套简单的分支约定，能让协作清爽很多。',
    category: 'engineering',
    tags: ['Git', '协作', '工程化'],
    author: '求实小组',
    date: '2026-05-20',
    readingTime: 6,
    emoji: '🌿',
    gradient: '#b08948',
    featured: false,
    content: `## 问题：都在 main 上提交

小组项目最常见的灾难，是四个人轮流往 \`main\` 分支 push，冲突此起彼伏，历史乱成一团。

## 约定：功能分支 + Pull Request

我们采用最简单可控的 **GitHub Flow**：

1. 从最新的 \`main\` 切出功能分支：\`feat/dark-mode\`。
2. 在分支上开发、提交。
3. 推送后发起 Pull Request，**至少一人 Review**。
4. 合并回 \`main\`，删除分支。

\`\`\`bash
git checkout -b feat/dark-mode
# 开发...
git push -u origin feat/dark-mode
\`\`\`

## 分支命名规范

| 前缀 | 含义 | 示例 |
| --- | --- | --- |
| \`feat/\` | 新功能 | \`feat/search\` |
| \`fix/\` | 修 bug | \`fix/header-overflow\` |
| \`docs/\` | 文档 | \`docs/readme\` |
| \`chore/\` | 杂项 | \`chore/deps\` |

## 提交信息也要规范

用"动词 + 对象"的开头：\`feat: 新增文章搜索\`、\`fix: 修复暗色模式闪烁\`。清晰的提交信息，是给队友（和未来的自己）最好的礼物。

## 小结

工具之上是**约定**。Git 本身不会让协作变好，遵守约定才会。`
  },
  {
    slug: 'feynman-technique-revision',
    title: '期末复习的费曼技巧：把知识讲给别人听',
    excerpt:
      '如果你没法用大白话讲清楚一个概念，说明你还没真正懂它。费曼技巧四步法，专治"看了就忘"。',
    category: 'learning',
    tags: ['费曼技巧', '复习', '学习方法'],
    author: '求实小组',
    date: '2026-05-22',
    readingTime: 5,
    emoji: '💡',
    gradient: '#6a8a5a',
    featured: false,
    content: `## 为什么"看懂了"却"不会做"

复习时常有一种幻觉：跟着课件读一遍，觉得"我都懂了"；一到做题，却完全无从下手。原因在于**"识别"和"提取"是两种能力**——被动识别容易，主动提取很难。

## 费曼技巧四步法

1. **选一个概念**，在白纸顶部写下它的名字。
2. **假装在教一个完全不懂的人**（比如小学生），用大白话写出你的解释。
3. **卡壳的地方，正是你的知识漏洞**——回到课本补齐。
4. **简化、打比方**，直到语言顺滑为止。

## 举个例子：什么是"递归"

> "递归，就是一个函数在自己内部再叫自己一次，但每次叫的时候，问题都比上一次小一点点；小到不能再小的时候，就停下来把答案一层一层交回去。"

这个比喻不一定严谨，但能脱口而出，说明你真的理解了它的**本质**。

## 用博客倒逼学习

写技术博客本身就是费曼技巧的延伸——**公开发表是最严格的"教别人"**。当你试图把一个知识点写给陌生人看，你会逼自己把它真正想透。这也是我们做"求实博客"的初衷之一。

> 教，是最好的学。`
  },
  {
    slug: 'two-week-project-retrospective',
    title: '软件学院课程项目复盘：如何在两周内交付',
    excerpt:
      '两周、四个人、一个博客系统。从需求拆解到分工排期，这次项目我们做对了什么、踩了哪些坑。',
    category: 'essay',
    tags: ['项目复盘', '团队协作', '时间管理'],
    author: '求实小组',
    date: '2026-05-25',
    readingTime: 7,
    emoji: '✏️',
    gradient: '#8a8074',
    featured: true,
    content: `## 起点：一个看似简单的需求

"做一个博客网页。" —— 需求只有这一句。如何在两周内把它变成一个能演示、能交付、能写进报告的项目？我们做了三件事。

## 一、把"大石头"敲成"小石子"

第一天的会议，我们没有写一行代码，而是把项目拆成可独立交付的**用户故事**：

- 作为访客，我想看到首页精选文章。
- 作为访客，我想按分类筛选文章。
- 作为访客，我想在文章页看到目录和阅读进度。

每个故事都小到能在半天内完成、可独立验证。

## 二、按"依赖"排期，而非按"模块"

先做数据层（\`posts.ts\` + 类型），因为它是一切的基础；再做布局与组件；最后才是各页面。这样**后开工的人永远有真实数据可用**，不会被前序工作阻塞。

## 三、每日 10 分钟站会

不聊细节，只回答三个问题：

1. 昨天做了什么？
2. 今天打算做什么？
3. 有什么阻塞？

15 分钟内对齐进度，比两小时的长会高效得多。

## 踩过的坑

- **过度设计**：早期想引入 @nuxt/content + 评论系统，第三天果断砍掉，回归"TS 数据文件"的极简方案。
- **合并冲突**：曾一天撞了三次，之后约定"切分支前先 pull"。

## 小结

课程项目教给我们的，不只是 Nuxt 和 Vue，更是**如何把一个模糊目标，拆解、协作、按时交付**。这或许是比代码本身更重要的能力。`
  }
]
