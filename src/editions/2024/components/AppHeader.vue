<script setup>
import { useRouter } from 'vue-router'
import { asset } from '@/editions/2024/utils/assets'

const props = defineProps({
  // 历届/详情页使用更紧凑的头部，此时点击 logo 关闭窗口，否则回到首页
  old: {
    type: Boolean,
    default: false
  }
})

const router = useRouter()

function onLogoClick () {
  if (props.old) {
    window.close()
    return
  }

  router.push('/2024')
}
</script>

<template>
  <header class="header fixed top-0 left-0 z-[9999] h-150 w-full pt-30 bg-page" :class="{ oldtop: old }">
    <div class="wrapper flex justify-center">
      <div class="left border-r-2 border-line">
        <a href="https://space.bilibili.com/501779432" target="_blank" rel="noopener">
          <img class="w-200 h-100 object-contain" :src="asset('louis2.jpg')" alt="路易斯兄弟">
        </a>
      </div>
      <div class="right">
        <a href="#" @click.prevent="onLogoClick">
          <img class="w-200 h-100 object-contain" :src="asset('logo.jpg')" alt="路易斯兄弟音乐奖">
        </a>
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
@use '@/editions/2024/styles/core' as *;

@include mobile {
  .header {
    padding-top: 10px;
    height: 73px;
  }

  .header img {
    width: 80px;
    height: 40px;
  }

  .left {
    border-right-width: 0.5px;
  }

  // 历届/详情页的紧凑头部
  .oldtop {
    height: 60px;
  }
}
</style>
