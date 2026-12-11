import type { RouteRecordRaw } from 'vue-router'

export const edition2025Routes: RouteRecordRaw[] = [
  {
    path: '/2025/album',
    name: '2025-album',
    component: () => import('../editions/2025/views/AlbumView.vue'),
    meta: { title: '第5届路易斯兄弟音乐奖 - 年度专辑' },
  },
  {
    path: '/2025/archaeo-album',
    name: '2025-archaeo-album',
    component: () => import('../editions/2025/views/ArchaeoAlbumView.vue'),
    meta: { title: '第5届路易斯兄弟音乐奖 - 年度考古专辑' },
  },
  {
    path: '/2025/lives',
    name: '2025-lives',
    component: () => import('../editions/2025/views/LivesView.vue'),
    meta: { title: '第5届路易斯兄弟音乐奖 - 年度现场' },
  },
  {
    path: '/2025/playlist',
    name: '2025-playlist',
    component: () => import('../editions/2025/views/PlaylistView.vue'),
    meta: { title: '第5届路易斯兄弟音乐奖 - 年度歌单' },
  },
]
