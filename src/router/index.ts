import { createRouter, createWebHashHistory } from 'vue-router'
import { edition2024Routes } from './2024'
import { edition2025Routes } from './2025'
import { PAST_PAGES } from '@/editions/2024/data/past'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/2025/album' },
    ...edition2025Routes,
    ...edition2024Routes,
    { path: '/:pathMatch(.*)*', redirect: '/2025/album' },
  ],
})

router.afterEach((to) => {
  const pastTitle = to.params.edition
    ? PAST_PAGES[to.params.edition as keyof typeof PAST_PAGES]?.title
    : null
  document.title = pastTitle || (to.meta.title as string) || '路易斯兄弟音乐奖'
})

export default router
