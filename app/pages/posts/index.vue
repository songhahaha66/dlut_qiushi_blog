<template>
  <div class="container page">
    <header class="page-head">
      <span class="eyebrow">All Posts</span>
      <h1>全部文章</h1>
      <p class="text-muted">共 {{ filtered.length }} 篇文章 · 按发布时间倒序排列</p>
    </header>

    <div class="filters">
      <button
        class="filter-chip"
        :class="{ active: activeCategory === 'all' }"
        @click="activeCategory = 'all'"
      >
        全部
        <span class="count">{{ allPosts.length }}</span>
      </button>
      <button
        v-for="c in categories"
        :key="c.slug"
        class="filter-chip"
        :class="{ active: activeCategory === c.slug }"
        @click="activeCategory = c.slug"
      >
        {{ c.emoji }} {{ c.name }}
        <span class="count">{{ usePostCountByCategory(c.slug) }}</span>
      </button>
    </div>

    <div v-if="filtered.length" class="grid grid-3">
      <PostCard v-for="p in filtered" :key="p.slug" :post="p" />
    </div>
    <div v-else class="empty-state">
      <span class="empty-emoji">🍃</span>
      <p>该分类下暂无文章。</p>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({ title: '全部文章 · 求实博客' })

const allPosts = useAllPosts()
const activeCategory = ref<string>('all')

const filtered = computed(() =>
  activeCategory.value === 'all'
    ? allPosts
    : allPosts.filter((p) => p.category === activeCategory.value)
)
</script>

<style scoped>
.page-head {
  text-align: center;
  margin-bottom: 32px;
}

.page-head h1 {
  font-size: 2.2rem;
  margin: 12px 0 8px;
}

.page-head p {
  font-size: 0.95rem;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: 40px;
}

.filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 16px;
  border-radius: var(--radius-full);
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--c-text-soft);
  background: var(--c-bg-elevated);
  border: 1px solid var(--c-border);
  transition: all var(--transition);
}

.filter-chip:hover {
  border-color: var(--c-primary);
  color: var(--c-primary);
}

.filter-chip.active {
  background: var(--c-primary);
  border-color: var(--c-primary);
  color: var(--c-text-invert);
}

.filter-chip .count {
  font-size: 0.74rem;
  padding: 1px 7px;
  border-radius: var(--radius-full);
  background: var(--c-bg-muted);
  color: var(--c-text-muted);
}

.filter-chip.active .count {
  background: rgba(255, 255, 255, 0.22);
  color: var(--c-text-invert);
}

.grid {
  display: grid;
  gap: 22px;
}

.grid-3 {
  grid-template-columns: repeat(3, 1fr);
}

.empty-state {
  text-align: center;
  padding: 80px 0;
  color: var(--c-text-muted);
}

.empty-emoji {
  font-size: 3rem;
  display: block;
  margin-bottom: 12px;
}

@media (max-width: 980px) {
  .grid-3 {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .page-head h1 {
    font-size: 1.7rem;
  }
  .grid-3 {
    grid-template-columns: 1fr;
  }
}
</style>
