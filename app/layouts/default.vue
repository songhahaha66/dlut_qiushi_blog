<template>
  <div class="layout">
    <header class="header">
      <div class="container header-inner">
        <NuxtLink to="/" class="brand">
          <span class="brand-mark">求</span>
          <span class="brand-text">
            <strong>求实博客</strong>
            <small>Qiushi Blog</small>
          </span>
        </NuxtLink>

        <nav class="nav" :class="{ open: menuOpen }">
          <NuxtLink to="/" class="nav-link" @click="menuOpen = false">首页</NuxtLink>
          <NuxtLink to="/posts" class="nav-link" @click="menuOpen = false">文章</NuxtLink>
          <NuxtLink to="/categories" class="nav-link" @click="menuOpen = false">分类</NuxtLink>
          <NuxtLink to="/archive" class="nav-link" @click="menuOpen = false">归档</NuxtLink>
          <NuxtLink to="/about" class="nav-link" @click="menuOpen = false">关于</NuxtLink>
        </nav>

        <div class="actions">
          <button class="icon-btn search-btn" title="搜索" aria-label="搜索" @click="searchOpen = true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
          <ThemeToggle />
          <button class="icon-btn menu-btn" title="菜单" aria-label="菜单" @click="menuOpen = !menuOpen">
            <svg v-if="!menuOpen" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            <svg v-else viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
      </div>
    </header>

    <main class="main">
      <slot />
    </main>

    <footer class="footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <span class="brand-mark sm">求</span>
          <div>
            <strong>求实博客</strong>
            <p>记录技术成长，分享学习所得。</p>
          </div>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>导航</h4>
            <NuxtLink to="/">首页</NuxtLink>
            <NuxtLink to="/posts">全部文章</NuxtLink>
            <NuxtLink to="/archive">归档</NuxtLink>
          </div>
          <div class="footer-col">
            <h4>主题</h4>
            <NuxtLink to="/categories/frontend">前端开发</NuxtLink>
            <NuxtLink to="/categories/engineering">工程化</NuxtLink>
            <NuxtLink to="/categories/learning">学习方法</NuxtLink>
          </div>
          <div class="footer-col">
            <h4>关于</h4>
            <NuxtLink to="/about">关于本站</NuxtLink>
            <a href="https://nuxt.com" target="_blank" rel="noopener">由 Nuxt 驱动</a>
          </div>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>© 2026 求实博客 · 大连理工大学软件学院</span>
        <span>信息技术实践与拓展课程项目</span>
      </div>
    </footer>

    <ClientOnly>
      <SearchModal v-if="searchOpen" @close="searchOpen = false" />
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
// 移动端菜单与搜索弹窗的本地状态
const menuOpen = ref(false)
const searchOpen = ref(false)

// 路由切换时关闭移动菜单
const route = useRoute()
watch(() => route.fullPath, () => {
  menuOpen.value = false
})
</script>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main {
  flex: 1;
}

/* ---------- 头部 ---------- */
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: color-mix(in srgb, var(--c-bg) 88%, transparent);
  backdrop-filter: saturate(180%) blur(12px);
  border-bottom: 1px solid var(--c-border);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  gap: 16px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--c-text);
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--c-primary);
  color: #fff;
  font-weight: 700;
  font-size: 1.2rem;
  font-family: var(--font-serif);
  box-shadow: var(--shadow-sm);
}

.brand-mark.sm {
  width: 34px;
  height: 34px;
  font-size: 1.05rem;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.brand-text strong {
  font-size: 1.05rem;
  font-weight: 700;
}

.brand-text small {
  font-size: 0.7rem;
  color: var(--c-text-muted);
  letter-spacing: 0.1em;
}

.nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link {
  padding: 7px 14px;
  border-radius: var(--radius-full);
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--c-text-soft);
  transition: all var(--transition);
}

.nav-link:hover {
  color: var(--c-primary);
  background: var(--c-primary-soft);
}

.router-link-exact-active {
  color: var(--c-primary);
  background: var(--c-primary-soft);
  font-weight: 600;
}

.actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-full);
  color: var(--c-text-soft);
  border: 1px solid var(--c-border);
  background: var(--c-bg-elevated);
  transition: all var(--transition);
}

.icon-btn:hover {
  color: var(--c-primary);
  border-color: var(--c-primary);
}

.menu-btn {
  display: none;
}

/* ---------- 底部 ---------- */
.footer {
  margin-top: 40px;
  border-top: 1px solid var(--c-border);
  background: var(--c-bg-elevated);
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  gap: 40px;
  padding: 48px 24px 32px;
}

.footer-brand {
  display: flex;
  gap: 12px;
  align-items: center;
}

.footer-brand strong {
  font-size: 1.05rem;
}

.footer-brand p {
  font-size: 0.88rem;
  color: var(--c-text-muted);
  margin-top: 2px;
}

.footer-cols {
  display: flex;
  gap: 56px;
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer-col h4 {
  font-size: 0.82rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--c-text-muted);
  margin-bottom: 6px;
}

.footer-col a {
  font-size: 0.92rem;
  color: var(--c-text-soft);
}

.footer-col a:hover {
  color: var(--c-primary);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  padding: 18px 24px;
  border-top: 1px solid var(--c-border);
  font-size: 0.82rem;
  color: var(--c-text-muted);
}

/* ---------- 响应式 ---------- */
@media (max-width: 860px) {
  .menu-btn {
    display: inline-flex;
  }

  .nav {
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    padding: 12px 18px 18px;
    background: var(--c-bg-elevated);
    border-bottom: 1px solid var(--c-border);
    box-shadow: var(--shadow-md);
    transform: translateY(-12px);
    opacity: 0;
    pointer-events: none;
    transition: all var(--transition);
  }

  .nav.open {
    transform: translateY(0);
    opacity: 1;
    pointer-events: auto;
  }

  .nav-link {
    padding: 12px 14px;
    border-radius: var(--radius-md);
  }

  .brand-text small {
    display: none;
  }

  .footer-inner {
    flex-direction: column;
    gap: 32px;
  }

  .footer-cols {
    gap: 32px;
    flex-wrap: wrap;
  }

  .footer-bottom {
    flex-direction: column;
  }
}
</style>
