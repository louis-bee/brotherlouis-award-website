<template>
  <router-view />
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 进入第四届路由时给 body 加 .edition-2024，用于隔离第四届的全局基础样式
// （第四届 body 背景/字体/图片 reset 与第五届不同，避免互相污染）
watch(
  () => route.path,
  (path) => {
    document.body.classList.toggle('edition-2024', path.startsWith('/2024'))
  },
  { immediate: true },
)
</script>
