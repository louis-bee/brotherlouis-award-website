<template>
  <div class="playlist-page">
    <SiteHeader />

    <div class="music-container">
      <h1>2025年度歌单</h1>
      <ul class="music-list">
        <li
          v-for="(item, index) in playlist"
          :key="index"
          class="music-item"
          role="button"
          :tabindex="0"
          @click="onItemClick(item)"
          @keydown.enter.prevent="onItemClick(item)"
          @keydown.space.prevent="onItemClick(item)"
        >
          <img :src="item.cover" alt="专辑封面" class="album-cover" />
          <div class="music-info">
            <div class="title-row">
              <h3 class="song-title">{{ item.title }}</h3>
              <span class="artist">{{ item.date }}</span>
            </div>
            <p class="release-date">{{ item.artist }}</p>
          </div>
          <span class="music-number">{{ index + 1 }}</span>
        </li>
      </ul>
    </div>

    <PlayerBar v-if="current" kind="song" :src="current" @close="current = null" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import SiteHeader from '../components/SiteHeader.vue'
import PlayerBar from '../components/PlayerBar.vue'
import { playlist } from '../data/playlist'
import type { TrackItem } from '../types/music'
import { buildSongSrc } from '../utils/player'

const current = ref<string | null>(null)

function onItemClick(item: TrackItem) {
  if (item.iframeId) {
    current.value = buildSongSrc(item.iframeId)
  } else if (item.link) {
    window.open(item.link)
  }
}
</script>

<style scoped>
.playlist-page {
  background: #fafafa;
  min-height: 100vh;
  color: #333;
}

.music-container {
  max-width: 800px;
  min-width: 250px;
  margin: 40px auto;
  padding: 0 24px;
}

h1 {
  font-size: 26px;
  font-weight: 500;
  margin-bottom: 28px;
  text-align: center;
  letter-spacing: 0.5px;
}

.music-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.music-item {
  display: flex;
  align-items: center;
  padding: 14px 0;
  border-bottom: 1px solid #eee;
  position: relative;
  cursor: pointer;
}

.music-item:focus-visible {
  outline: 2px solid #999;
  outline-offset: 2px;
  border-radius: 6px;
}

.music-number {
  position: absolute;
  right: 8px;
  font-size: 14px;
  color: #999;
  font-weight: 400;
}

.music-item:last-child {
  border: none;
}

.album-cover {
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 6px;
  margin-right: 18px;
  flex-shrink: 0;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
}

.music-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
}

.title-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.song-title {
  font-size: 17px;
  font-weight: 600;
  margin: 0;
  color: #111;
}

.artist {
  padding-right: 17px;
  font-size: 13px;
  color: #999;
}

.release-date {
  margin: 0;
  font-size: 14px;
  color: #666;
}

@media (max-width: 768px) {
  .music-item {
    padding: 6px 0;
  }

  .album-cover {
    width: 48px;
    height: 48px;
    margin-right: 12px;
  }

  .song-title {
    font-weight: 500;
    font-size: 16px;
  }

  .artist {
    font-size: 11px;
  }

  .release-date {
    font-size: 11px;
    margin: 0;
  }

  .music-number {
    right: 1px;
    font-size: 11px;
  }
}
</style>
