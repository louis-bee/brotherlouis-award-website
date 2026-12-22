import type { RouteRecordRaw } from 'vue-router'

export const edition2024Routes: RouteRecordRaw[] = [
  {
    path: '/2024',
    component: () => import('../editions/2024/views/Layout/index.vue'),
    meta: { title: '第四届路易斯兄弟音乐奖' },
  },
  {
    path: '/2024/album',
    component: () => import('../editions/2024/views/Album/index.vue'),
    meta: { title: '年度专辑 - 第四届路易斯兄弟音乐奖' },
  },
  {
    path: '/2024/playlist',
    component: () => import('../editions/2024/views/Playlist/index.vue'),
    meta: { title: '年度歌单 - 第四届路易斯兄弟音乐奖' },
  },
  {
    // 历届三届共用同一个页面，按年份匹配 2021 / 2022 / 2023
    path: '/:year(2021|2022|2023)',
    component: () => import('../editions/2024/views/Past/index.vue'),
  },
]
