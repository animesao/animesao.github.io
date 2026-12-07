<script setup lang="ts">
const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
</script>

<template>
  <div class="inline-flex items-center border border-[#bee4d8]/15 bg-[#0c1717] p-0.5 text-[11px] font-mono">
    <NuxtLink
      :to="switchLocalePath('ru')"
      class="px-2 py-1 transition-colors duration-150"
      :class="locale === 'ru'
        ? 'bg-[#34d3aa]/15 text-[#34d3aa] font-semibold'
        : 'text-[#83a39a] hover:text-[#f0efe2]'"
      aria-label="Переключить на русский язык"
    >
      RU
    </NuxtLink>
    <span
      class="text-[#bee4d8]/20 px-0.5 select-none"
      aria-hidden="true"
    >/</span>
    <NuxtLink
      :to="switchLocalePath('en')"
      class="px-2 py-1 transition-colors duration-150"
      :class="locale === 'en'
        ? 'bg-[#34d3aa]/15 text-[#34d3aa] font-semibold'
        : 'text-[#83a39a] hover:text-[#f0efe2]'"
      aria-label="Switch to English language"
    >
      EN
    </NuxtLink>
  </div>
</template>
