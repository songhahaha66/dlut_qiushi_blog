<template>
  <div v-if="category" class="container page">
    <header class="cat-head">
      <NuxtLink to="/categories" class="back">← 所有分类</NuxtLink>
      <span class="cat-emoji">{{ category.emoji }}</span>
      <h1>{{ category.name }}</h1>
      <p class="text-muted">{{ category.description }} · 共 {{ list.length }} 篇</p>
    </header>

    <div v-if="list.length" class="grid">
      <PostCard v-for="p in list" :key="p.slug" :post="p" />
    </div>
    <div v-else class="empty-state">
      <span class="empty-emoji">🍃</span>
      <p>该分类下暂无文章。</p>
    </div>
  </div>

  <div v-else class="container not-found">
    <span class="nf-emoji">🧭</span>
    <h1>分类不存在</h1>
    <NuxtLink to="/categories" class="btn btn-primary" style="margin-top: 20px">查看所有分类</NuxtLink>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const slug = computed(() => route.params.slug as string)

const category = computed(() => useCategory(slug.value))
const list = computed(() => usePostsByCategory(slug.value))

if (category.value) {
  useHead({ title: `${category.value.name} · 求实博客` })
} else {
  throw createError({ statusCode: 404, statusMessage: '分类不存在', fatal: true })
}
</script>

<style scoped>
.cat-head {
  text-align: center;
  margin-bottom: 40px;
}
.back {
  display: inline-block;
  font-size: 0.88rem;
  color: var(--c-text-muted);
  margin-bottom: 16px;
}
.back:hover {
  color: var(--c-primary);
}
.cat-emoji {
  font-size: 3rem;
  display: block;
  margin-bottom: 8px;
}
.cat-head h1 {
  font-size: 2.2rem;
  margin-bottom: 8px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}
.empty-state,
.not-found {
  text-align: center;
  padding: 80px 0;
  color: var(--c-text-muted);
}
.empty-emoji,
.nf-emoji {
  font-size: 3rem;
  display: block;
  margin-bottom: 12px;
}
@media (max-width: 980px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
