<script setup lang="ts">
import { ref, computed } from 'vue'
import { techStackData, type TechStatus } from '~/data/techStack'

const { locale, t } = useI18n()
const statusFilter = ref<'all' | TechStatus>('all')

const visibleCategories = computed(() => {
  if (statusFilter.value === 'all') return techStackData
  return techStackData
    .map(cat => ({
      ...cat,
      items: cat.items.filter(item => item.status === statusFilter.value)
    }))
    .filter(cat => cat.items.length > 0)
})

useSeoMeta({
  title: () => locale.value === 'ru' ? 'Технологический стек' : 'Tech Stack',
  description: () => locale.value === 'ru'
    ? 'Технологический профиль animesao: Go, TypeScript, Nuxt 4, Linux namespaces, cgroups v2, Arena.ai, OpenCode и Gemini 3.8 Flash.'
    : 'Engineering tech stack of animesao: Go, TypeScript, Nuxt 4, Linux namespaces, cgroups v2, Arena.ai, OpenCode, and Gemini 3.8 Flash.',
  ogTitle: () => locale.value === 'ru' ? 'Технологический стек · animesao' : 'Tech Stack · animesao'
})
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14 animate-reveal">
    <!-- Header -->
    <div class="space-y-5 border-b border-[#bee4d8]/12 pb-8">
      <div class="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#34d3aa]">
        <TacticalCross
          tone="cream"
          :size="11"
        />
        <span>{{ t('stackSection.eyebrow') }} · 技術スタック</span>
      </div>
      <h1 class="text-3xl sm:text-5xl font-display font-bold text-[#f0efe2]">
        {{ t('nav.stack') }}
      </h1>
      <p class="text-base text-[#c1d3cb] max-w-3xl leading-relaxed">
        {{ locale === 'ru'
          ? 'Структурированный обзор языков, системных примитивов, веб-фреймворков и AI-инструментов (включая Arena.ai и OpenCode) с реальным контекстом применения.'
          : 'Structured overview of languages, Linux system primitives, web frameworks, and AI tools (including Arena.ai and OpenCode) with real usage context.'
        }}
      </p>

      <!-- Interactive Status Legend (4 distinct accessible tones!) -->
      <div class="flex flex-wrap items-center gap-2 pt-2 text-xs font-mono">
        <button
          type="button"
          class="px-3 py-1.5 border transition-all duration-150 cursor-pointer interactive-tap active:scale-[0.97]"
          :class="statusFilter === 'all'
            ? 'bg-[#ebe9d3] text-[#070f0f] border-[#ebe9d3] font-bold'
            : 'bg-[#0c1717] text-[#c1d3cb] border-[#bee4d8]/15 hover:border-[#34d3aa]/45'"
          @click="statusFilter = 'all'"
        >
          {{ locale === 'ru' ? 'Все' : 'All' }}
        </button>

        <button
          type="button"
          class="inline-flex items-center gap-2 px-3 py-1.5 border transition-all duration-150 cursor-pointer interactive-tap active:scale-[0.97]"
          :class="statusFilter === 'in-projects'
            ? 'bg-[#34d3aa]/20 text-[#34d3aa] border-[#34d3aa] font-semibold'
            : 'bg-[#34d3aa]/8 text-[#34d3aa] border-[#34d3aa]/30 hover:border-[#34d3aa]/60'"
          @click="statusFilter = statusFilter === 'in-projects' ? 'all' : 'in-projects'"
        >
          <span class="w-2 h-2 bg-[#34d3aa]" />
          <span>{{ locale === 'ru' ? 'В ключевых проектах' : 'In Core Projects' }}</span>
        </button>

        <button
          type="button"
          class="inline-flex items-center gap-2 px-3 py-1.5 border transition-all duration-150 cursor-pointer interactive-tap active:scale-[0.97]"
          :class="statusFilter === 'current-stack'
            ? 'bg-[#ebe9d3]/22 text-[#ebe9d3] border-[#ebe9d3] font-semibold'
            : 'bg-[#ebe9d3]/8 text-[#ebe9d3] border-[#ebe9d3]/28 hover:border-[#ebe9d3]/60'"
          @click="statusFilter = statusFilter === 'current-stack' ? 'all' : 'current-stack'"
        >
          <span class="w-2 h-2 bg-[#ebe9d3]" />
          <span>{{ locale === 'ru' ? 'Текущий рабочий стек' : 'Current Stack' }}</span>
        </button>

        <button
          type="button"
          class="inline-flex items-center gap-2 px-3 py-1.5 border transition-all duration-150 cursor-pointer interactive-tap active:scale-[0.97]"
          :class="statusFilter === 'learning'
            ? 'bg-[#7dd3fc]/20 text-[#7dd3fc] border-[#7dd3fc] font-semibold'
            : 'bg-[#7dd3fc]/8 text-[#7dd3fc] border-[#7dd3fc]/30 hover:border-[#7dd3fc]/60'"
          @click="statusFilter = statusFilter === 'learning' ? 'all' : 'learning'"
        >
          <span class="w-2 h-2 bg-[#7dd3fc]" />
          <span>{{ locale === 'ru' ? 'Эксперименты / скрипты' : 'Experiments & Scripts' }}</span>
        </button>

        <span
          class="inline-flex items-center gap-2 px-3 py-1.5 border bg-[#e05a47]/8 text-[#e05a47] border-[#e05a47]/30 opacity-75"
          :title="locale === 'ru' ? 'Сейчас нет запланированных позиций' : 'No planned items currently'"
        >
          <span class="w-2 h-2 bg-[#e05a47]" />
          <span>{{ locale === 'ru' ? 'Запланировано (0)' : 'Planned (0)' }}</span>
        </span>
      </div>
    </div>

    <!-- Tech Categories -->
    <div class="space-y-14">
      <section
        v-for="(category, cIdx) in visibleCategories"
        :key="category.id"
        v-reveal="cIdx * 60"
        class="space-y-5"
      >
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div class="font-mono text-[11px] uppercase tracking-[0.16em] text-[#34d3aa] mb-1">
              {{ category.code }} // {{ category.katakana }}
            </div>
            <h2 class="text-xl sm:text-2xl font-semibold text-[#f0efe2]">
              {{ category.title[locale as 'ru' | 'en'] }}
            </h2>
            <p class="text-sm text-[#83a39a] mt-1">
              {{ category.description[locale as 'ru' | 'en'] }}
            </p>
          </div>
          <span class="font-mono text-xs text-[#83a39a]">
            {{ category.items.length }} {{ locale === 'ru' ? 'поз.' : 'items' }}
          </span>
        </div>

        <TransitionGroup
          name="list"
          tag="div"
          class="grid grid-cols-1 gap-4"
          :class="category.items.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'"
        >
          <TechCard
            v-for="item in category.items"
            :key="item.id"
            :item="item"
          />
        </TransitionGroup>
      </section>
    </div>
  </div>
</template>
