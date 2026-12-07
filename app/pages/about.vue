<script setup lang="ts">
import { profileData } from '~/data/profile'
import { getPrimaryChannelLinks } from '~/data/links'
import { useLicenseModal } from '~/composables/useLicenseModal'

const { locale, t } = useI18n()
const localePath = useLocalePath()
const { openLicenseModal } = useLicenseModal()

const primaryChannels = computed(() => getPrimaryChannelLinks())
const secondaryAreas = computed(() => profileData.focusAreas.filter(a => !a.isCore))

function toolAccentClass(accent: 'mint' | 'cream' | 'signal' | 'sky') {
  switch (accent) {
    case 'mint':
      return 'text-[#34d3aa] border-[#34d3aa]/30'
    case 'cream':
      return 'text-[#ebe9d3] border-[#ebe9d3]/30'
    case 'signal':
      return 'text-[#e05a47] border-[#e05a47]/30'
    case 'sky':
      return 'text-[#7dd3fc] border-[#7dd3fc]/30'
  }
}

useSeoMeta({
  title: () => locale.value === 'ru' ? 'О себе' : 'About',
  description: () => locale.value === 'ru'
    ? 'О разработчике animesao: экосистема Cardinal, open source, работа с Arena.ai и OpenCode, любовь к аниме.'
    : 'About independent developer animesao: the Cardinal ecosystem, open source, Arena.ai & OpenCode workflow, and anime aesthetics.',
  ogTitle: () => locale.value === 'ru' ? 'О себе · animesao' : 'About · animesao',
  ogDescription: () => profileData.summary[locale.value as 'ru' | 'en']
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 animate-reveal">
    <!-- Operator Dossier Header -->
    <section class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-[#bee4d8]/12 pb-10">
      <div class="md:col-span-7 space-y-4">
        <div class="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#34d3aa]">
          <TacticalCross
            tone="mint"
            :size="11"
          />
          <span>{{ t('aboutPage.eyebrow') }} · プロファイル</span>
        </div>
        <h1 class="text-3xl sm:text-5xl font-display font-bold uppercase tracking-[0.04em] text-[#f0efe2] hover-glitch cursor-default select-none animate-hero-pop stagger-1">
          {{ profileData.handle }}
        </h1>
        <p class="text-base sm:text-lg font-mono text-[#34d3aa] animate-reveal stagger-2">
          {{ profileData.tagline[locale as 'ru' | 'en'] }}
        </p>
        <p class="text-sm sm:text-base text-[#c1d3cb] leading-relaxed animate-reveal stagger-3">
          {{ profileData.personalNote[locale as 'ru' | 'en'] }}
        </p>
      </div>

      <div class="md:col-span-5 relative animate-hero-pop stagger-2">
        <div
          class="absolute -inset-3 bg-gradient-to-tr from-[#34d3aa]/15 via-transparent to-[#ebe9d3]/10 blur-2xl pointer-events-none animate-aura"
          aria-hidden="true"
        />
        <div class="relative animate-hud-float">
          <AppAvatar
            variant="portrait"
            show-scanlines
            alt="animesao operator dossier portrait"
          />
        </div>
      </div>
    </section>

    <!-- Positioning & Open Source -->
    <section
      v-reveal
      class="space-y-5"
    >
      <div class="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#34d3aa]">
        <TacticalCross
          tone="cream"
          :size="11"
        />
        <span>01 // {{ locale === 'ru' ? 'Позиционирование' : 'Positioning' }}</span>
      </div>
      <h2 class="text-2xl font-display font-bold text-[#f0efe2]">
        {{ locale === 'ru' ? 'Кто я и что делаю' : 'Who I Am & What I Build' }}
      </h2>
      <div class="space-y-4 text-base text-[#c1d3cb] leading-relaxed max-w-3xl">
        <p>
          {{ profileData.summary[locale as 'ru' | 'en'] }}
        </p>
        <p>
          {{ locale === 'ru'
            ? 'Моя специализация — стык системного программирования (Go, Linux namespaces, cgroups v2), веб-архитектуры (TypeScript, Nuxt 4) и практической AI-разработки. Все ключевые наработки открыты на GitHub: без фиктивных званий и придуманных историй — всё проверяется реальным кодом.'
            : 'My work sits at the intersection of systems programming (Go, Linux namespaces, cgroups v2), modern web architecture (TypeScript, Nuxt 4), and practical AI-assisted engineering. Everything core lives openly on GitHub: no inflated titles or fabricated stories — just verifiable code.'
          }}
        </p>
      </div>
    </section>

    <!-- The Cardinal Ecosystem Story -->
    <section
      v-reveal
      class="border border-[#bee4d8]/15 hud-surface hud-corners hud-corners-hover p-6 sm:p-8 space-y-5"
    >
      <div class="flex flex-wrap items-center justify-between gap-4">
        <span class="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#e05a47]">
          <TacticalCross
            tone="signal"
            :size="11"
          />
          <span>{{ locale === 'ru' ? 'Ключевой open-source проект' : 'Flagship Open-Source Ecosystem' }}</span>
        </span>
        <NuxtLink
          :to="localePath('/projects/cardinal')"
          class="inline-flex items-center gap-1.5 text-xs font-mono text-[#ebe9d3] hover:text-[#34d3aa] font-semibold group transition-colors"
        >
          <span>{{ locale === 'ru' ? 'Страница Cardinal' : 'Cardinal Overview' }}</span>
          <UIcon
            name="i-lucide-arrow-right"
            class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
          />
        </NuxtLink>
      </div>

      <h2 class="text-2xl font-display font-bold text-[#f0efe2]">
        Cardinal, Wings, Panel & Blueprints
      </h2>

      <div class="space-y-4 text-sm sm:text-base text-[#c1d3cb] leading-relaxed">
        <p>
          {{ locale === 'ru'
            ? 'Работа над Cardinal началась с идеи сделать лёгкий, быстрый и автономный рантайм для изолированных сервисов без тяжеловесного фонового демона. Архитектура опирается на прямые системные примитивы Linux: пространства имён (PID, Mount, Net, UTS, IPC), контроллеры CPU/памяти cgroups v2, OverlayFS и сетевые мосты.'
            : 'Cardinal started from the goal of building a lightweight, fast, self-contained runtime for isolated workloads without a heavy background daemon. Its architecture relies directly on Linux kernel primitives: namespaces (PID, Mount, Net, UTS, IPC), cgroups v2 CPU/memory controllers, OverlayFS, and bridge networking.'
          }}
        </p>
        <p>
          {{ locale === 'ru'
            ? 'Вокруг ядра выросла целая экосистема: HTTP REST API демон Cardinal Wings на Go (SSE-стриминг и встроенный SFTP), веб-панель Cardinal Panel на Nuxt 4 + Vue 3 + Drizzle ORM + WebSocket-терминал + Monaco Editor и официальный реестр из 27 шаблонов Cardinal Blueprints.'
            : 'A complete ecosystem grew around the runtime: the Go REST API daemon Cardinal Wings (SSE streaming & embedded SFTP), the Cardinal Panel control plane (Nuxt 4, Vue 3, Drizzle ORM, WebSocket terminal, Monaco Editor), and the official 27-template Cardinal Blueprints registry.'
          }}
        </p>
      </div>
    </section>

    <!-- AI-Assisted Workflow (4 balanced cards featuring Arena.ai!) -->
    <section
      v-reveal
      class="space-y-6"
    >
      <div class="space-y-2.5">
        <div class="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#34d3aa]">
          <TacticalCross
            tone="mint"
            :size="11"
          />
          <span>02 // {{ locale === 'ru' ? 'Рабочая среда' : 'Workflow' }} · エーアイ</span>
        </div>
        <h2 class="text-2xl font-display font-bold text-[#f0efe2]">
          {{ t('aboutPage.environmentTitle') }}
        </h2>
        <p class="text-sm sm:text-base text-[#c1d3cb] leading-relaxed max-w-3xl">
          {{ t('aboutPage.workflowDesc') }}
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#bee4d8]/12 border border-[#bee4d8]/12">
        <article
          v-for="(tool, tIdx) in profileData.workflow.tools"
          :key="tool.id"
          v-reveal="tIdx * 70"
          class="group p-6 bg-[#0c1717] hover:bg-[#102020] transition-colors duration-200 space-y-3"
        >
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <div
                class="w-9 h-9 bg-[#070f0f] border inline-flex items-center justify-center"
                :class="toolAccentClass(tool.accent)"
              >
                <UIcon
                  :name="tool.icon"
                  class="w-4 h-4"
                />
              </div>
              <div>
                <h3 class="text-base font-semibold text-[#f0efe2]">
                  {{ tool.name }}
                </h3>
                <span class="font-mono text-[11px] text-[#83a39a]">
                  {{ tool.role[locale as 'ru' | 'en'] }}
                </span>
              </div>
            </div>

            <a
              v-if="tool.url"
              :href="tool.url"
              target="_blank"
              rel="noopener noreferrer"
              class="text-[#83a39a] hover:text-[#34d3aa] transition-colors p-1"
              :aria-label="tool.name"
            >
              <UIcon
                name="i-lucide-arrow-up-right"
                class="w-4 h-4"
              />
            </a>
          </div>
          <p class="text-sm text-[#c1d3cb]/88 leading-relaxed">
            {{ tool.description[locale as 'ru' | 'en'] }}
          </p>
        </article>
      </div>
    </section>

    <!-- Beyond Core Focus & Interests (Minecraft, Discord Bots, Anime!) -->
    <section
      v-reveal
      class="space-y-6"
    >
      <div class="space-y-2">
        <div class="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#34d3aa]">
          <TacticalCross
            tone="cream"
            :size="11"
          />
          <span>03 // {{ locale === 'ru' ? 'Интересы и опыт' : 'Interests' }} · アニメ</span>
        </div>
        <h2 class="text-2xl font-display font-bold text-[#f0efe2]">
          {{ t('aboutPage.beyondTitle') }}
        </h2>
        <p class="text-sm sm:text-base text-[#c1d3cb]">
          {{ t('aboutPage.beyondSubtitle') }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#bee4d8]/12 border border-[#bee4d8]/12">
        <article
          v-for="(area, aIdx) in secondaryAreas"
          :key="area.id"
          v-reveal="aIdx * 80"
          class="flex flex-col p-6 bg-[#0c1717] hover:bg-[#102020] transition-colors duration-200 space-y-3"
        >
          <div class="flex items-center gap-2.5 text-[#ebe9d3]">
            <UIcon
              :name="area.icon"
              class="w-4 h-4 text-[#34d3aa]"
            />
            <h3 class="text-sm font-semibold text-[#f0efe2]">
              {{ area.title[locale as 'ru' | 'en'] }}
            </h3>
          </div>
          <p class="text-sm text-[#c1d3cb]/85 leading-relaxed flex-1">
            {{ area.description[locale as 'ru' | 'en'] }}
          </p>
          <div class="flex flex-wrap gap-1.5 pt-2">
            <span
              v-for="tag in area.tags"
              :key="tag"
              class="text-[10px] font-mono px-2 py-0.5 bg-[#070f0f] text-[#83a39a] border border-[#bee4d8]/10"
            >
              {{ tag }}
            </span>
          </div>
        </article>
      </div>
    </section>

    <!-- Engineering Manifesto -->
    <section
      v-reveal
      class="space-y-6"
    >
      <div class="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#34d3aa]">
        <TacticalCross
          tone="signal"
          :size="11"
        />
        <span>04 // {{ locale === 'ru' ? 'Манифест' : 'Manifesto' }}</span>
      </div>
      <h2 class="text-2xl font-display font-bold text-[#f0efe2]">
        {{ t('aboutPage.manifestoTitle') }}
      </h2>

      <div class="divide-y divide-[#bee4d8]/10 border border-[#bee4d8]/12 bg-[#0c1717]">
        <div
          v-for="(point, idx) in profileData.manifesto[locale as 'ru' | 'en']"
          :key="idx"
          class="flex items-start gap-5 p-5 sm:p-6"
        >
          <span class="font-display text-sm text-[#34d3aa] shrink-0 mt-0.5">
            0{{ idx + 1 }}
          </span>
          <p class="text-sm sm:text-base text-[#c1d3cb] leading-relaxed">
            {{ point }}
          </p>
        </div>
      </div>
    </section>

    <!-- Open Source License -->
    <section
      v-reveal
      class="p-6 sm:p-8 border border-[#bee4d8]/14 bg-[#0c1717] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
    >
      <div class="space-y-1.5 max-w-2xl">
        <div class="font-mono text-[11px] uppercase tracking-[0.16em] text-[#34d3aa] flex items-center gap-2">
          <UIcon
            name="i-lucide-scale"
            class="w-3.5 h-3.5"
          />
          <span>{{ locale === 'ru' ? 'Открытый исходный код' : 'Open Source License' }}</span>
        </div>
        <h3 class="text-lg font-semibold text-[#f0efe2]">
          {{ locale === 'ru' ? 'Лицензия сайта animesao.work.gd — MIT' : 'animesao.work.gd — MIT License' }}
        </h3>
        <p class="text-sm text-[#c1d3cb]/85 leading-relaxed">
          {{ locale === 'ru'
            ? 'Исходный код сайта, дизайн-система, UI-компоненты и технические заметки открыты под свободной лицензией MIT.'
            : 'Website source code, design system, UI components, and technical notes are open-source under the MIT License.'
          }}
        </p>
      </div>

      <button
        type="button"
        class="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ebe9d3] text-[#070f0f] font-mono text-xs font-bold hover:bg-[#f6f5e6] transition-all duration-200 hover:-translate-y-0.5 cut-corner-sm btn-sheen interactive-tap active:scale-[0.98] cursor-pointer shrink-0 self-start sm:self-auto"
        @click="openLicenseModal('website')"
      >
        <UIcon
          name="i-lucide-file-text"
          class="w-4 h-4"
        />
        <span>{{ locale === 'ru' ? 'Открыть MIT' : 'View MIT' }}</span>
      </button>
    </section>

    <!-- Primary Channels -->
    <section
      v-reveal
      class="space-y-6 pt-4 border-t border-[#bee4d8]/10"
    >
      <h2 class="text-xl font-display font-bold text-[#f0efe2]">
        {{ t('contactSection.title') }}
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#bee4d8]/12 border border-[#bee4d8]/12">
        <a
          v-for="link in primaryChannels"
          :key="link.id"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-between p-5 bg-[#0c1717] hover:bg-[#112121] transition-colors group"
        >
          <div class="flex items-center gap-3 min-w-0">
            <UIcon
              :name="link.icon"
              class="w-4 h-4 text-[#34d3aa] shrink-0"
            />
            <div class="min-w-0">
              <div class="text-sm font-semibold text-[#f0efe2] group-hover:text-[#34d3aa] transition-colors truncate">
                {{ link.label[locale as 'ru' | 'en'] }}
              </div>
              <div
                v-if="link.badge"
                class="text-[11px] font-mono text-[#83a39a] truncate"
              >
                {{ link.badge }}
              </div>
            </div>
          </div>
          <UIcon
            name="i-lucide-arrow-up-right"
            class="w-4 h-4 text-[#83a39a] group-hover:text-[#34d3aa] shrink-0"
          />
        </a>
      </div>
    </section>
  </div>
</template>
