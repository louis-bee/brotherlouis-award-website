<script setup>
import { useRouter } from 'vue-router'
import { PAST_YEARS } from '@/editions/2024/data/past'

const router = useRouter()

function openNewTab (path) {
  const { href } = router.resolve({ path })
  window.open(href, 'history')
}
</script>

<template>
  <aside class="history-bar fixed right-145 top-100 z-[9999] flex text-center text-black">
    <a
      v-for="year in PAST_YEARS"
      :key="year.key"
      class="my-14 mx-3 cursor-pointer text-14 hover:text-white"
      @click="openNewTab(`/2024/${year.key}`)"
    >{{ year.label }}</a>
  </aside>
</template>

<style lang="scss" scoped>
@use '@/editions/2024/styles/core' as *;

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
