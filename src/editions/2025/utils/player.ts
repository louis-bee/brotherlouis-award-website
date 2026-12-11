/** 构造网易云专辑播放器 iframe 地址（type=1） */
export function buildAlbumSrc(iframeId: number): string {
  return `//music.163.com/outchain/player?type=1&id=${iframeId}&auto=1&height=430`
}

/** 构造网易云单曲播放器 iframe 地址（type=2） */
export function buildSongSrc(iframeId: number): string {
  return `//music.163.com/outchain/player?type=2&id=${iframeId}&auto=1&height=66`
}

/** 构造网易云专辑外跳地址 */
export function buildAlbumLink(albumId: number): string {
  return `https://music.163.com/#/album?id=${albumId}`
}
