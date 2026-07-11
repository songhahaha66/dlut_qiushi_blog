<template>
  <div class="container page">
    <header class="page-head">
      <span class="eyebrow">Archive</span>
      <h1>文章归档</h1>
      <p class="text-muted">共 {{ total }} 篇文章，按年份整理。</p>
    </header>

    <div class="timeline">
      <section v-for="group in archive" :key="group.year" class="year-group">
        <div class="year-side">
          <span class="year-num">{{ group.year }}</span>
          <span class="year-count">{{ group.posts.length }} 篇</span>
        </div>
        <ul class="year-list">
          <li v-for="p in group.posts" :key="p.slug">
            <NuxtLink :to="`/posts/${p.slug}`" class="archive-item">
              <span class="archive-date">{{ p.date.slice(5) }}</span>
              <span class="archive-emoji">{{ p.emoji }}</span>
              <span class="archive-title">{{ p.title }}</span>
              <span class="archive-cat">{{ useCategory(p.category)?.name }}</span>
            </NuxtLink>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({ title: '归档 · 求实博客' })

const archive = useArchive()
const total = useAllPosts().length
</script>

<style scoped>
.page-head {
  text-align: center;
  margin-bottom: 48px;
}
.page-head h1 {
  font-size: 2.2rem;
  margin: 12px 0 8px;
}
.timeline {
  max-width: 760px;
  margin: 0 auto;
}
.year-group {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 32px;
  margin-bottom: 48px;
}
.year-side {
  position: sticky;
  top: 88px;
  align-self: start;
  text-align: right;
  border-right: 2px solid var(--c-border);
  padding-right: 18px;
}
.year-num {
  display: block;
  font-size: 1.9rem;
  font-weight: 800;
  color: var(--c-primary);
  line-height: 1;
}
.year-count {
  display: block;
  font-size: 0.8rem;
  color: var(--c-text-muted);
  margin-top: 6px;
}
.year-list {
  display: flex;
  flex-direction: column;
}
.archive-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: var(--radius-md);
  color: var(--c-text);
  transition: all var(--transition);
}
.archive-item:hover {
  background: var(--c-bg-elevated);
  box-shadow: var(--shadow-sm);
  transform: translateX(4px);
}
.archive-date {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--c-text-muted);
  flex-shrink: 0;
}
.archive-emoji {
  font-size: 1.1rem;
  flex-shrink: 0;
}
.archive-title {
  flex: 1;
  font-weight: 500;
}
.archive-cat {
  font-size: 0.78rem;
  color: var(--c-text-muted);
  padding: 2px 10px;
  border-radius: var(--radius-full);
  background: var(--c-bg-muted);
  flex-shrink: 0;
}
@media (max-width: 600px) {
  .year-group {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .year-side {
    position: static;
    text-align: left;
    border-right: none;
    padding-right: 0;
    display: flex;
    align-items: baseline;
    gap: 12px;
  }
  .archive-cat {
    display: none;
  }
}
</style>
