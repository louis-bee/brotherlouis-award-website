import { asset } from '@/editions/2024/utils/assets'

const PLACEHOLDER = asset('logo.jpg')

// 图片懒加载：进入视口后再加载真实地址
const lazy = {
  created (el, binding) {
    el.setAttribute('data-src', binding.value)
    el.src = PLACEHOLDER
  },
  mounted (el) {
    el._lazyObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return

        entry.target.src = entry.target.getAttribute('data-src')
        observer.unobserve(entry.target)
      })
    })
    el._lazyObserver.observe(el)
  },
  unmounted (el) {
    el._lazyObserver?.disconnect()
    el._lazyObserver = null
  }
}

export default {
  install (app) {
    app.directive('lazy', lazy)
  }
}
