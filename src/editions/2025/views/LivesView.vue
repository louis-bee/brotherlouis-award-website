<template>
  <div>
    <SiteHeader />
    <AlbumGrid
      title="2025年度现场"
      :items="items"
      aspect-ratio="3 / 4"
      max-width="1040px"
      @select="onSelect"
    />
  </div>
</template>

<script setup lang="ts">
import SiteHeader from '../components/SiteHeader.vue'
import AlbumGrid from '../components/AlbumGrid.vue'
import { lives } from '../data/lives'

const items = lives.map((item) => ({
  cover: item.cover,
  title: item.artist,
  subtitle: item.title,
}))

function onSelect(index: number) {
  const item = lives[index]
  if (item.link) window.open(item.link)
}
</script>
