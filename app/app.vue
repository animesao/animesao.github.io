<script setup lang="ts">
import { siteConfig } from '~/data/siteConfig'

const { locale } = useI18n()

useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} · ${siteConfig.name}` : `${siteConfig.name} · Open-Source Developer`
  },
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'color-scheme', content: 'dark' },
    { name: 'theme-color', content: '#070f0f' },
    { name: 'author', content: 'animesao' }
  ],
  htmlAttrs: {
    lang: computed(() => locale.value)
  }
})
</script>

<template>
  <UApp>
    <div class="relative min-h-screen flex flex-col bg-[#070f0f] text-[#f0efe2] selection:bg-[#34d3aa]/30 selection:text-[#f0efe2]">
      <!-- Subtle global atmospheric clinic-teal lighting & architectural grid -->
      <div
        class="fixed inset-0 bg-clinic-grid pointer-events-none opacity-80 z-0"
        aria-hidden="true"
      />
      <div
        class="fixed inset-x-0 top-0 h-[540px] bg-clinic-mist pointer-events-none z-0"
        aria-hidden="true"
      />

      <AppHeader />
      <main
        id="main-content"
        class="relative z-10 flex-1"
      >
        <NuxtPage />
      </main>
      <AppFooter />
      <AppLicenseModal />
    </div>
  </UApp>
</template>
