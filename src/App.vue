<template>
  <router-view />
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { EDITION_BODY_CLASSES, getEditionByYear } from '@/editions/registry'

const route = useRoute()

// 进入某届路由时给根元素 <html> 挂载该届的样式隔离 class（如 .edition-2024），
// 各届的全局基础样式（含 html 根字号、body 默认值、页面容器）全部限定在该 class 下，
// 互不影响；届次与 class 的对应关系由注册表维护
watch(
  () => route.path,
  (path) => {
    const year = path.match(/^\/(\d{4})/)?.[1]
    const bodyClass = getEditionByYear(year)?.bodyClass
    document.documentElement.classList.remove(...EDITION_BODY_CLASSES)
    if (bodyClass) document.documentElement.classList.add(bodyClass)
  },
  { immediate: true },
)
</script>
