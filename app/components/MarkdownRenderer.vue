<template>
  <!-- 内容来自可信数据源 data/posts.ts，经自研解析器转义后渲染 -->
  <div class="markdown" v-html="html" />
</template>

<script setup lang="ts">
const props = defineProps<{ source: string }>()

const { render } = useMarkdown()
const html = computed(() => render(props.source))
</script>

<style scoped>
.markdown {
  font-size: 1.06rem;
  color: var(--c-text-soft);
  line-height: 1.85;
}

.markdown :deep(h2) {
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--c-text);
  margin: 2.2em 0 0.8em;
  padding-bottom: 0.4em;
  border-bottom: 1px solid var(--c-border);
  position: relative;
}

.markdown :deep(h2)::before {
  content: '';
  position: absolute;
  left: -14px;
  top: 0.35em;
  width: 4px;
  height: 1.1em;
  background: var(--c-primary);
  border-radius: 4px;
}

.markdown :deep(h3) {
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--c-text);
  margin: 1.8em 0 0.6em;
}

.markdown :deep(p) {
  margin: 0.9em 0;
}

.markdown :deep(strong) {
  color: var(--c-text);
  font-weight: 700;
}

.markdown :deep(a) {
  color: var(--c-primary);
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: var(--c-primary-soft);
}

.markdown :deep(a:hover) {
  text-decoration-color: var(--c-primary);
}

.markdown :deep(code) {
  font-family: var(--font-mono);
  font-size: 0.88em;
  background: var(--c-bg-muted);
  color: var(--c-accent);
  padding: 0.15em 0.4em;
  border-radius: 5px;
  border: 1px solid var(--c-border);
}

.markdown :deep(.md-code) {
  background: var(--c-bg-muted);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);
  padding: 18px 20px;
  overflow-x: auto;
  margin: 1.4em 0;
  font-size: 0.9rem;
  line-height: 1.65;
}

.markdown :deep(.md-code code) {
  background: none;
  border: none;
  color: var(--c-text);
  padding: 0;
  font-size: inherit;
}

.markdown :deep(blockquote) {
  margin: 1.4em 0;
  padding: 0.6em 1.1em;
  border-left: 4px solid var(--c-primary);
  background: var(--c-primary-soft);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  color: var(--c-text-soft);
}

.markdown :deep(blockquote p) {
  margin: 0.3em 0;
}

.markdown :deep(ul),
.markdown :deep(ol) {
  margin: 1em 0;
  padding-left: 1.6em;
}

.markdown :deep(li) {
  margin: 0.4em 0;
}

.markdown :deep(ul li)::marker {
  color: var(--c-primary);
}

.markdown :deep(ol li)::marker {
  color: var(--c-primary);
  font-weight: 600;
}

.markdown :deep(hr) {
  border: none;
  border-top: 1px solid var(--c-border);
  margin: 2em 0;
}

.markdown :deep(.md-table-wrap) {
  overflow-x: auto;
  margin: 1.4em 0;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);
}

.markdown :deep(table) {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
}

.markdown :deep(th),
.markdown :deep(td) {
  padding: 10px 14px;
  text-align: left;
  border-bottom: 1px solid var(--c-border);
}

.markdown :deep(th) {
  background: var(--c-bg-muted);
  font-weight: 600;
  color: var(--c-text);
  white-space: nowrap;
}

.markdown :deep(tbody tr:last-child td) {
  border-bottom: none;
}

.markdown :deep(tbody tr:hover td) {
  background: var(--c-surface-hover);
}

.markdown :deep(td code) {
  white-space: nowrap;
}
</style>
