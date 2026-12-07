import type { Directive } from 'vue'

interface RevealElement extends HTMLElement {
  __revealObserver?: IntersectionObserver
}

const revealDirective: Directive<RevealElement, number | undefined> = {
  getSSRProps() {
    // Keep prerendered HTML visible immediately for SSR/SEO/no-JS
    return {}
  },

  mounted(el, binding) {
    if (typeof window === 'undefined') return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      return
    }

    const rect = el.getBoundingClientRect()
    const alreadyInView = rect.top < window.innerHeight * 0.94 && rect.bottom > 0
    if (alreadyInView) {
      return
    }

    const delay = typeof binding.value === 'number' ? binding.value : 0
    el.style.setProperty('--reveal-delay', `${delay}ms`)
    el.classList.add('reveal-init')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            requestAnimationFrame(() => {
              el.classList.add('reveal-visible')
            })
            observer.unobserve(el)
          }
        }
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -28px 0px'
      }
    )

    observer.observe(el)
    el.__revealObserver = observer
  },

  beforeUnmount(el) {
    if (el.__revealObserver) {
      el.__revealObserver.disconnect()
      delete el.__revealObserver
    }
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', revealDirective)
})
