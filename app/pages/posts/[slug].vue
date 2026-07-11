<template>
  <div v-if="post">
    <!-- 阅读进度条 -->
    <div class="progress-bar" :style="{ width: progress + '%' }" />

    <article class="article">
      <!-- 封面 -->
      <div class="cover" :style="{ background: post.gradient }">
        <span class="cover-emoji">{{ post.emoji }}</span>
      </div>

      <!-- 文章头 -->
      <header class="article-head">
        <NuxtLink :to="`/categories/${post.category}`" class="badge badge-category">
          {{ category?.emoji }} {{ category?.name }}
        </NuxtLink>
        <h1>{{ post.title }}</h1>
        <p class="lead">{{ post.excerpt }}</p>

        <div class="meta">
          <span class="meta-item">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            {{ post.author }}
          </span>
          <span class="meta-item">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
            {{ formattedDate }}
          </span>
          <span class="meta-item">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
            {{ post.readingTime }} 分钟阅读
          </span>
        </div>
      </header>

      <!-- 正文 + 目录 -->
      <div class="article-body">
        <aside v-if="toc.length" class="toc">
          <div class="toc-inner">
            <h4>本文目录</h4>
            <a
              v-for="item in toc"
              :key="item.id"
              :href="`#${item.id}`"
              class="toc-link"
              :class="{ active: activeId === item.id }"
              @click.prevent="scrollTo(item.id)"
            >
              {{ item.text }}
            </a>
          </div>
        </aside>

        <div class="article-content" :class="{ 'has-toc': toc.length }">
          <MarkdownRenderer :source="post.content" />

          <div class="tags-block">
            <span class="tags-label">标签：</span>
            <TagBadge v-for="t in post.tags" :key="t" :tag="t" />
          </div>

          <div class="article-footer">
            <NuxtLink to="/posts" class="back-link">← 返回文章列表</NuxtLink>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </article>

    <!-- 相关推荐 -->
    <section v-if="related.length" class="container related">
      <div class="section-head">
        <div>
          <span class="eyebrow">Related</span>
          <h2>相关推荐</h2>
        </div>
      </div>
      <div class="related-grid">
        <PostCard v-for="p in related" :key="p.slug" :post="p" />
      </div>
    </section>
  </div>

  <!-- 404 -->
  <div v-else class="container not-found">
    <span class="nf-emoji">🧭</span>
    <h1>文章不存在</h1>
    <p class="text-muted">你访问的文章可能已被移动或删除。</p>
    <NuxtLink to="/posts" class="btn btn-primary" style="margin-top: 20px">回到文章列表</NuxtLink>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const slug = computed(() => route.params.slug as string)

const post = computed(() => usePost(slug.value))
const category = computed(() => (post.value ? useCategory(post.value.category) : undefined))
const formattedDate = computed(() => (post.value ? useFormatDate(post.value.date) : ''))
const related = computed(() => (post.value ? useRelatedPosts(post.value, 3) : []))

const { extractToc } = useMarkdown()
const toc = computed(() => (post.value ? extractToc(post.value.content) : []))

// 阅读进度 & 目录高亮
const progress = ref(0)
const activeId = ref('')

const onScroll = () => {
  const doc = document.documentElement
  const total = doc.scrollHeight - doc.clientHeight
  progress.value = total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0

  // 找到当前可视区的标题
  for (const item of [...toc.value].reverse()) {
    const el = document.getElementById(item.id)
    if (el && el.getBoundingClientRect().top < 140) {
      activeId.value = item.id
      return
    }
  }
  activeId.value = toc.value[0]?.id ?? ''
}

const scrollTo = (id: string) => {
  const el = document.getElementById(id)
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 90
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))

// SEO & 404 状态码
if (post.value) {
  useHead({
    title: `${post.value.title} · 求实博客`,
    meta: [{ name: 'description', content: post.value.excerpt }]
  })
} else {
  throw createError({ statusCode: 404, statusMessage: '文章不存在', fatal: true })
}
</script>

<style scoped>
.progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  background: var(--c-primary);
  z-index: 60;
  transition: width 0.1s linear;
}

.article {
  max-width: 820px;
  margin: 0 auto;
  padding: 0 24px;
}

.cover {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 176px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: 32px;
  position: relative;
}

.cover::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 28% 24%, rgba(255, 255, 255, 0.18), transparent 62%);
}

.cover-emoji {
  font-size: 3.2rem;
  filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.2));
}

.article-head {
  margin-bottom: 36px;
}

.article-head h1 {
  font-size: 2.1rem;
  font-weight: 800;
  line-height: 1.3;
  margin: 16px 0 14px;
  letter-spacing: -0.01em;
}

.lead {
  font-size: 1.1rem;
  color: var(--c-text-muted);
  line-height: 1.7;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid var(--c-border);
}

.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.88rem;
  color: var(--c-text-muted);
}

/* ---------- 正文布局 ---------- */
.article-body {
  display: flex;
  gap: 40px;
  align-items: flex-start;
}

.toc {
  position: sticky;
  top: 88px;
  flex: 0 0 200px;
  display: none;
}

.toc-inner {
  border-left: 2px solid var(--c-border);
  padding-left: 16px;
}

.toc h4 {
  font-size: 0.78rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--c-text-muted);
  margin-bottom: 12px;
}

.toc-link {
  display: block;
  font-size: 0.88rem;
  color: var(--c-text-muted);
  padding: 5px 0;
  line-height: 1.5;
  border-left: 2px solid transparent;
  margin-left: -18px;
  padding-left: 16px;
  transition: all var(--transition);
}

.toc-link:hover {
  color: var(--c-primary);
}

.toc-link.active {
  color: var(--c-primary);
  border-left-color: var(--c-primary);
  font-weight: 600;
}

.article-content {
  flex: 1;
  min-width: 0;
}

.article-content.has-toc .toc {
  display: block;
}

.tags-block {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 48px;
  padding: 24px 0;
  border-top: 1px solid var(--c-border);
}

.tags-label {
  font-size: 0.88rem;
  color: var(--c-text-muted);
}

.article-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 48px;
}

.back-link {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--c-text-soft);
}

.back-link:hover {
  color: var(--c-primary);
}

/* ---------- 相关 ---------- */
.related {
  padding: 40px 24px 80px;
  border-top: 1px solid var(--c-border);
  margin-top: 20px;
}

.related .section-head h2 {
  font-size: 1.4rem;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

/* ---------- 404 ---------- */
.not-found {
  text-align: center;
  padding: 120px 24px;
}

.nf-emoji {
  font-size: 3.5rem;
  display: block;
  margin-bottom: 16px;
}

.not-found h1 {
  font-size: 1.8rem;
  margin-bottom: 8px;
}

@media (max-width: 1024px) {
  .article-body {
    gap: 28px;
  }
}

@media (max-width: 880px) {
  .toc {
    display: none !important;
  }
  .article {
    max-width: 720px;
  }
  .article-head h1 {
    font-size: 1.6rem;
  }
  .related-grid {
    grid-template-columns: 1fr;
  }
}
</style>
