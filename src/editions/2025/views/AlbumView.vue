<template>
  <div>
    <SiteHeader />
    <AlbumGrid title="2025年度专辑" :items="items" @select="onSelect" />
    <PlayerBar v-if="current" kind="album" :src="current" @close="current = null" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import SiteHeader from '../components/SiteHeader.vue'
import AlbumGrid from '../components/AlbumGrid.vue'
import PlayerBar from '../components/PlayerBar.vue'
import { newAlbumList } from '../data/albums'
import { buildAlbumLink, buildAlbumSrc } from '../utils/player'

const current = ref<string | null>(null)

const items = newAlbumList.map((item) => ({
  cover: item.cover,
  title: item.title,
  subtitle: item.artist,
}))

function onSelect(index: number) {
  const item = newAlbumList[index]
  if (item.iframeId) {
    current.value = buildAlbumSrc(item.iframeId)
  } else if (item.albumId) {
    window.open(buildAlbumLink(item.albumId))
  }
}
</script>
