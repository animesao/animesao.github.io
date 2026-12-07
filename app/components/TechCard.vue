<script setup lang="ts">
import type { TechItem } from '~/data/techStack'

const props = defineProps<{
  item: TechItem
}>()

const { locale } = useI18n()

const statusClasses = computed(() => {
  switch (props.item.status) {
    case 'in-projects':
      return 'bg-[#34d3aa]/10 text-[#34d3aa] border-[#34d3aa]/30'
    case 'current-stack':
      return 'bg-[#ebe9d3]/10 text-[#ebe9d3] border-[#ebe9d3]/28'
    case 'learning':
      return 'bg-[#7dd3fc]/10 text-[#7dd3fc] border-[#7dd3fc]/30'
    case 'planned':
      return 'bg-[#e05a47]/10 text-[#e05a47] border-[#e05a47]/30'
    default:
      return 'bg-[#bee4d8]/8 text-[#c1d3cb] border-[#bee4d8]/20'
  }
})
</script>

<template>
  <article class="flex flex-col border border-[#bee4d8]/12 bg-[#0c1717] hover:bg-[#102020] hover:border-[#34d3aa]/45 card-hover-lift p-5 group">
    <header class="flex items-start justify-between gap-3 mb-3">
      <div class="flex items-center gap-3 min-w-0">
        <div class="w-9 h-9 border border-[#bee4d8]/15 bg-[#070f0f] text-[#ebe9d3] group-hover:text-[#34d3aa] group-hover:border-[#34d3aa]/45 group-hover:scale-105 transition-all duration-200 inline-flex items-center justify-center shrink-0">
          <UIcon
            :name="item.icon"
            class="w-4 h-4"
          />
        </div>
        <h3 class="text-sm font-semibold text-[#f0efe2] group-hover:text-[#34d3aa] transition-colors truncate">
          {{ item.name }}
        </h3>
      </div>

      <span
        class="px-2 py-0.5 text-[10px] font-mono border whitespace-nowrap shrink-0"
        :class="statusClasses"
      >
        {{ item.statusLabel[locale as 'ru' | 'en'] }}
      </span>
    </header>

    <p class="text-sm text-[#c1d3cb]/88 leading-relaxed">
      {{ item.context[locale as 'ru' | 'en'] }}
    </p>
  </article>
</template>
