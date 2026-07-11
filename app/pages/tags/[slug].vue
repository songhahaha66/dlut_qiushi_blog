<template>
  <div class="container page">
    <header class="tag-head">
      <NuxtLink to="/posts" class="back">← 全部文章</NuxtLink>
      <h1><span class="hash">#</span>{{ tag }}</h1>
      <p class="text-muted">共 {{ list.length }} 篇带有该标签的文章</p>
    </header>

    <div v-if="list.length" class="grid">
      <PostCard v-for="p in list" :key="p.slug" :post="p" />
    </div>
    <div v-else class="empty-state">
      <span class="empty-emoji">🔍</span>
      <p>没有找到带有该标签的文章。</p>
    </div>

    <div class="all-tags">
      <span class="text-muted" style="font-size: 0.88rem; margin-right: 8px">其他标签：</span>
      <TagBadge v-for="t in otherTags" :key="t.name" :tag="t.name" />
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const tag = computed(() => decodeURIComponent(route.params.slug as string))

const list = computed(() => usePostsByTag(tag.value))
const otherTags = computed(() => useAllTags().filter((t) => t.name !== tag.value).slice(0, 12))

useHead({ title: () => `#${tag.value} · 求实博客` })
</script>

<style scoped>
.tag-head {
  margin-bottom: 36px;
}
.back {
  display: inline-block;
  font-size: 0.88rem;
  color: var(--c-text-muted);
  margin-bottom: 14px;
}
.back:hover {
  color: var(--c-primary);
}
.tag-head h1 {
  font-size: 2rem;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 8px;
}
.hash {
  color: var(--c-primary);
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  margin-bottom: 48px;
}
.all-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding-top: 32px;
  border-top: 1px solid var(--c-border);
}
.empty-state {
  text-align: center;
  padding: 60px 0;
  color: var(--c-text-muted);
}
.empty-emoji {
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
