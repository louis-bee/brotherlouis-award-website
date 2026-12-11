<template>
  <div class="annual" :style="{ maxWidth }">
    <h2>{{ title }}</h2>
    <ul class="album-list">
      <li
        v-for="(item, index) in items"
        :key="index"
        class="album-item"
        role="button"
        :tabindex="0"
        @click="select(index)"
        @keydown.enter.prevent="select(index)"
        @keydown.space.prevent="select(index)"
      >
        <img
          :src="item.cover"
          :alt="`${item.title} 封面`"
          class="album-cover"
          :style="{ aspectRatio }"
        />
        <div class="album-info">
          <h3 class="album-title">{{ item.title }}</h3>
          <p class="artist">{{ item.subtitle }}</p>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { AlbumGridItem } from '../types/music'

withDefaults(
  defineProps<{
    title: string
    items: AlbumGridItem[]
    aspectRatio?: string
    maxWidth?: string
  }>(),
  {
    aspectRatio: '1 / 1',
    maxWidth: '880px',
  },
)

const emit = defineEmits<{
  select: [index: number]
}>()

function select(index: number) {
  emit('select', index)
}
</script>

<style scoped>
.annual {
  min-width: 250px;
  margin: 0 auto;
  padding: 32px 24px 48px;
}

.annual h2 {
  margin: 32px 0 40px;
  text-align: center;
  font-size: 28px;
  font-weight: 500;
  color: #333;
}

.album-list {
  list-style: none;
  padding: 0;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 36px;
  max-width: 100%;
}

.album-item {
  text-align: center;
  cursor: pointer;
}

.album-item:focus-visible {
  outline: 2px solid #999;
  outline-offset: 4px;
  border-radius: 10px;
}

.album-cover {
  width: 100%;
  height: auto;
  border-radius: 10px;
  margin: 0 0 16px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  transition: transform 0.25s ease;
}

.album-item:hover .album-cover {
  transform: translateY(-4px);
}

.album-title {
  font-size: 17px;
  font-weight: 600;
  margin: 0 0 6px;
  color: #111;
}

.artist {
  font-size: 14px;
  color: #666;
}

@media (max-width: 768px) {
  .annual {
    padding: 24px 16px 40px;
  }

  .album-list {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  .album-cover {
    margin: 0 0 4px;
  }

  .album-title {
    font-size: 15px;
  }

  .artist {
    font-size: 13px;
  }
}
</style>
