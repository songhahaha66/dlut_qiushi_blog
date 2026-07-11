/**
 * 主题（明/暗）组合式逻辑
 * - 使用 Nuxt 的 useState 实现全站共享同一份响应式状态
 * - 持久化到 localStorage，刷新后保持选择
 * - 在 app.vue setup 阶段调用 initTheme()，避免刷新闪烁（FOUC）
 */
export type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'qiushi-theme'

export const useTheme = () => {
  // 跨组件共享的单一状态源
  const theme = useState<ThemeMode>('theme', () => 'light')

  /** 把当前主题写入 <html> 的 class */
  const applyTheme = () => {
    if (import.meta.client) {
      const root = document.documentElement
      root.classList.toggle('dark', theme.value === 'dark')
    }
  }

  /** 持久化到 localStorage */
  const persist = () => {
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, theme.value)
    }
  }

  /** 切换明暗 */
  const toggle = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    applyTheme()
    persist()
  }

  /**
   * 应用启动时初始化：
   * 1. 读取 localStorage 中保存的偏好
   * 2. 无偏好时跟随系统偏好（prefers-color-scheme）
   * 3. 立即写入 <html> class —— 在首帧绘制前完成，避免闪烁
   */
  const initTheme = () => {
    if (!import.meta.client) return

    const saved = localStorage.getItem(STORAGE_KEY) as ThemeMode | null
    if (saved) {
      theme.value = saved
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      theme.value = 'dark'
    }
    applyTheme()
  }

  return { theme, toggle, initTheme }
}
