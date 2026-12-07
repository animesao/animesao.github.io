<script setup lang="ts">
import { ref, computed } from 'vue'

const props = withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg' | 'xl'
    variant?: 'square' | 'portrait' | 'wide'
    showScanlines?: boolean
    showBrackets?: boolean
    alt?: string
  }>(),
  {
    size: 'md',
    variant: 'square',
    showScanlines: false,
    showBrackets: true,
    alt: 'animesao avatar'
  }
)

const avatarSources = [
  '/custom/avatar.jpg',
  '/custom/avatar.png',
  '/custom/avatar.svg'
]

const currentSrcIndex = ref(0)
const hasValidImage = ref(true)

const currentSrc = computed(() => {
  return avatarSources[currentSrcIndex.value] || ''
})

function onImageError() {
  if (currentSrcIndex.value < avatarSources.length - 1) {
    currentSrcIndex.value++
  } else {
    hasValidImage.value = false
  }
}

const frameClasses = computed(() => {
  if (props.variant === 'wide') {
    return 'w-full aspect-[16/10]'
  }
  if (props.variant === 'portrait') {
    return 'w-full aspect-[4/3] sm:aspect-[16/11]'
  }
  switch (props.size) {
    case 'sm':
      return 'w-9 h-9'
    case 'lg':
      return 'w-20 h-20'
    case 'xl':
      return 'w-28 h-28 sm:w-32 sm:h-32'
    case 'md':
    default:
      return 'w-12 h-12'
  }
})
</script>

<template>
  <div
    class="relative overflow-hidden bg-[#0c1717] border border-[#bee4d8]/15 select-none group"
    :class="[frameClasses, showBrackets ? 'p-1 hud-corners' : '']"
  >
    <div class="relative w-full h-full overflow-hidden bg-[#070f0f]">
      <img
        v-if="hasValidImage"
        :src="currentSrc"
        :alt="alt"
        class="w-full h-full object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        loading="eager"
        @error="onImageError"
      >

      <div
        v-else
        class="w-full h-full bg-gradient-to-br from-[#122626] to-[#070f0f] flex flex-col items-center justify-center gap-2 font-display font-bold text-[#34d3aa] text-2xl"
      >
        <span>A</span>
        <TacticalCross
          tone="cream"
          :size="12"
        />
      </div>

      <!-- Optional subtle clinical vignette, scanlines & drifting HUD scan beam -->
      <div
        v-if="showScanlines"
        class="absolute inset-0 bg-scanlines opacity-20 pointer-events-none"
        aria-hidden="true"
      />
      <div
        v-if="showScanlines"
        class="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#34d3aa]/16 to-transparent border-b border-[#34d3aa]/30 animate-hud-scan pointer-events-none"
        aria-hidden="true"
      />
      <div
        v-if="variant !== 'square'"
        class="absolute inset-0 bg-gradient-to-t from-[#070f0f]/80 via-transparent to-[#070f0f]/20 pointer-events-none"
        aria-hidden="true"
      />
    </div>
  </div>
</template>
