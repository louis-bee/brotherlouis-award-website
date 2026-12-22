<template>
  <div class="site-header">
    <header class="header">
      <div class="logo-section">
        <div class="logo-icon">
          <img class="logo-image" src="/img/logo.png" alt="logo" @click="openBilibili" />
        </div>
        <h1 class="logo-text">{{ currentEdition?.title ?? '路易斯兄弟音乐奖' }}</h1>

        <button class="nav-toggle" :class="{ open: isOpen }" aria-label="菜单" @click="toggleMenu">
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </button>
      </div>

      <nav class="nav-links" :class="{ open: isOpen }">
        <div class="dropdown" :class="{ show: dropdownOpen }">
          <button class="nav-btn" @click="toggleDropdown">历届回顾</button>
          <div class="dropdown-content">
            <router-link
              v-for="edition in pastEditions"
              :key="edition.year"
              :to="edition.homePath"
              @click="closeMenu"
              >{{ edition.navLabel }}</router-link
            >
          </div>
        </div>

        <router-link class="nav-link" to="/2025/album" @click="closeMenu">年度专辑</router-link>
        <router-link class="nav-link" to="/2025/archaeo-album" @click="closeMenu"
          >年度考古专辑</router-link
        >
        <router-link class="nav-link" to="/2025/lives" @click="closeMenu">年度现场</router-link>
        <router-link class="nav-link" to="/2025/playlist" @click="closeMenu">年度歌单</router-link>
      </nav>
    </header>

    <div
      class="overlay"
      :class="{ show: isOpen }"
      @click.stop.prevent="closeMenu"
      @touchstart.stop.prevent="closeMenu"
      @touchmove.stop.prevent="closeMenu"
    ></div>

    <div class="spacer"></div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { EDITIONS, getEditionByYear } from '@/editions/registry'

const route = useRoute()

const isOpen = ref(false)
const dropdownOpen = ref(false)

// 当前届：由路径年份从届次注册表解析
const currentEdition = computed(() => getEditionByYear(route.path.match(/^\/(\d{4})/)?.[1]))
// 历届回顾下拉：除当前届外的所有届次（新到旧），新增届时无需改动
const pastEditions = computed(() =>
  EDITIONS.filter((edition) => edition.year !== currentEdition.value?.year),
)

function openBilibili() {
  window.open('https://space.bilibili.com/501779432')
}

function toggleMenu(event: MouseEvent) {
  event.stopPropagation()
  isOpen.value = !isOpen.value
  dropdownOpen.value = false
}

function toggleDropdown(event: MouseEvent) {
  if (window.innerWidth > 768) return
  event.stopPropagation()
  dropdownOpen.value = !dropdownOpen.value
}

function closeMenu() {
  isOpen.value = false
  dropdownOpen.value = false
}
</script>

<style scoped>
.header {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  padding: 17px 24px;
  position: fixed;
  right: 0;
  left: 0;
  top: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon img {
  position: absolute;
  top: 10px;
  left: 5px;
  height: 64px;
  width: 80px;
  cursor: pointer;
}

.logo-text {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin: 0;
  margin-left: 85px;
}

.nav-links {
  display: flex;
  gap: 24px;
  align-items: center;
}

.nav-link {
  text-decoration: none;
  color: #666;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-link:hover {
  color: #333;
}

.dropdown {
  position: relative;
}

.nav-btn {
  background: none;
  border: none;
  font-size: 16px;
  font-weight: 500;
  color: #666;
  cursor: pointer;
  padding: 8px;
  transition: color 0.2s;
}

.dropdown-content {
  display: none;
  position: absolute;
  background: #fff;
  min-width: 120px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border-radius: 8px;
  padding: 8px 0;
  top: 100%;
  left: 0;
}

.dropdown:hover .dropdown-content {
  display: block;
}

.dropdown-content a {
  display: block;
  padding: 8px 16px;
  text-decoration: none;
  color: #666;
  transition: background-color 0.2s;
}

.dropdown-content a:hover {
  background: #f5f5f5;
  color: #333;
}

.overlay {
  display: none;
}

.spacer {
  height: 52px;
}

/* ========= 手机端 ≤768px ========= */
@media (max-width: 768px) {
  .header {
    flex-direction: column;
    align-items: flex-start;
    padding: 12px 16px;
  }

  .logo-icon img {
    top: 7px;
    left: 5px;
    height: 43px;
    width: 50px;
  }

  .logo-text {
    font-size: 20px;
    font-weight: 700;
    color: #333;
    margin: 0;
    margin-left: 42px;
    line-height: 30px;
  }

  .nav-toggle {
    display: block;
    position: absolute;
    right: 16px;
    width: 28px;
    height: 28px;
    background: none;
    border: 0;
    cursor: pointer;
    z-index: 110;
  }

  .nav-toggle .bar {
    display: block;
    width: 100%;
    height: 2px;
    background: #333;
    margin: 6px 0;
    transition: 0.3s;
  }

  .nav-toggle.open .bar:nth-child(1) {
    transform: rotate(45deg) translate(6px, 6px);
  }
  .nav-toggle.open .bar:nth-child(2) {
    opacity: 0;
  }
  .nav-toggle.open .bar:nth-child(3) {
    transform: rotate(-45deg) translate(6px, -6px);
  }

  .nav-links {
    max-height: 0;
    overflow: hidden;
    flex-direction: column;
    width: 100%;
    gap: 0;
    transition: max-height 0.3s ease;
  }

  .nav-links.open {
    max-height: 400px;
  }

  .dropdown,
  .nav-link {
    width: 100%;
    text-align: left;
    padding: 12px 0;
    border-bottom: 1px solid #f0f0f0;
  }

  .nav-btn {
    padding: 8px 8px 2px;
  }

  .nav-link:last-child {
    border-bottom: none;
  }

  .dropdown-content {
    position: static;
    box-shadow: none;
    padding-left: 16px;
  }

  .dropdown:hover .dropdown-content {
    display: none;
  }

  .dropdown.show .dropdown-content {
    display: block;
  }

  .overlay {
    position: fixed;
    inset: 0;
    background: transparent;
    z-index: 90;
    display: none;
  }

  .overlay.show {
    display: block;
  }
}

@media (min-width: 769px) {
  .nav-toggle {
    display: none;
  }
}
</style>
