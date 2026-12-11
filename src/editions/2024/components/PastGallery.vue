<script setup>
import { asset } from '@/editions/2024/utils/assets'

const props = defineProps({
  images: {
    type: Array,
    required: true
  },
  // 对应历届页面：first / second / third
  variant: {
    type: String,
    default: 'first'
  }
})

// 各届长图的基础宽度与间距（数值即设计稿 px）
const BASE = {
  first: { width: 'w-500', mt: 'mt-14' },
  second: { width: 'w-550', mt: 'mt-10' },
  third: { width: 'w-700', mt: 'mt-10' }
}

// 末尾小图标更窄
const LAST_WIDTH = { first: 'w-200', second: 'w-150', third: 'w-150' }

// 首图额外留白 / 紧凑排布
const SPECIAL_MT = { first: 'mt-150', mtz: 'mt-0' }

// 每个 figure 只保留一组 width/margin 工具类，避免同名工具类互相覆盖
function figureClass (image) {
  const base = BASE[props.variant]
  const isLast = image.variant === 'last'
  const width = isLast ? LAST_WIDTH[props.variant] : base.width
  const mt = SPECIAL_MT[image.variant] ?? base.mt

  return `${width} ${mt}`
}
</script>

<template>
  <div class="past-gallery block" :class="`past-gallery--${variant}`">
    <figure
      v-for="(image, index) in images"
      :key="image.src"
      class="pic mx-auto"
      :class="[image.variant ? `pic--${image.variant}` : null, figureClass(image)]"
    >
      <img v-lazy="asset(image.src)" :alt="`历届图片 ${index + 1}`">
    </figure>
  </div>
</template>

<style lang="scss" scoped>
@use '@/editions/2024/styles/core' as *;

@include mobile {
  .past-gallery {
    // 对应紧凑头部（60px）的高度
    margin-top: 60px;

    figure {
      margin-top: 170px;
      width: 100vw;
    }

    figure.pic--first {
      margin-top: 180px;
    }
  }

  .past-gallery--first {
    figure.pic--mtz {
      margin-top: 2px;
    }

    figure.pic--last {
      margin-top: 200px;
      width: 40vw;
      padding-bottom: 200px;
    }
  }

  .past-gallery--second {
    figure.pic--last {
      margin-top: 200px;
      width: 40vw;
      margin-bottom: 200px;
    }
  }

  .past-gallery--third {
    figure {
      margin-top: 260px;
    }

    figure.pic--first {
      margin-top: 180px;
      width: 100vw;
    }

    figure.pic--last {
      margin-top: 210px;
      width: 40vw;
      margin-bottom: 200px;
    }
  }
}
</style>
