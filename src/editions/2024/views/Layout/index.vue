<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/editions/2024/components/AppHeader.vue'
import AppNav from '@/editions/2024/components/AppNav.vue'
import AppFooter from '@/editions/2024/components/AppFooter.vue'
import HistoryBar from '@/editions/2024/components/HistoryBar.vue'
import { getAlbumsByType } from '@/editions/2024/data/albums'
import { asset } from '@/editions/2024/utils/assets'

const route = useRoute()

const type = ref(Number(route.query.type) || 1)

watch(
  () => route.query.type,
  (value) => {
    type.value = Number(value) || 1
  }
)

const list = computed(() => getAlbumsByType(type.value))
</script>

<template>
  <div class="page">
    <AppHeader />
    <HistoryBar />
    <AppNav />

    <div class="goods wrapper mt-208">
      <ul class="grid grid-cols-4 gap-10">
        <li v-for="item in list" :key="item.id" class="min-w-0">
          <RouterLink
            class="album block transition-all duration-200 hover:translate-y--4 hover:shadow-[0_0.1rem_0.25rem_rgba(0,0,0,0.15)]"
            :to="{ path: '/2024/album', query: { type, id: item.id } }"
          >
            <div class="pic flex justify-center h-290 w-full">
              <img class="mt-33 h-250 w-250 rounded-1" :src="asset(item.image)" :alt="item.name">
            </div>
            <div class="txt px-25 text-center">
              <h4 class="album-name mt-0 mb-2 truncate text-18">{{ item.name }}</h4>
              <p class="artist truncate">{{ item.artist }}</p>
            </div>
          </RouterLink>
        </li>
      </ul>
    </div>

    <AppFooter show-icp />
  </div>
</template>

<style lang="scss" scoped>
@use '@/editions/2024/styles/core' as *;

@include mobile {
  .goods {
    // 固定头部 73px + 导航（top 55px + 30px）之后的内容起始位置
    margin-top: 95px;
    // 移动端内容区左右留白，避免专辑贴边
    padding: 0 24px;
    width: 100%;

    ul {
      // 列数只取 1 / 2 / 4，不出现 3 列
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px 12px;
    }

    // 极窄屏单列
    @media (max-width: 360px) {
      ul {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    // 平板宽度回到 4 列
    @media (min-width: 640px) {
      ul {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }

    .pic {
      height: auto;
    }

    .pic img {
      margin-top: 0;
      width: 100%;
      height: auto;
      aspect-ratio: 1 / 1;
      object-fit: cover;
      border-radius: 0.5px;
    }

    .txt {
      padding: 0 4px;
    }

    h4 {
      margin-top: 6px;
      font-size: 12px;
      font-weight: $fw-light;
      // 长专辑名换行，最多 2 行
      white-space: normal;

      @include line-clamp(2);
    }

    .artist {
      font-size: 10px;
      font-weight: $fw-light;
      line-height: 1.4;
      white-space: normal;

      @include line-clamp(2);
    }
  }
}
</style>
