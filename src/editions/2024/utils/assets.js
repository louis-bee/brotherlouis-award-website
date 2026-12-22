// 静态资源映射：Vite 不支持 require('@/assets/...')，改用构建期 glob 收集
// key 为相对 src/editions/2024/assets 的路径（含中文名与空格），value 为打包后的 URL
const modules = import.meta.glob('../assets/**/*.{webp,jpg,jpeg,png}', {
  eager: true,
  query: '?url',
  import: 'default'
})

const ASSET_MARKER = '/assets/'
const FALLBACK_KEY = 'logo.jpg'

const assetMap = Object.entries(modules).reduce((map, [key, url]) => {
  // dev / build / ssr 下 glob 返回的 key 前缀可能不同，统一取 src/assets 之后的相对路径
  const normalizedKey = key.replace(/\\/g, '/')
  const index = normalizedKey.lastIndexOf(ASSET_MARKER)
  const relativePath = index === -1 ? normalizedKey : normalizedKey.slice(index + ASSET_MARKER.length)

  map[relativePath] = url
  return map
}, {})

/**
 * 按相对 src/editions/2024/assets 的路径获取资源 URL
 * @param {string} relativePath 例如 'album/Imaginal Disk.webp'
 * @returns {string} 资源 URL，未命中时返回占位图
 */
export function asset (relativePath) {
  const url = assetMap[relativePath]
  if (url) return url

  console.warn(`[assets] 未找到资源：${relativePath}`)
  return assetMap[FALLBACK_KEY]
}
