<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/editions/2024/components/AppHeader.vue'
import AppNav from '@/editions/2024/components/AppNav.vue'
import AppFooter from '@/editions/2024/components/AppFooter.vue'
import HistoryBar from '@/editions/2024/components/HistoryBar.vue'
import { getAlbumById } from '@/editions/2024/data/albums'
import { asset } from '@/editions/2024/utils/assets'

const route = useRoute()

const type = computed(() => Number(route.query.type) || 1)
const album = computed(() => getAlbumById(route.query.id))
</script>

<template>
  <div class="page">
    <AppHeader old />
    <HistoryBar />
    <AppNav />

    <div v-if="album" class="detail wrapper flex mt-205 mb-50">
      <div class="left flex justify-center items-center ml-100 h-480 w-480">
        <img class="h-450 w-450 rounded-1" :src="asset(album.image)" :alt="album.name" />
      </div>
      <div class="right ml-100">
        <h1 class="mt-10 w-450 text-32">{{ album.name }}</h1>
        <div class="artist mt-15 text-20">{{ album.artist }}</div>
        <div class="date mt-12 text-16">{{ album.date }}</div>
        <p class="description mt-30 w-432 leading-24 whitespace-pre-line">
          {{ album.description }}
        </p>
      </div>
    </div>
    <div v-else class="detail wrapper flex justify-center mt-205 mb-50 text-16">
      <p>
        没有找到该专辑，<RouterLink :to="{ path: '/2024', query: { type } }">返回列表</RouterLink>
      </p>
    </div>

    <AppFooter />
  </div>
</template>

<style lang="scss" scoped>
@use '@/editions/2024/styles/core' as *;

@include mobile {
  .detail {
    margin-top: 95px;
    // 移动端内容区左右留白，避免封面贴边
    padding: 0 24px;
    width: 100%;

    .left {
      flex: 0 0 120px;
      margin-left: 0;
      margin-right: 15px;
      width: 120px;
      height: 120px;
    }

    .left img {
      width: 120px;
      height: 120px;
      border-radius: 0.5px;
    }

    .right {
      flex: 1;
      min-width: 0;
      margin-top: -3px;
      margin-left: 0;
      width: auto;
      line-height: 18px;

      h1 {
        width: auto;
        font-size: 16px;
        font-weight: 300;
        line-height: 1.3;
      }

      .artist {
        font-weight: 300;
      }

      .date {
        margin-top: -4px;
        font-weight: $fw-light;
      }

      .description {
        margin-top: 10px;
        width: auto;
        font-size: 8px;
        font-weight: 300;
        line-height: 12px;
      }
    }
  }
}
</style>
