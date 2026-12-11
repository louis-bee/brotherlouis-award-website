<template>
  <div
    ref="barRef"
    class="player-bar"
    :class="kind"
    :style="{ top: `${top}px`, right: `${right}px` }"
  >
    <div class="delete-btn" @click="close">×</div>
    <div class="player-glass" @mousedown="onMouseDown" @touchstart="onTouchStart"></div>
    <img class="player-logo" src="/img/playerlogo.png" alt="player" />
    <iframe
      class="player-iframe"
      title="网易云音乐播放器"
      loading="lazy"
      width="330"
      :height="height"
      :src="src"
    ></iframe>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { PlayerKind } from '../types/music'
import { useDraggable } from '../composables/useDraggable'

const props = defineProps<{
  kind: PlayerKind
  src: string
}>()

const emit = defineEmits<{
  close: []
}>()

const barRef = ref<HTMLElement | null>(null)
const { top, right, onMouseDown, onTouchStart } = useDraggable(barRef, 330)

const height = computed(() => (props.kind === 'album' ? 450 : 86))

function close() {
  emit('close')
}
</script>

<style scoped>
.player-bar {
  position: fixed;
}

.player-glass {
  cursor: grab;
  position: absolute;
  top: 0;
  z-index: 10;
}

.delete-btn {
  cursor: pointer;
  position: absolute;
  top: 12px;
}

.player-logo {
  position: absolute;
}

.player-iframe {
  border: 0;
}

/* 专辑播放器（330×450） */
.player-bar.album .player-glass {
  left: 17px;
  width: 283px;
  height: 60px;
}
.player-bar.album .delete-btn {
  width: 8px;
  height: 8px;
  right: 20px;
}
.player-bar.album .player-logo {
  width: 21px;
  left: 110px;
  top: 28px;
}

/* 单曲播放器（330×86） */
.player-bar.song .player-glass {
  left: 66px;
  width: 230px;
  height: 50px;
}
.player-bar.song .delete-btn {
  font-size: 20px;
  right: 15px;
}
.player-bar.song .player-logo {
  width: 24px;
  left: 83px;
  top: 23px;
}
</style>
