<template>
  <div>
    <!-- Hero -->
    <section class="hero">
      <div class="container hero-inner">
        <div class="hero-text">
          <span class="eyebrow">大连理工大学软件学院</span>
          <h1>把学到的，<br />写成文章留下来</h1>
          <p class="hero-desc">
            求实博客是一个用 Nuxt 3 + Vue 3 + TypeScript 写的轻量博客系统，
            收录前端工程、协作方法与学习心得。没有花哨的特效，只想把每一篇内容讲清楚。
          </p>
          <div class="hero-actions">
            <NuxtLink to="/posts" class="btn btn-primary">浏览全部文章</NuxtLink>
            <NuxtLink to="/about" class="btn btn-ghost">关于本站</NuxtLink>
          </div>

          <div class="hero-stats">
            <div class="stat">
              <strong>{{ allPosts.length }}</strong>
              <span>篇文章</span>
            </div>
            <div class="stat">
              <strong>{{ categories.length }}</strong>
              <span>个分类</span>
            </div>
            <div class="stat">
              <strong>{{ tags.length }}</strong>
              <span>个标签</span>
            </div>
          </div>
        </div>

        <!-- 最新发布 面板 -->
        <div class="hero-panel card">
          <div class="panel-head">
            <span>最新发布</span>
            <NuxtLink to="/posts">查看全部 →</NuxtLink>
          </div>
          <NuxtLink
            v-for="p in latest.slice(0, 4)"
            :key="p.slug"
            :to="`/posts/${p.slug}`"
            class="panel-row"
          >
            <span class="panel-emoji" :style="{ background: p.gradient }">{{ p.emoji }}</span>
            <span class="panel-main">
              <span class="panel-title">{{ p.title }}</span>
              <span class="panel-meta">{{ useCategory(p.category)?.name }} · {{ p.readingTime }} 分钟</span>
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 精选 -->
    <section class="container section">
      <div class="section-head">
        <div>
          <span class="eyebrow">Featured</span>
          <h2>精选文章</h2>
        </div>
        <NuxtLink to="/posts">查看全部 →</NuxtLink>
      </div>
      <div class="grid grid-2">
        <PostCard v-for="p in featured" :key="p.slug" :post="p" />
      </div>
    </section>

    <!-- 最新 -->
    <section class="container section">
      <div class="section-head">
        <div>
          <span class="eyebrow">Latest</span>
          <h2>最新发布</h2>
        </div>
        <NuxtLink to="/posts">全部文章 →</NuxtLink>
      </div>
      <div class="grid grid-3">
        <PostCard v-for="p in latest" :key="p.slug" :post="p" />
      </div>
    </section>

    <!-- 分类 -->
    <section class="container section">
      <div class="section-head">
        <div>
          <span class="eyebrow">Categories</span>
          <h2>探索分类</h2>
        </div>
        <NuxtLink to="/categories">所有分类 →</NuxtLink>
      </div>
      <div class="cat-grid">
        <NuxtLink
          v-for="c in categories"
          :key="c.slug"
          :to="`/categories/${c.slug}`"
          class="cat-card card"
        >
          <span class="cat-emoji">{{ c.emoji }}</span>
          <h3>{{ c.name }}</h3>
          <p>{{ c.description }}</p>
          <span class="cat-count">{{ usePostCountByCategory(c.slug) }} 篇文章</span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const allPosts = useAllPosts()
const featured = useFeaturedPosts()
const latest = computed(() => allPosts.slice(0, 6))
const tags = useAllTags()
const categories = useCategories()
</script>

<style scoped>
/* ---------- Hero ---------- */
.hero {
  border-bottom: 1px solid var(--c-border);
  background: var(--c-bg);
}

.hero-inner {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 48px;
  align-items: center;
  padding: 64px 24px 68px;
}

.hero-text h1 {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 16px 0 18px;
  line-height: 1.22;
  letter-spacing: -0.01em;
}

.hero-desc {
  font-size: 1.04rem;
  color: var(--c-text-soft);
  max-width: 500px;
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  gap: 12px;
  margin-top: 26px;
  flex-wrap: wrap;
}

.hero-stats {
  display: flex;
  gap: 36px;
  margin-top: 40px;
  padding-top: 28px;
  border-top: 1px solid var(--c-border);
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat strong {
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--c-text);
  line-height: 1;
}

.stat span {
  font-size: 0.84rem;
  color: var(--c-text-muted);
  margin-top: 5px;
}

/* ---------- 最新发布 面板 ---------- */
.hero-panel {
  padding: 8px;
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px 10px;
}

.panel-head span {
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  color: var(--c-text-muted);
}

.panel-head a {
  font-size: 0.84rem;
}

.panel-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-radius: var(--radius-md);
  color: var(--c-text);
  transition: background var(--transition);
}

.panel-row:hover {
  background: var(--c-surface-hover);
}

.panel-emoji {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-sm);
  font-size: 1.15rem;
  flex-shrink: 0;
}

.panel-main {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.panel-title {
  font-size: 0.94rem;
  font-weight: 500;
  color: var(--c-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.panel-meta {
  font-size: 0.78rem;
  color: var(--c-text-muted);
  margin-top: 2px;
}

/* ---------- 通用 section ---------- */
.section {
  padding: 52px 24px;
}

.grid {
  display: grid;
  gap: 20px;
}

.grid-2 {
  grid-template-columns: repeat(2, 1fr);
}

.grid-3 {
  grid-template-columns: repeat(3, 1fr);
}

/* ---------- 分类卡片 ---------- */
.cat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.cat-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 22px 20px;
  color: var(--c-text);
}

.cat-card:hover {
  border-color: var(--c-border-strong);
  box-shadow: var(--shadow-sm);
}

.cat-emoji {
  font-size: 1.7rem;
  margin-bottom: 2px;
}

.cat-card h3 {
  font-size: 1.05rem;
}

.cat-card p {
  font-size: 0.86rem;
  color: var(--c-text-muted);
  line-height: 1.6;
  flex: 1;
}

.cat-count {
  font-size: 0.8rem;
  color: var(--c-primary);
  margin-top: 4px;
}

/* ---------- 响应式 ---------- */
@media (max-width: 980px) {
  .hero-inner {
    grid-template-columns: 1fr;
    gap: 36px;
    padding: 48px 24px 52px;
  }
  .hero-text h1 {
    font-size: 2rem;
  }
  .grid-3 {
    grid-template-columns: repeat(2, 1fr);
  }
  .cat-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .hero-text h1 {
    font-size: 1.7rem;
  }
  .hero-stats {
    gap: 22px;
  }
  .grid-2,
  .grid-3 {
    grid-template-columns: 1fr;
  }
}
</style>
