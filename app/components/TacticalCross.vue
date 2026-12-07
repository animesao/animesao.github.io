<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'mint' | 'cream' | 'signal' | 'muted'
    centerDot?: boolean
    size?: number
    spin?: boolean
  }>(),
  {
    tone: 'mint',
    centerDot: false,
    size: 14,
    spin: false
  }
)

const fillMap = {
  mint: '#34d3aa',
  cream: '#ebe9d3',
  signal: '#e05a47',
  muted: '#5f7e76'
}
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    class="shrink-0 transition-transform duration-300 ease-out"
    :class="spin ? 'animate-cross-spin' : 'group-hover:rotate-90'"
  >
    <!-- 4-segment hollow tactical cross echoing the avatar's headband & sleeve insignia -->
    <rect
      x="6"
      y="1"
      width="4"
      height="4.5"
      :fill="fillMap[tone]"
    />
    <rect
      x="6"
      y="10.5"
      width="4"
      height="4.5"
      :fill="fillMap[tone]"
    />
    <rect
      x="1"
      y="6"
      width="4.5"
      height="4"
      :fill="fillMap[tone]"
    />
    <rect
      x="10.5"
      y="6"
      width="4.5"
      height="4"
      :fill="fillMap[tone]"
    />
    <rect
      v-if="centerDot"
      x="6.5"
      y="6.5"
      width="3"
      height="3"
      fill="#e05a47"
    />
  </svg>
</template>
