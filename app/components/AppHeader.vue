<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { publicContacts } from '~/data/links'

const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()
const isMobileMenuOpen = ref(false)
const scrollProgress = ref(0)
const isScrolled = ref(false)

const navItems = [
  { labelKey: 'nav.home', to: '/', jp: 'ホーム' },
  { labelKey: 'nav.projects', to: '/projects', jp: '開発' },
  { labelKey: 'nav.stack', to: '/stack', jp: '技術' },
  { labelKey: 'nav.notes', to: '/notes', jp: '記事' },
  { labelKey: 'nav.about', to: '/about', jp: '概要' }
]

function isNavActive(to: string): boolean {
  const target = localePath(to)
  const current = route.path.replace(/\/$/, '') || '/'
  const normalizedTarget = target.replace(/\/$/, '') || '/'

  if (to === '/') {
    return current === normalizedTarget
  }
  return current === normalizedTarget || current.startsWith(`${normalizedTarget}/`)
}

function updateScroll() {
  const doc = document.documentElement
  const scrollTop = window.scrollY || doc.scrollTop || 0
  const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
  isScrolled.value = scrollTop > 12
  scrollProgress.value = Math.min(1, Math.max(0, scrollTop / maxScroll))
}

let rafId = 0
function onScroll() {
  if (rafId) return
  rafId = window.requestAnimationFrame(() => {
    updateScroll()
    rafId = 0
  })
}

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  if (rafId) window.cancelAnimationFrame(rafId)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})

function toggleMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function closeMenu() {
  isMobileMenuOpen.value = false
}
</script>

<template>
  <header
    class="sticky top-0 z-50 w-full border-b backdrop-blur-xl transition-colors duration-300"
    :class="isScrolled
      ? 'border-[#34d3aa]/20 bg-[#060d0d]/92 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.85)]'
      : 'border-[#bee4d8]/12 bg-[#070f0f]/82'"
  >
    <!-- Subtle sweeping top mint/cream energy beam -->
    <div
      class="h-[2px] w-full bg-[#34d3aa]/15 bg-header-shimmer"
      aria-hidden="true"
    />

    <!-- Accessibility skip link -->
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#ebe9d3] focus:text-[#070f0f] focus:font-mono focus:text-xs focus:font-bold"
    >
      Skip to content
    </a>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
      <!-- Logo -->
      <NuxtLink
        :to="localePath('/')"
        class="shrink-0 flex items-center"
        aria-label="ANIMESAO Home"
      >
        <AppLogo />
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav
        class="hidden md:flex items-center h-full gap-1"
        aria-label="Main Navigation"
      >
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="localePath(item.to)"
          class="group relative h-full px-3.5 inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase transition-colors duration-200"
          :class="isNavActive(item.to)
            ? 'text-[#f0efe2] font-semibold'
            : 'text-[#83a39a] hover:text-[#f0efe2]'"
        >
          <span
            v-if="isNavActive(item.to)"
            class="w-1.5 h-1.5 bg-[#34d3aa] rotate-45 transition-transform duration-300"
            aria-hidden="true"
          />
          <span>{{ t(item.labelKey) }}</span>
          <span
            class="absolute bottom-0 inset-x-2 h-[2px] bg-[#34d3aa] origin-left transition-transform duration-300 ease-out"
            :class="isNavActive(item.to) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 opacity-55'"
            aria-hidden="true"
          />
        </NuxtLink>
      </nav>

      <!-- Desktop Right Actions -->
      <div class="hidden md:flex items-center gap-2">
        <LanguageSwitcher />

        <a
          v-if="publicContacts.github"
          :href="publicContacts.github"
          target="_blank"
          rel="noopener noreferrer"
          class="w-8 h-8 border border-[#bee4d8]/15 bg-[#0c1717] text-[#83a39a] hover:text-[#f0efe2] hover:border-[#34d3aa]/55 hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center justify-center"
          aria-label="GitHub Profile"
        >
          <UIcon
            name="i-simple-icons-github"
            class="w-4 h-4"
          />
        </a>

        <a
          v-if="publicContacts.discord"
          :href="publicContacts.discord"
          target="_blank"
          rel="noopener noreferrer"
          class="w-8 h-8 border border-[#bee4d8]/15 bg-[#0c1717] text-[#83a39a] hover:text-[#34d3aa] hover:border-[#34d3aa]/55 hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center justify-center"
          aria-label="Cardinal Discord Community"
        >
          <UIcon
            name="i-simple-icons-discord"
            class="w-4 h-4"
          />
        </a>
      </div>

      <!-- Mobile Menu Button -->
      <div class="flex items-center gap-2 md:hidden">
        <LanguageSwitcher />

        <button
          type="button"
          class="w-9 h-9 border border-[#bee4d8]/15 bg-[#0c1717] text-[#f0efe2] hover:border-[#34d3aa]/50 inline-flex items-center justify-center cursor-pointer interactive-tap active:scale-95"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="mobile-nav"
          :aria-label="isMobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
          @click="toggleMenu"
        >
          <UIcon
            :name="isMobileMenuOpen ? 'i-lucide-x' : 'i-lucide-menu'"
            class="w-4 h-4 transition-transform duration-200"
            :class="isMobileMenuOpen ? 'rotate-90' : ''"
          />
        </button>
      </div>
    </div>

    <!-- Scroll progress laser bar -->
    <div
      class="absolute bottom-0 left-0 right-0 h-[2px] pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div
        class="h-full w-full origin-left bg-gradient-to-r from-[#34d3aa] via-[#ebe9d3] to-[#34d3aa] transition-transform duration-100 ease-out"
        :style="{ transform: `scaleX(${scrollProgress})` }"
      />
    </div>

    <!-- Mobile Navigation Drawer -->
    <Transition name="drawer">
      <div
        v-if="isMobileMenuOpen"
        id="mobile-nav"
        class="md:hidden border-t border-[#bee4d8]/10 bg-[#0a1414] px-4 py-4 space-y-1"
      >
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="localePath(item.to)"
          class="flex items-center justify-between px-3 py-2.5 font-mono text-xs uppercase tracking-wider border transition-all duration-150 active:scale-[0.99]"
          :class="isNavActive(item.to)
            ? 'text-[#34d3aa] bg-[#34d3aa]/10 border-[#34d3aa]/35 font-semibold'
            : 'text-[#c1d3cb] border-transparent hover:bg-[#112121] hover:text-[#f0efe2]'"
          @click="closeMenu"
        >
          <span>{{ t(item.labelKey) }}</span>
          <span class="text-[10px] text-[#83a39a] tracking-widest">{{ item.jp }}</span>
        </NuxtLink>

        <div class="pt-3 mt-3 border-t border-[#bee4d8]/10 flex items-center justify-between gap-3 px-1">
          <a
            v-if="publicContacts.github"
            :href="publicContacts.github"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 text-xs font-mono text-[#c1d3cb] hover:text-[#34d3aa] transition-colors"
          >
            <UIcon
              name="i-simple-icons-github"
              class="w-4 h-4"
            />
            <span>@animesao</span>
          </a>
          <a
            v-if="publicContacts.discord"
            :href="publicContacts.discord"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 text-xs font-mono text-[#c1d3cb] hover:text-[#34d3aa] transition-colors"
          >
            <UIcon
              name="i-simple-icons-discord"
              class="w-4 h-4"
            />
            <span>Discord</span>
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>
