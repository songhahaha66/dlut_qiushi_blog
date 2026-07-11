<template>
  <div class="container page about">
    <header class="about-head">
      <span class="eyebrow">About</span>
      <h1>关于求实博客</h1>
      <p class="lead">
        一个为「信息技术实践与拓展」课程打造的个人博客系统，<br />
        记录我们从需求到交付的完整实践过程。
      </p>
    </header>

    <section class="card block">
      <h2>项目简介</h2>
      <p>
        <strong>求实博客（Qiushi Blog）</strong>是一个使用 Nuxt 3 + Vue 3 + TypeScript 构建的轻量、响应式博客系统。
        它支持文章列表与详情、分类与标签筛选、关键词搜索、暗色模式、文章目录与阅读进度等功能。
        整个项目不依赖额外的 Markdown 引擎或内容管理后端——文章以 TypeScript 数据文件集中维护，
        正文由一套自研的零依赖 Markdown 解析器渲染，力求"每一行代码都可被解释"。
      </p>
    </section>

    <section class="card block">
      <h2>技术栈</h2>
      <div class="tech-grid">
        <div class="tech"><span class="t-emoji">🟢</span><div><strong>Vue 3</strong><small>组合式 API，逻辑复用</small></div></div>
        <div class="tech"><span class="t-emoji">💚</span><div><strong>Nuxt 3</strong><small>文件路由、SSR/SSG</small></div></div>
        <div class="tech"><span class="t-emoji">🔷</span><div><strong>TypeScript</strong><small>类型安全的数据契约</small></div></div>
        <div class="tech"><span class="t-emoji">🎨</span><div><strong>CSS 变量</strong><small>原生主题系统</small></div></div>
        <div class="tech"><span class="t-emoji">📝</span><div><strong>自研 Markdown</strong><small>零依赖解析器</small></div></div>
        <div class="tech"><span class="t-emoji">🌙</span><div><strong>暗色模式</strong><small>无闪烁切换</small></div></div>
      </div>
    </section>

    <section class="card block">
      <h2>核心功能</h2>
      <ul class="feature-list">
        <li><span class="check">✓</span>首页 Hero、精选与最新文章、分类导航</li>
        <li><span class="check">✓</span>文章列表按分类实时筛选</li>
        <li><span class="check">✓</span>文章详情：封面、目录、阅读进度、相关推荐</li>
        <li><span class="check">✓</span>分类 / 标签聚合页</li>
        <li><span class="check">✓</span>关键词搜索（标题、摘要、标签）</li>
        <li><span class="check">✓</span>按年份的时间线归档</li>
        <li><span class="check">✓</span>明暗双主题，跟随系统、无刷新闪烁</li>
        <li><span class="check">✓</span>完整响应式，适配桌面与移动端</li>
      </ul>
    </section>

    <section class="card block quote-block">
      <p class="quote">
        "教，是最好的学。"
      </p>
      <span class="quote-by">—— 这也是我们坚持写博客、并把项目开源的原因</span>
    </section>

    <section class="about-cta">
      <h2>开始阅读</h2>
      <p class="text-muted">从最新发布开始，或者按主题探索。</p>
      <div class="cta-actions">
        <NuxtLink to="/posts" class="btn btn-primary">浏览全部文章</NuxtLink>
        <NuxtLink to="/archive" class="btn btn-ghost">查看归档</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: '关于 · 求实博客' })
</script>

<style scoped>
.about {
  max-width: 820px;
}
.about-head {
  text-align: center;
  margin-bottom: 40px;
}
.about-head h1 {
  font-size: 2.4rem;
  margin: 12px 0 16px;
}
.lead {
  font-size: 1.1rem;
  color: var(--c-text-muted);
  line-height: 1.7;
}
.block {
  padding: 32px;
  margin-bottom: 24px;
}
.block h2 {
  font-size: 1.35rem;
  margin-bottom: 18px;
}
.block p {
  color: var(--c-text-soft);
  line-height: 1.85;
}
.tech-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.tech {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);
}
.t-emoji {
  font-size: 1.6rem;
}
.tech strong {
  display: block;
  font-size: 0.98rem;
}
.tech small {
  color: var(--c-text-muted);
  font-size: 0.82rem;
}
.feature-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px 24px;
}
.feature-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: var(--c-text-soft);
  font-size: 0.96rem;
}
.check {
  color: var(--c-success);
  font-weight: 700;
  flex-shrink: 0;
}
.quote-block {
  text-align: center;
  background: var(--c-primary-soft);
  border-color: transparent;
}
.quote {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  color: var(--c-text);
  line-height: 1.6;
}
.quote-by {
  display: block;
  margin-top: 12px;
  color: var(--c-text-muted);
  font-size: 0.9rem;
}
.about-cta {
  text-align: center;
  padding: 32px 0 16px;
}
.about-cta h2 {
  font-size: 1.5rem;
  margin-bottom: 8px;
}
.cta-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 22px;
  flex-wrap: wrap;
}
@media (max-width: 600px) {
  .tech-grid {
    grid-template-columns: 1fr;
  }
  .feature-list {
    grid-template-columns: 1fr;
  }
  .block {
    padding: 24px 20px;
  }
}
</style>
