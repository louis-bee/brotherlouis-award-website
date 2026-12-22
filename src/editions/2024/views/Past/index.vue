<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/editions/2024/components/AppHeader.vue'
import AppFooter from '@/editions/2024/components/AppFooter.vue'
import HistoryBar from '@/editions/2024/components/HistoryBar.vue'
import PastGallery from '@/editions/2024/components/PastGallery.vue'
import { PAST_PAGES } from '@/editions/2024/data/past'

// 路由以 /:year(2021|2022|2023) 匹配，key 必定存在
const route = useRoute()

const past = computed(() => PAST_PAGES[route.params.year])
</script>

<template>
  <div class="page">
    <AppHeader old />
    <HistoryBar />
    <PastGallery :images="past.images" :variant="past.variant" />
    <AppFooter show-icp />
  </div>
</template>
