<script setup lang="ts">
import { notesData } from '~/data/notes'

const { locale, t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => locale.value === 'ru' ? 'Заметки и статьи' : 'Notes & Articles',
  description: () => locale.value === 'ru'
    ? 'Технические заметки разработчика animesao об архитектуре связки Cardinal Panel и Wings, рантайме на Go и Linux-примитивах.'
    : 'Engineering notes by animesao on Cardinal Panel & Wings architecture, Go runtime internals, and Linux primitives.',
  ogTitle: () => locale.value === 'ru' ? 'Заметки и статьи · animesao' : 'Notes & Articles · animesao'
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12 animate-reveal">
    <!-- Header -->
    <div class="space-y-4 border-b border-[#bee4d8]/12 pb-8">
      <div class="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#34d3aa]">
        <TacticalCross
          tone="mint"
          :size="11"
        />
        <span>{{ locale === 'ru' ? 'ТЕХНИЧЕСКИЙ ЖУРНАЛ' : 'ENGINEERING JOURNAL' }} · ノート</span>
      </div>
      <h1 class="text-3xl sm:text-5xl font-display font-bold text-[#f0efe2]">
        {{ t('notes.title') }}
      </h1>
      <p class="text-base text-[#c1d3cb] max-w-2xl leading-relaxed">
        {{ t('notes.subtitle') }}
      </p>
    </div>

    <!-- Articles List -->
    <div class="space-y-6">
      <article
        v-for="(note, idx) in notesData"
        :key="note.id"
        v-reveal="idx * 90"
        class="border border-[#bee4d8]/14 bg-[#0c1717] hover:bg-[#102020] hover:border-[#34d3aa]/50 p-6 sm:p-8 hud-corners hud-corners-hover card-hover-lift group"
      >
        <header class="flex flex-wrap items-center justify-between gap-3 mb-4 font-mono text-xs">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-[#34d3aa] font-semibold">
              LOG // 0{{ idx + 1 }}
            </span>
            <span
              v-if="note.badge"
              class="px-2 py-0.5 bg-[#e05a47]/15 text-[#e05a47] border border-[#e05a47]/40 text-[11px] font-semibold"
            >
              {{ note.badge[locale as 'ru' | 'en'] }}
            </span>
            <span class="px-2 py-0.5 bg-[#34d3aa]/10 text-[#34d3aa] border border-[#34d3aa]/25 text-[11px]">
              {{ note.category[locale as 'ru' | 'en'] }}
            </span>
            <span class="px-2 py-0.5 bg-[#070f0f] text-[#83a39a] border border-[#bee4d8]/10 text-[11px] inline-flex items-center gap-1.5">
              <UIcon
                name="i-lucide-clock"
                class="w-3 h-3"
              />
              {{ note.readTime[locale as 'ru' | 'en'] }}
            </span>
          </div>

          <time
            :datetime="note.date"
            class="text-[#83a39a] inline-flex items-center gap-1.5 text-[11px]"
          >
            <UIcon
              name="i-lucide-calendar"
              class="w-3.5 h-3.5"
            />
            {{ note.date }}
          </time>
        </header>

        <NuxtLink
          :to="localePath(`/notes/${note.slug}`)"
          class="block mb-3"
        >
          <h2 class="text-xl sm:text-2xl font-semibold text-[#f0efe2] group-hover:text-[#34d3aa] transition-colors leading-snug">
            {{ note.title[locale as 'ru' | 'en'] }}
          </h2>
        </NuxtLink>

        <p class="text-sm sm:text-base text-[#c1d3cb]/90 leading-relaxed mb-6">
          {{ note.summary[locale as 'ru' | 'en'] }}
        </p>

        <footer class="pt-4 border-t border-[#bee4d8]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex flex-wrap gap-1.5">
            <span
              v-for="tag in note.tags"
              :key="tag"
              class="px-2 py-0.5 text-[10px] font-mono bg-[#070f0f] text-[#83a39a] border border-[#bee4d8]/10"
            >
              #{{ tag }}
            </span>
          </div>

          <NuxtLink
            :to="localePath(`/notes/${note.slug}`)"
            class="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#ebe9d3] group-hover:text-[#34d3aa] transition-colors self-start sm:self-auto shrink-0"
          >
            <span>{{ locale === 'ru' ? 'Читать заметку' : 'Read article' }}</span>
            <UIcon
              name="i-lucide-arrow-right"
              class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
            />
          </NuxtLink>
        </footer>
      </article>
    </div>

    <div class="border border-[#bee4d8]/10 bg-[#081111] px-5 py-4 text-center font-mono text-xs text-[#83a39a]">
      {{ locale === 'ru'
        ? 'Все заметки основаны на реальном open-source коде репозиториев Cardinal, Wings и Panel.'
        : 'All articles are derived directly from verified open-source code across Cardinal, Wings, and Panel.'
      }}
    </div>
  </div>
</template>
