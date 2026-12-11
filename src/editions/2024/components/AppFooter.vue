<script setup>
defineProps({
  // 是否显示备案号，默认不开启
  showIcp: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <footer class="footer flex justify-center items-center h-400 w-full overflow-hidden bg-page mt-auto">
    <slot />
    <div v-if="showIcp" class="icp-footer">
      <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">粤ICP备2025414122号</a>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.icp-footer {
  // 位于 footer 内部，贴底对齐
  align-self: flex-end;
  width: 100%;
  padding: 6px 0 calc(6px + env(safe-area-inset-bottom));
  text-align: center;
  font-size: 12px;
  line-height: 20px;
  color: #666;
  background: #d2d2cf;

  a {
    color: #666;
    text-decoration: none;

    &:hover {
      color: #333;
    }
  }
}
</style>
