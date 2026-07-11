// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // 全局样式（设计系统）
  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: '求实博客 | 大连理工大学软件学院',
      htmlAttrs: { lang: 'zh-CN' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            '求实博客 —— 大连理工大学软件学院信息技术实践与拓展课程项目，一个使用 Nuxt 3 构建的轻量、响应式个人博客系统。'
        },
        { name: 'theme-color', content: '#2540d2' }
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  },

  // 关闭默认引入带来的类型噪音，启用严格模式
  typescript: {
    strict: true
  }
})
