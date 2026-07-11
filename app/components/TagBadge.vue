<template>
  <NuxtLink :to="`/tags/${tag}`" class="badge">#{{ tag }}</NuxtLink>
</template>

<script setup lang="ts">
defineProps<{ tag: string }>()
</script>
