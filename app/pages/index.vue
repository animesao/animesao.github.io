<script setup lang="ts">
import { ref, computed } from 'vue'
import { profileData } from '~/data/profile'
import { techStackData } from '~/data/techStack'
import { notesData } from '~/data/notes'
import { publicContacts, getPrimaryChannelLinks, getProjectRepoLinks } from '~/data/links'
import { useProjectVersions } from '~/composables/useProjectVersions'

const { locale, t } = useI18n()
const localePath = useLocalePath()
const { getVersion } = useProjectVersions()

const tiltX = ref(0)
const tiltY = ref(0)
const isTilting = ref(false)

function onCardPointerMove(event: MouseEvent) {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!window.matchMedia('(pointer: fine)').matches) return
  const target = event.currentTarget as HTMLElement | null
  if (!target) return
  const rect = target.getBoundingClientRect()
  const px = (event.clientX - rect.left) / rect.width - 0.5
  const py = (event.clientY - rect.top) / rect.height - 0.5
  tiltX.value = Number((-py * 5).toFixed(2))
  tiltY.value = Number((px * 6).toFixed(2))
  isTilting.value = true
}

function onCardPointerLeave() {
  tiltX.value = 0
  tiltY.value = 0
  isTilting.value = false
}

const operatorCardStyle = computed(() => ({
  transform: `perspective(1000px) rotateX(${tiltX.value}deg) rotateY(${tiltY.value}deg)`,
  transition: isTilting.value
    ? 'transform 0.08s ease-out'
    : 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)'
}))

const coreFocusAreas = computed(() => profileData.focusAreas.filter(a => a.isCore))
const primaryChannels = computed(() => getPrimaryChannelLinks())
const repoLinks = computed(() => getProjectRepoLinks())

const liveReleases = computed(() => [
  { slug: 'cardinal', label: 'Cardinal', version: getVersion('cardinal') || 'v2.5.0', tone: 'signal' as const },
  { slug: 'cardinal-wings', label: 'Wings', version: getVersion('cardinal-wings') || 'v0.5.20', tone: 'mint' as const },
  { slug: 'cardinal-panel', label: 'Panel', version: getVersion('cardinal-panel') || 'v0.6.7', tone: 'cream' as const },
  { slug: 'cardinal-blueprints', label: 'Blueprints', version: getVersion('cardinal-blueprints') || '27', tone: 'mint' as const }
])

useSeoMeta({
  title: () => locale.value === 'ru'
    ? 'animesao · Open-Source разработчик · Автор Cardinal'
    : 'animesao · Open-Source Developer · Creator of Cardinal',
  description: () => locale.value === 'ru'
    ? 'Персональный сайт open-source разработчика animesao. Экосистема Cardinal на Go и Nuxt 4, AI-разработка с Arena.ai и OpenCode.'
    : 'Personal portfolio of open-source developer animesao. The Cardinal ecosystem in Go & Nuxt 4, AI-assisted workflows with Arena.ai and OpenCode.',
  ogTitle: () => 'animesao · Open-Source Developer',
  ogDescription: () => profileData.headline[locale.value as 'ru' | 'en'],
  ogType: 'website'
})
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20 space-y-24 sm:space-y-32">
    <!-- 1. SPLIT ANIME OPERATOR HERO -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <!-- Left: Identity & Positioning (staggered entrance) -->
      <div class="lg:col-span-6 xl:col-span-6 space-y-7">
        <!-- Single calm status badge -->
        <div class="inline-flex items-center gap-2.5 px-3 py-1.5 border border-[#34d3aa]/30 bg-[#0c1717] font-mono text-[11px] tracking-[0.14em] uppercase text-[#c1d3cb] animate-reveal">
          <span class="w-1.5 h-1.5 bg-[#34d3aa] animate-status" />
          <span>{{ t('hero.badge') }}</span>
        </div>

        <div class="space-y-4">
          <div class="flex items-center gap-3 font-mono text-xs text-[#83a39a] tracking-[0.2em] animate-reveal stagger-1">
            <span>{{ profileData.katakana }}</span>
            <span class="h-px w-10 bg-[#34d3aa]/45 animate-line-expand stagger-2" />
            <span>OPEN SOURCE</span>
          </div>

          <h1 class="text-4xl sm:text-5xl xl:text-6xl font-display font-bold tracking-[0.04em] uppercase text-[#f0efe2] leading-[1.05] animate-hero-pop stagger-2 hover-glitch cursor-default select-none">
            {{ profileData.handle }}
          </h1>

          <p class="text-base sm:text-lg font-mono text-[#34d3aa] leading-snug animate-reveal stagger-3">
            {{ profileData.tagline[locale as 'ru' | 'en'] }}
          </p>

          <p class="text-base text-[#c1d3cb] leading-relaxed max-w-xl animate-reveal stagger-4">
            {{ profileData.summary[locale as 'ru' | 'en'] }}
          </p>
        </div>

        <!-- Primary & Secondary Actions -->
        <div class="flex flex-wrap items-center gap-3 pt-1 animate-reveal stagger-5">
          <NuxtLink
            :to="localePath('/projects')"
            class="group inline-flex items-center gap-2.5 px-6 py-3 bg-[#ebe9d3] text-[#070f0f] font-mono text-xs sm:text-sm font-bold hover:bg-[#f6f5e6] transition-all duration-200 hover:-translate-y-0.5 cut-corner-sm btn-sheen interactive-tap active:scale-[0.98]"
          >
            <span>{{ t('common.viewProjects') }}</span>
            <UIcon
              name="i-lucide-arrow-right"
              class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </NuxtLink>

          <NuxtLink
            :to="localePath('/about')"
            class="inline-flex items-center gap-2 px-5 py-3 border border-[#bee4d8]/20 bg-[#0c1717] text-[#f0efe2] font-mono text-xs sm:text-sm hover:border-[#34d3aa]/60 hover:text-[#34d3aa] hover:-translate-y-0.5 transition-all duration-200 interactive-tap active:scale-[0.98]"
          >
            <span>{{ t('nav.about') }}</span>
          </NuxtLink>

          <div class="flex items-center gap-2 ml-0 sm:ml-1">
            <a
              v-if="publicContacts.github"
              :href="publicContacts.github"
              target="_blank"
              rel="noopener noreferrer"
              class="w-11 h-11 border border-[#bee4d8]/18 bg-[#0c1717] text-[#c1d3cb] hover:text-[#f0efe2] hover:border-[#34d3aa]/55 hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center justify-center"
              aria-label="GitHub @animesao"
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
              class="w-11 h-11 border border-[#bee4d8]/18 bg-[#0c1717] text-[#c1d3cb] hover:text-[#34d3aa] hover:border-[#34d3aa]/55 hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center justify-center"
              aria-label="Discord Community"
            >
              <UIcon
                name="i-simple-icons-discord"
                class="w-4 h-4"
              />
            </a>
          </div>
        </div>

        <!-- Localized Telemetry Strip -->
        <dl class="pt-6 border-t border-[#bee4d8]/12 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs animate-reveal stagger-6">
          <div class="space-y-1">
            <dt class="text-[10px] uppercase tracking-[0.14em] text-[#83a39a]">
              {{ t('hero.metaSystems') }}
            </dt>
            <dd class="text-[#f0efe2] font-medium">
              Go · Linux
            </dd>
          </div>
          <div class="space-y-1">
            <dt class="text-[10px] uppercase tracking-[0.14em] text-[#83a39a]">
              {{ t('hero.metaWeb') }}
            </dt>
            <dd class="text-[#f0efe2] font-medium">
              Nuxt 4 · TS
            </dd>
          </div>
          <div class="space-y-1">
            <dt class="text-[10px] uppercase tracking-[0.14em] text-[#83a39a]">
              {{ t('hero.metaAi') }}
            </dt>
            <dd class="text-[#34d3aa] font-medium">
              Arena.ai · OpenCode
            </dd>
          </div>
          <div class="space-y-1">
            <dt class="text-[10px] uppercase tracking-[0.14em] text-[#83a39a]">
              {{ t('hero.metaOss') }}
            </dt>
            <dd class="text-[#ebe9d3] font-medium">
              @animesao
            </dd>
          </div>
        </dl>
      </div>

      <!-- Right: Full-Frame Anime Operator Visual Card with gentle float & 3D tilt -->
      <div class="lg:col-span-6 xl:col-span-6 relative animate-hero-pop stagger-2">
        <!-- Breathing mint/cream glow aura behind artwork -->
        <div
          class="absolute -inset-3 bg-gradient-to-tr from-[#34d3aa]/18 via-transparent to-[#ebe9d3]/12 blur-2xl pointer-events-none animate-aura"
          aria-hidden="true"
        />

        <div class="relative animate-hud-float">
          <div
            class="group relative border border-[#bee4d8]/20 bg-[#0c1717] hud-corners hud-corners-hover p-2.5 sm:p-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]"
            :style="operatorCardStyle"
            @mousemove="onCardPointerMove"
            @mouseleave="onCardPointerLeave"
          >
            <!-- Operator Frame Header -->
            <div class="flex items-center justify-between px-2 pb-2.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[#83a39a]">
              <div class="flex items-center gap-2">
                <TacticalCross
                  tone="mint"
                  :size="11"
                  spin
                />
                <span class="text-[#c1d3cb]">{{ t('hero.operatorLabel') }}</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="hidden sm:inline text-[#83a39a]">CARDINAL // DEV</span>
                <TacticalCross
                  tone="signal"
                  :size="10"
                />
              </div>
            </div>

            <!-- Wide Avatar Artwork -->
            <div class="relative overflow-hidden">
              <AppAvatar
                variant="wide"
                :show-brackets="false"
                show-scanlines
                alt="animesao anime operator portrait"
              />

              <!-- Bottom overlay caption inside artwork -->
              <div class="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 pointer-events-none">
                <div class="px-2.5 py-1 bg-[#070f0f]/80 backdrop-blur-sm border border-[#bee4d8]/20 font-mono text-[10px] tracking-[0.14em] text-[#ebe9d3] uppercase">
                  ANIME · SYSTEMS · OPEN SOURCE
                </div>
                <span class="px-2 py-1 bg-[#070f0f]/80 backdrop-blur-sm border border-[#34d3aa]/35 font-mono text-[10px] text-[#34d3aa]">
                  アニメサオ
                </span>
              </div>
            </div>

            <!-- Integrated Live Cardinal Versions Strip -->
            <div class="pt-2.5">
              <div class="flex items-center justify-between px-1 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#83a39a]">
                <span>{{ t('hero.ecosystemLive') }}</span>
                <NuxtLink
                  :to="localePath('/projects')"
                  class="text-[#34d3aa] hover:text-[#ebe9d3] transition-colors"
                >
                  {{ locale === 'ru' ? 'все →' : 'all →' }}
                </NuxtLink>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#bee4d8]/12 border border-[#bee4d8]/12">
                <NuxtLink
                  v-for="rel in liveReleases"
                  :key="rel.slug"
                  :to="localePath(`/projects/${rel.slug}`)"
                  class="px-2.5 py-2 bg-[#070f0f] hover:bg-[#112121] transition-colors font-mono group/rel"
                >
                  <div class="flex items-center gap-1.5 text-[10px] text-[#83a39a] group-hover/rel:text-[#f0efe2] transition-colors">
                    <TacticalCross
                      :tone="rel.tone"
                      :size="8"
                    />
                    <span class="truncate">{{ rel.label }}</span>
                  </div>
                  <div class="text-xs font-semibold text-[#ebe9d3] group-hover/rel:text-[#34d3aa] transition-colors mt-0.5 truncate">
                    {{ rel.version }}
                  </div>
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>

        <!-- Subtle vertical katakana accent on wide viewports -->
        <span
          class="hidden xl:block absolute -right-7 top-6 writing-vertical font-mono text-[10px] tracking-[0.3em] text-[#83a39a]/45 select-none"
          aria-hidden="true"
        >
          カーディナル・システム // 01
        </span>
      </div>
    </section>

    <!-- 2. UNIFIED INTERACTIVE CARDINAL ECOSYSTEM + TERMINAL -->
    <section
      id="cardinal"
      v-reveal
    >
      <CardinalArchitecture />
    </section>

    <!-- 3. FOCUS AREAS (Clean 2x2 Hairline Grid — zero orphan cards) -->
    <section
      v-reveal
      class="space-y-8"
    >
      <div class="space-y-2.5 max-w-2xl">
        <div class="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#34d3aa]">
          <TacticalCross
            tone="mint"
            :size="12"
          />
          <span>02 // {{ t('focusSection.eyebrow') }}</span>
          <span class="text-[#83a39a] hidden sm:inline">· フォーカス</span>
        </div>
        <h2 class="text-2xl sm:text-3xl font-display font-bold text-[#f0efe2]">
          {{ t('focusSection.title') }}
        </h2>
        <p class="text-sm sm:text-base text-[#c1d3cb]">
          {{ t('focusSection.subtitle') }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#bee4d8]/12 border border-[#bee4d8]/12">
        <article
          v-for="(area, idx) in coreFocusAreas"
          :key="area.id"
          v-reveal="idx * 75"
          class="relative flex flex-col p-6 sm:p-8 bg-[#0c1717] hover:bg-[#102020] transition-colors duration-200 group"
        >
          <div
            class="absolute top-0 inset-x-0 h-[2px] bg-[#34d3aa] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
            aria-hidden="true"
          />
          <div class="flex items-start justify-between gap-4 mb-4">
            <div class="flex items-center gap-3.5">
              <div class="w-10 h-10 border border-[#bee4d8]/16 bg-[#070f0f] text-[#34d3aa] group-hover:border-[#34d3aa]/55 group-hover:scale-105 transition-all duration-200 inline-flex items-center justify-center shrink-0">
                <UIcon
                  :name="area.icon"
                  class="w-5 h-5"
                />
              </div>
              <h3 class="text-lg font-semibold text-[#f0efe2] group-hover:text-[#34d3aa] transition-colors">
                {{ area.title[locale as 'ru' | 'en'] }}
              </h3>
            </div>
            <span class="font-display text-xs text-[#83a39a]/50 select-none">
              0{{ idx + 1 }}
            </span>
          </div>

          <p class="text-sm text-[#c1d3cb]/90 leading-relaxed mb-6 flex-1">
            {{ area.description[locale as 'ru' | 'en'] }}
          </p>

          <div class="flex flex-wrap gap-1.5 pt-4 border-t border-[#bee4d8]/10">
            <span
              v-for="tag in area.tags"
              :key="tag"
              class="text-[11px] font-mono px-2 py-0.5 bg-[#070f0f] text-[#c1d3cb] border border-[#bee4d8]/10"
            >
              {{ tag }}
            </span>
          </div>
        </article>
      </div>
    </section>

    <!-- 4. TECH STACK 4-LAYER MATRIX (4 equal columns — fixes old 10-card orphan!) -->
    <section
      v-reveal
      class="space-y-8"
    >
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div class="space-y-2.5 max-w-2xl">
          <div class="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#34d3aa]">
            <TacticalCross
              tone="cream"
              :size="12"
            />
            <span>03 // {{ t('stackSection.eyebrow') }}</span>
            <span class="text-[#83a39a] hidden sm:inline">· スタック</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-display font-bold text-[#f0efe2]">
            {{ t('stackSection.title') }}
          </h2>
          <p class="text-sm sm:text-base text-[#c1d3cb]">
            {{ t('stackSection.subtitle') }}
          </p>
        </div>

        <NuxtLink
          :to="localePath('/stack')"
          class="inline-flex items-center gap-1.5 text-xs font-mono text-[#34d3aa] hover:text-[#ebe9d3] font-semibold group shrink-0 transition-colors"
        >
          <span>{{ t('stackSection.viewFullStack') }}</span>
          <UIcon
            name="i-lucide-arrow-right"
            class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
          />
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#bee4d8]/12 border border-[#bee4d8]/12">
        <div
          v-for="(category, cIdx) in techStackData"
          :key="category.id"
          v-reveal="cIdx * 70"
          class="bg-[#0c1717] hover:bg-[#0f1d1d] transition-colors duration-200 p-6 flex flex-col gap-5"
        >
          <div class="pb-3 border-b border-[#bee4d8]/10 space-y-1">
            <div class="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#83a39a]">
              <span class="text-[#34d3aa]">L-{{ category.code }}</span>
              <span>{{ category.katakana }}</span>
            </div>
            <h3 class="text-base font-semibold text-[#f0efe2]">
              {{ category.title[locale as 'ru' | 'en'] }}
            </h3>
          </div>

          <ul class="space-y-3 flex-1">
            <li
              v-for="item in category.items"
              :key="item.id"
              class="flex items-center justify-between gap-2.5 text-sm"
            >
              <span class="inline-flex items-center gap-2.5 text-[#c1d3cb] min-w-0">
                <UIcon
                  :name="item.icon"
                  class="w-4 h-4 shrink-0"
                  :class="item.id === 'arena-ai' || item.status === 'in-projects' ? 'text-[#34d3aa]' : 'text-[#ebe9d3]/80'"
                />
                <span class="truncate">{{ item.name }}</span>
              </span>
              <span
                class="w-1.5 h-1.5 shrink-0"
                :class="item.status === 'in-projects'
                  ? 'bg-[#34d3aa]'
                  : item.status === 'learning'
                    ? 'bg-[#7dd3fc]'
                    : 'bg-[#ebe9d3]'"
                :title="item.statusLabel[locale as 'ru' | 'en']"
              />
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 5. ENGINEERING NOTES PREVIEW (2 real articles surfaced on Home!) -->
    <section
      v-reveal
      class="space-y-8"
    >
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div class="space-y-2.5 max-w-2xl">
          <div class="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#34d3aa]">
            <TacticalCross
              tone="mint"
              :size="12"
            />
            <span>04 // {{ t('notesSection.eyebrow') }}</span>
            <span class="text-[#83a39a] hidden sm:inline">· ノート</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-display font-bold text-[#f0efe2]">
            {{ t('notesSection.title') }}
          </h2>
          <p class="text-sm sm:text-base text-[#c1d3cb]">
            {{ t('notesSection.subtitle') }}
          </p>
        </div>

        <NuxtLink
          :to="localePath('/notes')"
          class="inline-flex items-center gap-1.5 text-xs font-mono text-[#34d3aa] hover:text-[#ebe9d3] font-semibold group shrink-0 transition-colors"
        >
          <span>{{ t('notesSection.viewAll') }}</span>
          <UIcon
            name="i-lucide-arrow-right"
            class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
          />
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <NuxtLink
          v-for="(note, idx) in notesData"
          :key="note.id"
          v-reveal="idx * 90"
          :to="localePath(`/notes/${note.slug}`)"
          class="group flex flex-col border bg-[#0c1717] hover:bg-[#102020] hover:border-[#34d3aa]/50 p-6 sm:p-8 hud-corners hud-corners-hover card-hover-lift"
          :class="[
            notesData.length % 2 === 1 && idx === 0
              ? 'lg:col-span-2 border-[#34d3aa]/30'
              : 'border-[#bee4d8]/14'
          ]"
        >
          <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#83a39a] mb-4">
            <span class="inline-flex flex-wrap items-center gap-2 text-[#34d3aa]">
              <span>LOG // 0{{ idx + 1 }}</span>
              <span
                v-if="note.badge"
                class="px-2 py-0.5 text-[10px] font-semibold bg-[#e05a47]/15 text-[#e05a47] border border-[#e05a47]/40"
              >
                {{ note.badge[locale as 'ru' | 'en'] }}
              </span>
              <span class="text-[#bee4d8]/25">·</span>
              <span>{{ note.category[locale as 'ru' | 'en'] }}</span>
            </span>
            <span>{{ note.date }} · {{ note.readTime[locale as 'ru' | 'en'] }}</span>
          </div>

          <h3 class="text-lg sm:text-xl font-semibold text-[#f0efe2] group-hover:text-[#34d3aa] transition-colors leading-snug mb-3">
            {{ note.title[locale as 'ru' | 'en'] }}
          </h3>

          <p class="text-sm text-[#c1d3cb]/88 leading-relaxed flex-1 mb-6">
            {{ note.summary[locale as 'ru' | 'en'] }}
          </p>

          <div class="pt-4 border-t border-[#bee4d8]/10 flex items-center justify-between gap-3 font-mono text-xs">
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="tag in note.tags.slice(0, 3)"
                :key="tag"
                class="text-[10px] px-1.5 py-0.5 bg-[#070f0f] text-[#83a39a] border border-[#bee4d8]/10"
              >
                #{{ tag }}
              </span>
            </div>
            <span class="inline-flex items-center gap-1.5 text-[#ebe9d3] group-hover:text-[#34d3aa] font-semibold shrink-0 transition-colors">
              <span>{{ locale === 'ru' ? 'Читать' : 'Read' }}</span>
              <UIcon
                name="i-lucide-arrow-right"
                class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
              />
            </span>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- 6. ENGINEERING PRINCIPLES & AI WORKFLOW (with Arena.ai!) -->
    <section
      v-reveal
      class="border border-[#bee4d8]/15 hud-surface hud-corners hud-corners-hover overflow-hidden"
    >
      <div class="p-6 sm:p-8 border-b border-[#bee4d8]/10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div class="space-y-2.5 max-w-2xl">
          <div class="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#34d3aa]">
            <TacticalCross
              tone="signal"
              :size="12"
            />
            <span>05 // {{ t('workflowSection.eyebrow') }}</span>
            <span class="text-[#83a39a] hidden sm:inline">· ワークフロー</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-display font-bold text-[#f0efe2]">
            {{ t('workflowSection.title') }}
          </h2>
          <p class="text-sm sm:text-base text-[#c1d3cb]">
            {{ t('workflowSection.subtitle') }}
          </p>
        </div>

        <NuxtLink
          :to="localePath('/about')"
          class="inline-flex items-center gap-1.5 text-xs font-mono text-[#ebe9d3] hover:text-[#34d3aa] font-semibold group shrink-0 transition-colors"
        >
          <span>{{ locale === 'ru' ? 'Подробнее о подходе' : 'About my workflow' }}</span>
          <UIcon
            name="i-lucide-arrow-right"
            class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
          />
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#bee4d8]/10">
        <div
          v-for="principle in profileData.workflow.principles"
          :key="principle.code"
          class="p-6 sm:p-7 bg-[#091313] space-y-2.5"
        >
          <div class="flex items-center gap-3">
            <span class="font-mono text-xs text-[#34d3aa] font-semibold px-2 py-0.5 bg-[#34d3aa]/10 border border-[#34d3aa]/25">
              {{ principle.code }}
            </span>
            <h3 class="text-base font-semibold text-[#f0efe2]">
              {{ principle.title[locale as 'ru' | 'en'] }}
            </h3>
          </div>
          <p class="text-sm text-[#c1d3cb]/88 leading-relaxed">
            {{ principle.description[locale as 'ru' | 'en'] }}
          </p>
        </div>
      </div>

      <!-- Daily AI & Tooling Ribbon -->
      <div class="px-6 sm:px-8 py-4 bg-[#060d0d] border-t border-[#bee4d8]/10 grid grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
        <div>
          <span class="text-[10px] uppercase tracking-wider text-[#83a39a] block">AI Platform</span>
          <span class="text-[#34d3aa] font-semibold">{{ profileData.workflow.platform }}</span>
        </div>
        <div>
          <span class="text-[10px] uppercase tracking-wider text-[#83a39a] block">Editor</span>
          <span class="text-[#f0efe2]">{{ profileData.workflow.editor }}</span>
        </div>
        <div>
          <span class="text-[10px] uppercase tracking-wider text-[#83a39a] block">Model</span>
          <span class="text-[#f0efe2]">{{ profileData.workflow.aiModel }}</span>
        </div>
        <div>
          <span class="text-[10px] uppercase tracking-wider text-[#83a39a] block">Open Source VCS</span>
          <span class="text-[#ebe9d3]">{{ profileData.workflow.vcs }}</span>
        </div>
      </div>
    </section>

    <!-- 7. PUBLIC CHANNELS & REPOS (Balanced 3-card row + 4-repo index) -->
    <section
      v-reveal
      class="space-y-8"
    >
      <div class="space-y-2.5 max-w-2xl">
        <div class="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#34d3aa]">
          <TacticalCross
            tone="cream"
            :size="12"
          />
          <span>06 // {{ t('contactSection.eyebrow') }}</span>
          <span class="text-[#83a39a] hidden sm:inline">· コンタクト</span>
        </div>
        <h2 class="text-2xl sm:text-3xl font-display font-bold text-[#f0efe2]">
          {{ t('contactSection.title') }}
        </h2>
        <p class="text-sm sm:text-base text-[#c1d3cb]">
          {{ t('contactSection.subtitle') }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#bee4d8]/14 border border-[#bee4d8]/14">
        <a
          v-for="(link, lIdx) in primaryChannels"
          :key="link.id"
          v-reveal="lIdx * 80"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="flex flex-col justify-between gap-4 p-6 bg-[#0c1717] hover:bg-[#112121] transition-colors duration-200 group"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="w-10 h-10 border border-[#bee4d8]/16 bg-[#070f0f] text-[#ebe9d3] group-hover:text-[#34d3aa] group-hover:border-[#34d3aa]/50 transition-colors inline-flex items-center justify-center">
              <UIcon
                :name="link.icon"
                class="w-5 h-5"
              />
            </div>
            <UIcon
              name="i-lucide-arrow-up-right"
              class="w-4 h-4 text-[#83a39a] group-hover:text-[#34d3aa] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
            />
          </div>
          <div class="space-y-1">
            <div class="text-base font-semibold text-[#f0efe2] group-hover:text-[#34d3aa] transition-colors">
              {{ link.label[locale as 'ru' | 'en'] }}
            </div>
            <p
              v-if="link.description"
              class="text-sm text-[#c1d3cb]/80 leading-relaxed"
            >
              {{ link.description[locale as 'ru' | 'en'] }}
            </p>
            <span
              v-if="link.badge"
              class="inline-block pt-1 font-mono text-[11px] text-[#83a39a]"
            >
              {{ link.badge }}
            </span>
          </div>
        </a>
      </div>

      <!-- Compact direct repos bar -->
      <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
        <span class="text-[#83a39a] mr-1 uppercase tracking-wider text-[11px]">
          {{ locale === 'ru' ? 'Репозитории:' : 'Repos:' }}
        </span>
        <a
          v-for="repo in repoLinks"
          :key="repo.id"
          :href="repo.url"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#bee4d8]/12 bg-[#0c1717] hover:border-[#34d3aa]/45 text-[#c1d3cb] hover:text-[#34d3aa] transition-colors"
        >
          <UIcon
            :name="repo.icon"
            class="w-3.5 h-3.5 text-[#83a39a]"
          />
          <span>{{ repo.badge }}</span>
        </a>
      </div>
    </section>
  </div>
</template>
