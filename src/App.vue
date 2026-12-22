<template>
  <router-view />
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 进入第四届路由（含 2021-2023 历届页面）时给 body 加 .edition-2024，
// 用于隔离第四届的全局基础样式（与第五届不同，避免互相污染）
watch(
  () => route.path,
  (path) => {
    const isEdition2024 = /^\/(2024|2021|2022|2023)(\/|$)/.test(path)
    document.body.classList.toggle('edition-2024', isEdition2024)
  },
  { immediate: true },
)
</script>
