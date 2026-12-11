export interface AlbumItem {
  title: string
  artist: string
  date?: string
  cover: string
  iframeId?: number // 网易云专辑播放器 id（type=1）
  albumId?: number // 网易云专辑 id，点击外跳 https://music.163.com/#/album?id=xxx
}

export interface LiveItem {
  artist: string
  title: string
  cover: string
  link?: string // bilibili 视频链接
}

export interface TrackItem {
  title: string
  artist: string
  date: string
  cover: string
  iframeId?: number // 网易云单曲播放器 id（type=2）
  link?: string // 外部歌曲/视频链接
}

export type PlayerKind = 'album' | 'song'

/** 卡片网格展示用的统一数据形态 */
export interface AlbumGridItem {
  cover: string
  title: string
  subtitle: string
}
