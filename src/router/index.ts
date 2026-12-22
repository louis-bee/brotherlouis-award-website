import { createRouter, createWebHashHistory } from 'vue-router'
import { LATEST_EDITION, editionRoutes } from '@/editions/registry'
import { PAST_PAGES } from '@/editions/2024/data/past'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: LATEST_EDITION.homePath },
    ...editionRoutes,
    { path: '/:pathMatch(.*)*', redirect: LATEST_EDITION.homePath },
  ],
})

router.afterEach((to) => {
  const pastTitle = to.params.year
    ? PAST_PAGES[to.params.year as keyof typeof PAST_PAGES]?.title
    : null
  document.title = pastTitle || (to.meta.title as string) || '路易斯兄弟音乐奖'
})

export default router
