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
    // 历届三届共用同一个页面，只有 1st / 2nd / 3rd 命中，其余路径走兜底
    path: '/2024/:edition(1st|2nd|3rd)',
    component: () => import('../editions/2024/views/Past/index.vue'),
  },
]
