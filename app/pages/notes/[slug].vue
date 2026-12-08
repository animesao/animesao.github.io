<script setup lang="ts">
import { ref, computed } from 'vue'
import { notesData } from '~/data/notes'

const route = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()

const slug = computed(() => route.params.slug as string)
const note = computed(() => notesData.find(n => n.slug === slug.value))

const tocItems = computed(() => {
  if (!note.value) return []
  return note.value.sections
    .map((section, idx) => ({
      id: `section-${idx + 1}`,
      title: section.title?.[locale.value as 'ru' | 'en'] || ''
    }))
    .filter(item => item.title.length > 0)
})

const copiedSnippet = ref<string | null>(null)
const copiedArticleLink = ref(false)

async function copyCode(codeText: string, id: string) {
  try {
    await navigator.clipboard.writeText(codeText)
    copiedSnippet.value = id
    setTimeout(() => {
      copiedSnippet.value = null
    }, 2000)
  } catch {
    copiedSnippet.value = null
  }
}

async function copyLink() {
  try {
    if (typeof window !== 'undefined') {
      await navigator.clipboard.writeText(window.location.href)
      copiedArticleLink.value = true
      setTimeout(() => {
        copiedArticleLink.value = false
      }, 2000)
    }
  } catch {
    copiedArticleLink.value = false
  }
}

useSeoMeta({
  title: () => note.value
    ? note.value.title[locale.value as 'ru' | 'en']
    : (locale.value === 'ru' ? 'Заметка не найдена' : 'Article Not Found'),
  description: () => note.value
    ? note.value.summary[locale.value as 'ru' | 'en']
    : '',
  ogTitle: () => note.value ? note.value.title[locale.value as 'ru' | 'en'] : 'animesao',
  ogDescription: () => note.value ? note.value.summary[locale.value as 'ru' | 'en'] : ''
})
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-reveal">
    <div
      v-if="note"
      class="space-y-10"
    >
      <!-- Top Back & Share Bar -->
      <div class="flex items-center justify-between gap-4 border-b border-[#bee4d8]/12 pb-5">
        <NuxtLink
          :to="localePath('/notes')"
          class="inline-flex items-center gap-2 text-xs font-mono text-[#83a39a] hover:text-[#34d3aa] transition-colors group"
        >
          <UIcon
            name="i-lucide-arrow-left"
            class="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1"
          />
          <span>{{ locale === 'ru' ? 'Все заметки' : 'All notes' }}</span>
        </NuxtLink>

        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#bee4d8]/16 bg-[#0c1717] text-[#c1d3cb] hover:text-[#34d3aa] hover:border-[#34d3aa]/45 text-xs font-mono transition-colors cursor-pointer"
          @click="copyLink"
        >
          <UIcon
            :name="copiedArticleLink ? 'i-lucide-check' : 'i-lucide-share-2'"
            class="w-3.5 h-3.5"
            :class="copiedArticleLink ? 'text-[#34d3aa]' : ''"
          />
          <span>{{ copiedArticleLink ? t('common.copied') : (locale === 'ru' ? 'Поделиться' : 'Share') }}</span>
        </button>
      </div>

      <!-- Article Layout with Desktop Sticky ToC -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <article class="lg:col-span-8 space-y-10 min-w-0">
          <!-- Header -->
          <header class="space-y-5">
            <div class="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span
                v-if="note.badge"
                class="px-2.5 py-0.5 bg-[#e05a47]/15 text-[#e05a47] border border-[#e05a47]/40 font-semibold"
              >
                {{ note.badge[locale as 'ru' | 'en'] }}
              </span>
              <span class="px-2.5 py-0.5 bg-[#34d3aa]/10 text-[#34d3aa] border border-[#34d3aa]/30">
                {{ note.category[locale as 'ru' | 'en'] }}
              </span>
              <span class="px-2.5 py-0.5 bg-[#0c1717] text-[#83a39a] border border-[#bee4d8]/12 inline-flex items-center gap-1.5">
                <UIcon
                  name="i-lucide-clock"
                  class="w-3 h-3"
                />
                {{ note.readTime[locale as 'ru' | 'en'] }}
              </span>
              <time
                :datetime="note.date"
                class="px-2.5 py-0.5 bg-[#0c1717] text-[#83a39a] border border-[#bee4d8]/12 inline-flex items-center gap-1.5"
              >
                <UIcon
                  name="i-lucide-calendar"
                  class="w-3 h-3"
                />
                {{ note.date }}
              </time>
            </div>

            <h1 class="text-2xl sm:text-4xl font-bold text-[#f0efe2] leading-tight tracking-tight">
              {{ note.title[locale as 'ru' | 'en'] }}
            </h1>

            <p class="text-base sm:text-lg text-[#ebe9d3]/90 leading-relaxed border-l-2 border-[#34d3aa] pl-4 py-1">
              {{ note.summary[locale as 'ru' | 'en'] }}
            </p>

            <div class="flex flex-wrap gap-1.5 pt-1">
              <span
                v-for="tag in note.tags"
                :key="tag"
                class="px-2 py-0.5 text-[11px] font-mono bg-[#0c1717] text-[#83a39a] border border-[#bee4d8]/12"
              >
                #{{ tag }}
              </span>
            </div>
          </header>

          <!-- Key Takeaways -->
          <section
            v-if="note.takeaways"
            v-reveal
            class="border border-[#34d3aa]/30 bg-[#34d3aa]/[0.05] p-6 space-y-3"
          >
            <div class="flex items-center gap-2 text-[#34d3aa] font-mono text-xs font-semibold uppercase tracking-[0.14em]">
              <TacticalCross
                tone="mint"
                :size="11"
              />
              <span>{{ locale === 'ru' ? 'Ключевые выводы' : 'Key Takeaways' }}</span>
            </div>
            <ul class="space-y-2.5 text-sm sm:text-[15px] text-[#c1d3cb]">
              <li
                v-for="(takeaway, idx) in note.takeaways[locale as 'ru' | 'en']"
                :key="idx"
                class="flex items-start gap-2.5"
              >
                <span class="text-[#34d3aa] font-mono text-xs mt-1 shrink-0">▸</span>
                <span class="leading-relaxed">{{ takeaway }}</span>
              </li>
            </ul>
          </section>

          <!-- Sections -->
          <div class="space-y-10 text-[#c1d3cb] leading-relaxed text-[15px] sm:text-base">
            <section
              v-for="(section, sIdx) in note.sections"
              :id="`section-${sIdx + 1}`"
              :key="sIdx"
              v-reveal
              class="space-y-4 scroll-mt-24"
            >
              <h2
                v-if="section.title"
                class="text-xl sm:text-2xl font-semibold text-[#f0efe2] pt-5 border-t border-[#bee4d8]/10"
              >
                {{ section.title[locale as 'ru' | 'en'] }}
              </h2>

              <p class="leading-[1.75]">
                {{ section.content[locale as 'ru' | 'en'] }}
              </p>

              <!-- Code Block -->
              <div
                v-if="section.code"
                class="space-y-2 pt-1"
              >
                <div
                  v-if="section.code.caption"
                  class="text-xs font-mono text-[#83a39a] flex items-center gap-2"
                >
                  <UIcon
                    name="i-lucide-terminal"
                    class="w-3.5 h-3.5 text-[#34d3aa]"
                  />
                  <span>{{ section.code.caption }}</span>
                </div>

                <div class="border border-[#bee4d8]/14 bg-[#050a0a] overflow-hidden">
                  <div class="flex items-center justify-between px-4 py-2 bg-[#0a1515] border-b border-[#bee4d8]/10 text-xs font-mono text-[#83a39a]">
                    <span>{{ section.code.language }}</span>
                    <button
                      type="button"
                      class="inline-flex items-center gap-1.5 hover:text-[#34d3aa] transition-colors cursor-pointer"
                      @click="copyCode(section.code.snippet, `${sIdx}`)"
                    >
                      <UIcon
                        :name="copiedSnippet === `${sIdx}` ? 'i-lucide-check' : 'i-lucide-copy'"
                        class="w-3.5 h-3.5"
                        :class="copiedSnippet === `${sIdx}` ? 'text-[#34d3aa]' : ''"
                      />
                      <span>{{ copiedSnippet === `${sIdx}` ? t('common.copied') : (locale === 'ru' ? 'Копировать' : 'Copy') }}</span>
                    </button>
                  </div>
                  <pre class="p-4 overflow-x-auto text-xs sm:text-[13px] font-mono text-[#d4e5de] leading-relaxed"><code>{{ section.code.snippet }}</code></pre>
                </div>
              </div>

              <!-- Callout -->
              <div
                v-if="section.callout"
                class="border border-[#e05a47]/30 bg-[#e05a47]/[0.06] p-4 text-sm text-[#ebe9d3] flex items-start gap-3"
              >
                <UIcon
                  name="i-lucide-shield-alert"
                  class="w-4 h-4 text-[#e05a47] shrink-0 mt-1"
                />
                <span class="leading-relaxed">{{ section.callout[locale as 'ru' | 'en'] }}</span>
              </div>
            </section>
          </div>

          <!-- Footer Navigation (Dynamic related project CTA!) -->
          <footer class="pt-8 border-t border-[#bee4d8]/12 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <NuxtLink
              :to="localePath('/notes')"
              class="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[#bee4d8]/18 bg-[#0c1717] text-[#f0efe2] hover:border-[#34d3aa]/50 hover:text-[#34d3aa] font-mono text-xs transition-colors"
            >
              <UIcon
                name="i-lucide-arrow-left"
                class="w-3.5 h-3.5"
              />
              <span>{{ locale === 'ru' ? 'К списку заметок' : 'All notes' }}</span>
            </NuxtLink>

            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                v-if="note.externalUrl"
                :href="note.externalUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[#34d3aa]/40 bg-[#34d3aa]/10 text-[#34d3aa] hover:bg-[#34d3aa]/20 font-mono text-xs transition-colors"
              >
                <UIcon
                  name="i-simple-icons-github"
                  class="w-3.5 h-3.5"
                />
                <span>{{ note.externalLabel?.[locale as 'ru' | 'en'] || 'GitHub' }}</span>
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="w-3.5 h-3.5"
                />
              </a>

              <NuxtLink
                :to="localePath(`/projects/${note.relatedProjectSlug}`)"
                class="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#ebe9d3] text-[#070f0f] font-mono text-xs font-bold hover:bg-[#f6f5e6] transition-all duration-200 hover:-translate-y-0.5 cut-corner-sm btn-sheen interactive-tap active:scale-[0.98]"
              >
                <span>{{ note.relatedProjectLabel[locale as 'ru' | 'en'] }}</span>
                <UIcon
                  name="i-lucide-arrow-right"
                  class="w-3.5 h-3.5"
                />
              </NuxtLink>
            </div>
          </footer>
        </article>

        <!-- Sticky Sidebar ToC on Desktop -->
        <aside
          v-if="tocItems.length > 0"
          class="hidden lg:block lg:col-span-4 sticky top-24 space-y-6"
        >
          <div class="border border-[#bee4d8]/12 bg-[#0c1717] p-5 space-y-3">
            <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#34d3aa]">
              <TacticalCross
                tone="cream"
                :size="10"
              />
              <span>{{ locale === 'ru' ? 'Содержание' : 'Contents' }}</span>
            </div>
            <nav aria-label="Table of contents">
              <ul class="space-y-2.5 text-xs font-mono">
                <li
                  v-for="item in tocItems"
                  :key="item.id"
                >
                  <a
                    :href="`#${item.id}`"
                    class="block text-[#83a39a] hover:text-[#34d3aa] transition-colors leading-relaxed"
                  >
                    {{ item.title }}
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div class="border border-[#bee4d8]/12 bg-[#081111] p-5 space-y-3 font-mono text-xs">
            <div class="text-[10px] uppercase tracking-widest text-[#83a39a]">
              {{ locale === 'ru' ? 'Связанный проект' : 'Related Project' }}
            </div>
            <NuxtLink
              :to="localePath(`/projects/${note.relatedProjectSlug}`)"
              class="inline-flex items-center gap-2 text-[#ebe9d3] hover:text-[#34d3aa] font-semibold transition-colors"
            >
              <span>{{ note.relatedProjectLabel[locale as 'ru' | 'en'] }}</span>
              <UIcon
                name="i-lucide-arrow-right"
                class="w-3.5 h-3.5"
              />
            </NuxtLink>
            <a
              v-if="note.externalUrl"
              :href="note.externalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-2 text-[#34d3aa] hover:text-[#ebe9d3] transition-colors pt-2 border-t border-[#bee4d8]/10"
            >
              <UIcon
                name="i-simple-icons-github"
                class="w-3.5 h-3.5 shrink-0"
              />
              <span>{{ note.externalLabel?.[locale as 'ru' | 'en'] || 'GitHub' }}</span>
              <UIcon
                name="i-lucide-arrow-up-right"
                class="w-3 h-3 shrink-0"
              />
            </a>
          </div>
        </aside>
      </div>
    </div>

    <!-- Not Found -->
    <div
      v-else
      class="text-center py-20 space-y-6"
    >
      <div class="text-4xl font-display font-bold text-[#e05a47]">
        404
      </div>
      <h1 class="text-2xl font-semibold text-[#f0efe2]">
        {{ locale === 'ru' ? 'Статья не найдена' : 'Article not found' }}
      </h1>
      <NuxtLink
        :to="localePath('/notes')"
        class="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ebe9d3] text-[#070f0f] font-mono text-xs font-bold cut-corner-sm"
      >
        {{ locale === 'ru' ? 'Вернуться к заметкам' : 'Back to notes' }}
      </NuxtLink>
    </div>
  </div>
</template>
