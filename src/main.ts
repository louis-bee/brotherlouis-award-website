// uno.css 必须最先引入，其后是全局样式；各组件 scoped 样式（含媒体查询覆盖）在其后
import 'virtual:uno.css'
// 第五届全局基础样式（body 字体/间距重置）
import './styles/base.css'
// 第四届全局基础样式（根字号、字体、图片/链接默认值，全部限定在 .edition-2024 作用域内）
import '@/editions/2024/styles/index.scss'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import lazy from '@/editions/2024/directive'

createApp(App).use(router).use(lazy).mount('#app')
