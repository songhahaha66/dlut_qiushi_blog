<template>
  <div class="app-root">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
// 根组件：在应用启动时初始化主题，避免暗色模式闪烁（FOUC）
useTheme().initTheme()
</script>
