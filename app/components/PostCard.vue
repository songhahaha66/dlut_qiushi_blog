<template>
  <article class="post-card card" :class="{ featured: post.featured }">
    <NuxtLink :to="`/posts/${post.slug}`" class="cover" :style="{ background: post.gradient }">
      <span class="cover-emoji">{{ post.emoji }}</span>
      <span v-if="post.featured" class="cover-pin">精选</span>
    </NuxtLink>

    <div class="body">
      <div class="meta-top">
        <NuxtLink :to="`/categories/${post.category}`" class="badge badge-category">
          {{ category?.emoji }} {{ category?.name }}
        </NuxtLink>
        <span class="dot">{{ formattedDate }}</span>
      </div>

      <h3 class="title">
        <NuxtLink :to="`/posts/${post.slug}`">{{ post.title }}</NuxtLink>
      </h3>

      <p class="excerpt">{{ post.excerpt }}</p>

      <div class="meta-bottom">
        <div class="tags">
          <TagBadge v-for="t in post.tags.slice(0, 3)" :key="t" :tag="t" />
        </div>
        <span class="reading">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
          {{ post.readingTime }} 分钟
        </span>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Post } from '~/types/post'

const props = defineProps<{ post: Post }>()

const category = computed(() => useCategory(props.post.category))
const formattedDate = computed(() => useFormatDate(props.post.date))
</script>

<style scoped>
.post-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.post-card:hover {
  border-color: var(--c-border-strong);
  box-shadow: var(--shadow-sm);
  transform: translateY(-2px);
}

.cover {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 150px;
  overflow: hidden;
}

.post-card.featured .cover {
  height: 180px;
}

.cover::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.25), transparent 60%);
}

.cover-emoji {
  font-size: 2.6rem;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.18));
  transition: transform var(--transition);
}

.post-card:hover .cover-emoji {
  transform: scale(1.06);
}

.cover-pin {
  position: absolute;
  top: 12px;
  right: 12px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #fff;
  background: rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(4px);
  padding: 3px 10px;
  border-radius: var(--radius-full);
}

.body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 22px 22px;
  flex: 1;
}

.meta-top {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.dot {
  font-size: 0.82rem;
  color: var(--c-text-muted);
}

.title {
  font-size: 1.2rem;
  line-height: 1.4;
  font-weight: 700;
}

.title a {
  color: var(--c-text);
}

.title a:hover {
  color: var(--c-primary);
}

.excerpt {
  color: var(--c-text-muted);
  font-size: 0.94rem;
  line-height: 1.7;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.meta-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 4px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.reading {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.8rem;
  color: var(--c-text-muted);
  white-space: nowrap;
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .cover {
    height: 120px;
  }
  .cover-emoji {
    font-size: 2.4rem;
  }
  .body {
    padding: 16px 18px 18px;
  }
  .title {
    font-size: 1.08rem;
  }
}
</style>
