<script setup>
import AppHeader from '@/editions/2024/components/AppHeader.vue'
import AppNav from '@/editions/2024/components/AppNav.vue'
import AppFooter from '@/editions/2024/components/AppFooter.vue'
import HistoryBar from '@/editions/2024/components/HistoryBar.vue'
import { PLAYLISTS } from '@/editions/2024/data/playlist'
import { asset } from '@/editions/2024/utils/assets'

const padIndex = (id) => String(id).padStart(2, '0')
</script>

<template>
  <div class="page playlist bg-page-alt">
    <AppHeader />
    <HistoryBar />
    <AppNav />

    <div class="playlist__body mx-auto w-950 pt-220 mb-40">
      <div class="playlist__title flex pb-18 text-black border-b-2 border-black">
        <h2 class="w-600 text-30 font-200">2024年度歌单</h2>
      </div>
      <ul class="playlist__list">
        <li v-for="item in PLAYLISTS" :key="item.id" class="playlist__item flex odd:bg-page">
          <img class="h-100 w-100" v-lazy="asset(item.image)" :alt="item.name" />
          <div class="playlist__desc flex-1 mt-5 pl-45 truncate">
            <a class="block pt-13 mb-15 text-20 font-500">{{ item.name }}</a>
            <p class="text-14">{{ item.artist }}</p>
          </div>
          <div class="playlist__date self-center w-250 text-13">{{ item.date }}</div>
          <span class="playlist__index self-center pr-15 w-35 font-300 text-black">{{
            padIndex(item.id)
          }}</span>
        </li>
      </ul>
      <div class="playlist__bottom h-60 border-t border-black" />
    </div>

    <AppFooter />
  </div>
</template>

<style lang="scss" scoped>
@use '@/editions/2024/styles/core' as *;

@include mobile {
  .playlist {
    &__body {
      // 顶部留出固定头部（73px）+ 导航（top 55px + 30px）的空间
      padding: 95px 20px 0;
      // 保留 280px 的内容宽度，同时允许窄屏自适应
      width: 100%;
      max-width: 320px;
    }

    &__title {
      padding-bottom: 4px;
      border-bottom: 1px solid $c-black;

      h2 {
        margin-top: 6px;
        font-size: 14px;
        font-weight: $fw-light;
      }
    }

    &__item {
      align-items: flex-start;
      height: auto;

      img {
        flex: 0 0 35px;
        width: 35px;
        height: 35px;
      }
    }

    &__desc {
      flex: 1;
      min-width: 0;
      margin-top: 0;
      padding-left: 6px;
      font-size: 10px;
      font-weight: $fw-normal;
      // 超长歌名/歌手名换行，避免溢出屏幕
      white-space: normal;
      overflow: visible;
      text-overflow: clip;

      a {
        padding-top: 3px;
        margin-bottom: 1px;
        font-size: 11px;
        font-weight: 300;
        line-height: 1.35;
        overflow-wrap: anywhere;
      }

      p {
        font-size: 9px;
        font-weight: $fw-light;
        line-height: 1.35;
        overflow-wrap: anywhere;
      }
    }

    &__date {
      flex: 0 0 48px;
      width: 48px;
      padding-left: 4px;
      font-size: 8px;
      font-weight: $fw-light;
    }

    &__index {
      flex: 0 0 auto;
      width: auto;
      padding-right: 6px;
      padding-left: 4px;
      font-size: 9px;
      font-weight: $fw-light;
    }

    &__bottom {
      border-top: 0.5px solid $c-black;
      height: 30px;
    }
  }
}
</style>
