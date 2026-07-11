<template>
  <div class="search-overlay" @click.self="emit('close')" @keydown.esc="emit('close')">
    <div class="search-panel">
      <div class="search-input-wrap">
        <svg class="search-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
        <input
          ref="inputEl"
          v-model="keyword"
          type="text"
          placeholder="搜索文章标题、摘要或标签…"
          class="search-input"
        />
        <kbd class="esc-hint">ESC</kbd>
      </div>

      <div class="search-results">
        <p v-if="keyword && results.length === 0" class="empty">
          没有找到与「{{ keyword }}」相关的文章。
        </p>
        <p v-else-if="!keyword" class="empty subtle">
          输入关键词开始搜索，例如「Nuxt」「Vue」「复习」。
        </p>

        <NuxtLink
          v-for="r in results"
          :key="r.slug"
          :to="`/posts/${r.slug}`"
          class="result"
          @click="emit('close')"
        >
          <span class="result-emoji" :style="{ background: r.gradient }">{{ r.emoji }}</span>
          <span class="result-main">
            <strong>{{ r.title }}</strong>
            <span class="result-meta">{{ categoryName(r.category) }} · {{ r.readingTime }} 分钟</span>
          </span>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ close: [] }>()

const keyword = ref('')
const inputEl = ref<HTMLInputElement | null>(null)

const results = computed(() => useSearchPosts(keyword.value))

const categoryName = (slug: string) => useCategory(slug)?.name ?? slug

onMounted(() => {
  inputEl.value?.focus()
  document.body.style.overflow = 'hidden'
})

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<style scoped>
.search-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(10, 12, 16, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 9vh 18px 0;
}

.search-panel {
  width: 100%;
  max-width: 600px;
  background: var(--c-bg-elevated);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.search-input-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 18px;
  border-bottom: 1px solid var(--c-border);
}

.search-icon {
  color: var(--c-text-muted);
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  background: none;
  font-size: 1.05rem;
  color: var(--c-text);
}

.search-input::placeholder {
  color: var(--c-text-muted);
}

.esc-hint {
  font-size: 0.72rem;
  font-family: var(--font-mono);
  padding: 3px 7px;
  border: 1px solid var(--c-border);
  border-radius: 6px;
  color: var(--c-text-muted);
  flex-shrink: 0;
}

.search-results {
  max-height: 56vh;
  overflow-y: auto;
  padding: 8px;
}

.empty {
  padding: 28px 16px;
  text-align: center;
  color: var(--c-text-soft);
  font-size: 0.95rem;
}

.empty.subtle {
  color: var(--c-text-muted);
}

.result {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 14px;
  border-radius: var(--radius-md);
  color: var(--c-text);
  transition: background var(--transition);
}

.result:hover {
  background: var(--c-surface-hover);
}

.result-emoji {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  font-size: 1.3rem;
  flex-shrink: 0;
}

.result-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.result-main strong {
  font-size: 0.98rem;
  font-weight: 600;
}

.result-meta {
  font-size: 0.8rem;
  color: var(--c-text-muted);
}
</style>
