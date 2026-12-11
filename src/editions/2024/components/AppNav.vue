<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ALBUM_CATEGORIES } from '@/editions/2024/data/albums'

const route = useRoute()
const router = useRouter()

const isPlaylist = computed(() => route.path === '/2024/playlist')
const currentType = computed(() => Number(route.query.type) || 1)

function goAlbum (type) {
  router.push({ path: '/2024', query: { type } })
}

function goPlaylist () {
  router.push('/2024/playlist')
}
</script>

<template>
  <nav class="nav fixed top-150 left-0 z-[9999] h-42 w-full bg-page">
    <ul class="awardnav flex justify-center">
      <li
        v-for="category in ALBUM_CATEGORIES"
        :key="category.type"
        class="mx-12 pb-5 cursor-pointer text-black hover:border-b hover:border-black"
        :class="{ 'is-active': !isPlaylist && currentType === category.type }"
        @click="goAlbum(category.type)"
      >
        {{ category.label }}
      </li>
      <li
        class="mx-12 pb-5 cursor-pointer text-black hover:border-b hover:border-black"
        :class="{ 'is-active': isPlaylist }"
        @click="goPlaylist"
      >
        年度歌单
      </li>
    </ul>
  </nav>
</template>

<style lang="scss" scoped>
@use '@/editions/2024/styles/core' as *;

.is-active {
  border-bottom: 1px solid $c-black;
}

@include mobile {
  .nav {
    top: 60px;
    // rem 在 ≤768px 时不再随视口缩小（根字号有下限），此处显式给出导航高度，
    // 保证各页面内容起始位置不会与固定导航重叠
    height: 24px;
  }

  .awardnav li {
    margin: 0 5px;
    padding-bottom: 0.5px;
    font-weight: $fw-light;
  }

  .awardnav li:hover {
    border-bottom-width: 0.8px;
  }
}
</style>
