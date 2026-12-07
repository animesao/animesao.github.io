<script setup lang="ts">
import { ref, computed } from 'vue'

const props = withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg'
    showText?: boolean
  }>(),
  {
    size: 'md',
    showText: true
  }
)

const logoSources = [
  '/custom/logo.svg?v=2',
  '/custom/logo.png',
  '/custom/logo.jpg'
]

const currentSrcIndex = ref(0)
const hasValidLogo = ref(true)

const currentSrc = computed(() => {
  return logoSources[currentSrcIndex.value] || ''
})

function onLogoError() {
  if (currentSrcIndex.value < logoSources.length - 1) {
    currentSrcIndex.value++
  } else {
    hasValidLogo.value = false
  }
}

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return {
        box: 'w-8 h-8',
        text: 'text-xs',
        tag: 'text-[9px]',
        fallback: 'text-xs'
      }
    case 'lg':
      return {
        box: 'w-11 h-11',
        text: 'text-base',
        tag: 'text-[10px]',
        fallback: 'text-base'
      }
    case 'md':
    default:
      return {
        box: 'w-9 h-9',
        text: 'text-sm',
        tag: 'text-[10px]',
        fallback: 'text-sm'
      }
  }
})
</script>

<template>
  <div class="inline-flex items-center gap-3 select-none group shrink-0">
    <div
      class="relative flex items-center justify-center rounded-sm overflow-hidden transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 shrink-0"
      :class="sizeClasses.box"
    >
      <img
        v-if="hasValidLogo"
        :src="currentSrc"
        alt="animesao logo"
        class="w-full h-full object-contain"
        @error="onLogoError"
      >
      <div
        v-else
        class="w-full h-full border border-[#34d3aa]/40 bg-[#0c1717] flex items-center justify-center font-display font-bold text-[#34d3aa] cut-corner-sm"
        :class="sizeClasses.fallback"
      >
        A
      </div>
    </div>

    <div
      v-if="showText"
      class="flex items-center gap-2.5"
    >
      <span
        class="font-display font-bold tracking-[0.08em] text-[#f0efe2] group-hover:text-[#34d3aa] transition-colors"
        :class="sizeClasses.text"
      >
        ANIMESAO
      </span>
      <span
        class="hidden sm:inline-block h-3.5 w-px bg-[#bee4d8]/20"
        aria-hidden="true"
      />
      <span
        class="hidden sm:inline-block font-mono tracking-[0.18em] text-[#83a39a] uppercase"
        :class="sizeClasses.tag"
      >
        DEV // OSS
      </span>
    </div>
  </div>
</template>
