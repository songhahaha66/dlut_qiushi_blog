<template>
  <div class="err-wrap">
    <div class="container err">
      <span class="code">{{ error?.statusCode || 500 }}</span>
      <span class="emoji">{{ emoji }}</span>
      <h1>{{ title }}</h1>
      <p class="text-muted">{{ message }}</p>
      <div class="err-actions">
        <button class="btn btn-primary" @click="handleError('/')">返回首页</button>
        <button class="btn btn-ghost" @click="$router.push('/posts')">浏览文章</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const emoji = computed(() => (props.error?.statusCode === 404 ? '🧭' : '🛠️'))
const title = computed(() => (props.error?.statusCode === 404 ? '页面走丢了' : '出了点问题'))
const message = computed(
  () =>
    props.error?.statusMessage ||
    (props.error?.statusCode === 404
      ? '你访问的页面可能已被移动或删除。'
      : '服务器开小差了，请稍后再试。')
)

const handleError = (path: string) => clearError({ redirect: path })

// 错误页也保持标题正确
useHead({ title: `${props.error?.statusCode || '错误'} · 求实博客` })
</script>

<style scoped>
.err-wrap {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-bg);
  padding: 24px;
}
.err {
  text-align: center;
  max-width: 460px;
}
.code {
  font-size: 5.5rem;
  font-weight: 800;
  line-height: 1;
  color: var(--c-primary);
  letter-spacing: -0.04em;
}
.emoji {
  font-size: 3rem;
  margin-left: 8px;
}
.err h1 {
  font-size: 1.6rem;
  margin: 16px 0 8px;
}
.err p {
  margin-bottom: 24px;
}
.err-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}
</style>
