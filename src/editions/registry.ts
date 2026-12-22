import type { RouteRecordRaw } from 'vue-router'
import { edition2024Routes } from '@/router/2024'
import { edition2025Routes } from '@/router/2025'

/**
 * 届次注册表 —— 全站唯一的届次真相来源。
 *
 * 新增一届时：
 * 1. 新建 src/editions/<year>/（视图、组件、数据、资源）
 * 2. 新建 src/router/<year>.ts 导出该届路由
 * 3. 在 EDITIONS 数组最前面追加一项
 * 路由注册、/ 与 404 重定向、历届导航、body 样式隔离 class 全部自动派生，无需改其他文件。
 */
export interface Edition {
  /** 路由年份，如 '2025' */
  year: string
  /** 导航展示名，如 '第五届' */
  navLabel: string
  /** 完整标题（页头等处使用） */
  title: string
  /** 该届落地页路径（/ 与 404 重定向、历届导航入口均指向这里） */
  homePath: string
  /** 该届路由表（复用其他届页面的年份无需提供） */
  routes?: RouteRecordRaw[]
  /** 进入该届路径时挂载到根元素的样式隔离 class，该届全局样式一律限定在此 class 下 */
  bodyClass?: string
}

// 按新到旧排序，第一项即为最新一届
export const EDITIONS: Edition[] = [
  {
    year: '2025',
    navLabel: '第五届',
    title: '第5届路易斯兄弟音乐奖',
    homePath: '/2025/album',
    routes: edition2025Routes,
  },
  {
    year: '2024',
    navLabel: '第四届',
    title: '第四届路易斯兄弟音乐奖',
    homePath: '/2024',
    routes: edition2024Routes,
    bodyClass: 'edition-2024',
  },
  // 2021-2023 无独立设计，复用第四届的历届回顾页面与样式
  {
    year: '2023',
    navLabel: '第三届',
    title: '第三届路易斯兄弟音乐奖',
    homePath: '/2023',
    bodyClass: 'edition-2024',
  },
  {
    year: '2022',
    navLabel: '第二届',
    title: '第二届路易斯兄弟音乐奖',
    homePath: '/2022',
    bodyClass: 'edition-2024',
  },
  {
    year: '2021',
    navLabel: '第一届',
    title: '第一届路易斯兄弟音乐奖',
    homePath: '/2021',
    bodyClass: 'edition-2024',
  },
]

/** 最新一届（/ 与 404 的默认重定向目标） */
export const LATEST_EDITION: Edition = EDITIONS[0]

/** 全量路由（按届次注册顺序展开） */
export const editionRoutes: RouteRecordRaw[] = EDITIONS.flatMap((edition) => edition.routes ?? [])

/** 所有届次的样式隔离 class（去重），用于切换路由时清理 */
export const EDITION_BODY_CLASSES: string[] = [
  ...new Set(EDITIONS.map((edition) => edition.bodyClass).filter(Boolean)),
] as string[]

/** 按路径年份查找届次 */
export function getEditionByYear(year: string | undefined): Edition | undefined {
  return EDITIONS.find((edition) => edition.year === year)
}
