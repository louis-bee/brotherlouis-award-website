// 历届获奖长图
// variant: 对应 PastGallery 的排版（first / second / third）
// 图片内的 variant：first（首图，额外顶部留白）/ mtz（紧凑排布）/ last（末尾小图标，尺寸更小）

export const PAST_PAGES = {
  '2021': {
    key: '2021',
    title: '第一届路易斯兄弟音乐奖',
    variant: 'first',
    images: [
      { src: 'first/年度专辑.webp', variant: 'first' },
      { src: 'first/年度考古专辑.webp' },
      { src: 'first/年度艺人.webp' },
      { src: 'first/年度歌单1.webp', variant: 'mtz' },
      { src: 'first/年度歌单2.webp', variant: 'mtz' },
      { src: 'first/年度歌单3.webp', variant: 'mtz' },
      { src: 'first/年度歌单4.webp', variant: 'mtz' },
      { src: 'first/第一届图标.webp', variant: 'last' }
    ]
  },
  '2022': {
    key: '2022',
    title: '第二届路易斯兄弟音乐奖',
    variant: 'second',
    images: [
      { src: 'second/年度流行专辑.webp', variant: 'first' },
      { src: 'second/年度电音专辑.webp' },
      { src: 'second/年度摇滚专辑.webp' },
      { src: 'second/年度考古专辑.webp' },
      { src: 'second/年度艺人.webp' },
      { src: 'second/年度歌单.webp' },
      { src: 'second/第二届图标.jpg', variant: 'last' }
    ]
  },
  '2023': {
    key: '2023',
    title: '第三届路易斯兄弟音乐奖',
    variant: 'third',
    images: [
      { src: 'third/年度流行.webp', variant: 'first' },
      { src: 'third/年度电音.webp' },
      { src: 'third/年度考古.webp' },
      { src: 'third/年度配乐.webp' },
      { src: 'third/年度艺人.webp' },
      { src: 'third/年度歌单.webp' },
      { src: 'third/第三届logo.webp', variant: 'last' }
    ]
  }
}

// 各页右上角年份切换入口（2021-2025）
export const HISTORY_YEARS = [
  { key: '2025', label: '2025年', path: '/2025/album' },
  { key: '2024', label: '2024年', path: '/2024' },
  { key: '2023', label: '2023年', path: '/2023' },
  { key: '2022', label: '2022年', path: '/2022' },
  { key: '2021', label: '2021年', path: '/2021' }
]
