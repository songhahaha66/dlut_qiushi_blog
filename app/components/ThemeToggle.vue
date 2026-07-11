<template>
  <button
    class="theme-toggle"
    :title="theme === 'light' ? '切换到暗色模式' : '切换到亮色模式'"
    :aria-label="theme === 'light' ? '切换到暗色模式' : '切换到亮色模式'"
    @click="toggle"
  >
    <span class="icon" v-html="theme === 'light' ? iconMoon : iconSun" />
  </button>
</template>

<script setup lang="ts">
const { theme, toggle } = useTheme()

const iconMoon =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
const iconSun =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
</script>

<style scoped>
.theme-toggle {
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

.theme-toggle:hover {
  color: var(--c-primary);
  border-color: var(--c-primary);
  transform: rotate(15deg);
}

.icon {
  display: inline-flex;
}
</style>
