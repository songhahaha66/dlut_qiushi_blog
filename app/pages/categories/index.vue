<template>
  <div class="container page">
    <header class="page-head">
      <span class="eyebrow">Categories</span>
      <h1>浏览分类</h1>
      <p class="text-muted">按主题归类，快速找到你感兴趣的内容。</p>
    </header>

    <div class="cat-grid">
      <NuxtLink
        v-for="c in categories"
        :key="c.slug"
        :to="`/categories/${c.slug}`"
        class="cat-card card"
      >
        <span class="cat-emoji">{{ c.emoji }}</span>
        <h2>{{ c.name }}</h2>
        <p>{{ c.description }}</p>
        <span class="cat-count">{{ usePostCountByCategory(c.slug) }} 篇文章 →</span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({ title: '分类 · 求实博客' })
const categories = useCategories()
</script>

<style scoped>
.page-head {
  text-align: center;
  margin-bottom: 40px;
}
.page-head h1 {
  font-size: 2.2rem;
  margin: 12px 0 8px;
}
.cat-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}
.cat-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 28px 26px;
  color: var(--c-text);
}
.cat-card:hover {
  border-color: var(--c-primary);
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}
.cat-emoji {
  font-size: 2.4rem;
}
.cat-card h2 {
  font-size: 1.3rem;
}
.cat-card p {
  color: var(--c-text-muted);
  font-size: 0.94rem;
  flex: 1;
}
.cat-count {
  color: var(--c-primary);
  font-weight: 600;
  font-size: 0.9rem;
}
@media (max-width: 600px) {
  .cat-grid {
    grid-template-columns: 1fr;
  }
}
</style>
