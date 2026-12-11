import { defineConfig, presetWind4 } from 'unocss'

// 设计稿 100px = 1rem，因此工具类的 1 个单位 = 1px（设计稿）
const REM_BASE = 100

const rem = (px) => `${px / REM_BASE}rem`

// 设计稿中实际使用到的字号，用于生成 text-* 工具类
const FONT_SIZES = [8, 9, 10, 11, 12, 13, 14, 16, 18, 20, 24, 30, 32]

export default defineConfig({
  presets: [presetWind4()],
  theme: {
    // 关键：把间距基准改成 1px（设计稿），w-300 → calc(var(--spacing) * 300) → 3rem
    spacing: { DEFAULT: rem(1) },
    // text-18 → font-size: var(--text-18-fontSize)，变量由下方 preflight 输出
    text: Object.fromEntries(FONT_SIZES.map((px) => [String(px), [rem(px), '1.5']])),
    // 设计稿中只有 1px 圆角一种，这里让 rounded-1 直接等于 1px
    radius: { 1: '1px' },
    colors: {
      page: '#d2d2cf', // 页面主背景
      'page-alt': '#d8d8d4', // 次要背景（歌单页）
      line: '#5f737e', // 分割线
      ink: '#333' // 正文
    }
  },
  preflights: [
    {
      // presetWind4 不会为动态 text-* 输出主题变量，这里补上
      getCSS: () =>
        `:root{${FONT_SIZES.map((px) => `--text-${px}-fontSize:${rem(px)};--text-${px}-lineHeight:1.5;`).join('')}}`
    }
  ],
  shortcuts: {
    // 设计稿 1240px 的内容容器
    wrapper: 'mx-auto w-1240 max-w-full'
  }
})
