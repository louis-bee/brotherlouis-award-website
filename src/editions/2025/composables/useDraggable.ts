import { ref, onBeforeUnmount, type Ref } from 'vue'

export interface DragState {
  top: Ref<number>
  right: Ref<number>
  onMouseDown: (event: MouseEvent) => void
  onTouchStart: (event: TouchEvent) => void
}

/**
 * 播放器拖拽逻辑：统一处理桌面端鼠标拖拽与移动端触屏拖拽。
 * 以播放器根元素为参照计算指针偏移，拖动时更新 right/top 位置。
 */
export function useDraggable(
  barRef: Ref<HTMLElement | null>,
  width = 330,
  initial: { top: number; right: number } = { top: 90, right: 40 },
): DragState {
  const top = ref(initial.top)
  const right = ref(initial.right)

  let cleanup: (() => void) | null = null

  function getOffset(clientX: number, clientY: number) {
    const bar = barRef.value
    if (!bar) return { x: 0, y: 0 }
    const rect = bar.getBoundingClientRect()
    return { x: clientX - rect.left, y: clientY - rect.top }
  }

  function moveTo(clientX: number, clientY: number, offsetX: number, offsetY: number) {
    const distX = window.innerWidth - (clientX - offsetX + width)
    const distY = clientY - offsetY
    right.value = Math.min(Math.max(distX, 0), window.innerWidth - width)
    top.value = Math.min(Math.max(distY, 0), window.innerHeight - 100)
  }

  function onMouseDown(event: MouseEvent) {
    if (window.innerWidth <= 768) return
    const offset = getOffset(event.clientX, event.clientY)

    const move = (e: MouseEvent) => moveTo(e.clientX, e.clientY, offset.x, offset.y)
    const up = () => {
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mouseup', up)
      cleanup = null
    }

    document.addEventListener('mousemove', move)
    document.addEventListener('mouseup', up)
    cleanup = up
  }

  function onTouchStart(event: TouchEvent) {
    if (window.innerWidth > 768) return
    const touch = event.targetTouches[0]
    if (!touch) return
    const offset = getOffset(touch.clientX, touch.clientY)

    const move = (ev: TouchEvent) => {
      ev.preventDefault()
      const t = ev.targetTouches[0]
      if (!t) return
      moveTo(t.clientX, t.clientY, offset.x, offset.y)
    }
    const up = () => {
      document.removeEventListener('touchmove', move)
      document.removeEventListener('touchend', up)
      cleanup = null
    }

    document.addEventListener('touchmove', move, { passive: false })
    document.addEventListener('touchend', up)
    cleanup = up
  }

  onBeforeUnmount(() => {
    cleanup?.()
  })

  return { top, right, onMouseDown, onTouchStart }
}
