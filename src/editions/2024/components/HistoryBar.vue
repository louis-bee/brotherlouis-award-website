<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { HISTORY_YEARS } from '@/editions/2024/data/past'

const route = useRoute()
const router = useRouter()

// 当前年份：历届页面取路由年份，第四届页面取路径中的 2024
const currentYear = computed(() => {
  if (route.params.year) return String(route.params.year)
  return route.path.match(/^\/(\d{4})/)?.[1] ?? ''
})

function openNewTab(path) {
  const { href } = router.resolve({ path })
  window.open(href, 'history')
}
</script>

<template>
  <aside class="history-bar fixed right-145 top-100 z-[9999] flex text-center text-black">
    <a
      v-for="year in HISTORY_YEARS"
      :key="year.key"
      class="my-14 mx-3 text-14"
      :class="
        year.key === currentYear ? 'is-current cursor-default' : 'cursor-pointer hover:text-white'
      "
      @click="year.key !== currentYear && openNewTab(year.path)"
      >{{ year.label }}</a
    >
  </aside>
</template>

<style lang="scss" scoped>
@use '@/editions/2024/styles/core' as *;

.history-bar a.is-current {
  text-decoration: underline;
  text-underline-offset: 4px;
}

@include mobile {
  .history-bar {
    right: 18px;
    top: 33px;
  }

  .history-bar a {
    font-size: 8px;
    font-weight: $fw-light;
  }
}
</style>
