<script setup lang="ts">
import { ref, computed } from 'vue'
import { projectsData } from '~/data/projects'
import { useProjectVersions } from '~/composables/useProjectVersions'
import { useLicenseModal } from '~/composables/useLicenseModal'

const route = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()
const { getVersion } = useProjectVersions()
const { openLicenseModal } = useLicenseModal()

const slug = computed(() => route.params.slug as string)
const projectIndex = computed(() => projectsData.findIndex(p => p.slug === slug.value))
const project = computed(() => (projectIndex.value >= 0 ? projectsData[projectIndex.value] : undefined))

const prevProject = computed(() => {
  if (projectIndex.value <= 0) return null
  return projectsData[projectIndex.value - 1] ?? null
})

const nextProject = computed(() => {
  if (projectIndex.value < 0 || projectIndex.value >= projectsData.length - 1) return null
  return projectsData[projectIndex.value + 1] ?? null
})

const liveVersion = computed(() => {
  if (!project.value) return ''
  return getVersion(project.value.slug) || project.value.versionBadge
})

const copiedCommand = ref(false)

async function copyCode(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    copiedCommand.value = true
    setTimeout(() => {
      copiedCommand.value = false
    }, 2000)
  } catch {
    copiedCommand.value = false
  }
}

const statusClasses = computed(() => {
  if (!project.value) return ''
  switch (project.value.status) {
    case 'released':
      return 'bg-[#ebe9d3]/10 text-[#ebe9d3] border-[#ebe9d3]/25'
    case 'active-dev':
      return 'bg-[#34d3aa]/10 text-[#34d3aa] border-[#34d3aa]/30'
    case 'planned':
      return 'bg-[#e05a47]/10 text-[#e05a47] border-[#e05a47]/30'
    default:
      return 'bg-[#bee4d8]/8 text-[#c1d3cb] border-[#bee4d8]/20'
  }
})

useSeoMeta({
  title: () => project.value
    ? project.value.name
    : (locale.value === 'ru' ? 'Проект не найден' : 'Project Not Found'),
  description: () => project.value
    ? project.value.summary[locale.value as 'ru' | 'en']
    : '',
  ogTitle: () => project.value ? `${project.value.name} · animesao` : 'animesao',
  ogDescription: () => project.value ? project.value.summary[locale.value as 'ru' | 'en'] : ''
})
</script>

<template>
  <div>
    <div
      v-if="project"
      class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12 animate-reveal"
    >
      <!-- Back link -->
      <div>
        <NuxtLink
          :to="localePath('/projects')"
          class="inline-flex items-center gap-2 text-xs font-mono text-[#83a39a] hover:text-[#34d3aa] transition-colors group"
        >
          <UIcon
            name="i-lucide-arrow-left"
            class="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1"
          />
          <span>{{ t('common.backToProjects') }}</span>
        </NuxtLink>
      </div>

      <!-- Header -->
      <header class="space-y-6 border-b border-[#bee4d8]/12 pb-8">
        <div class="flex flex-wrap items-center gap-2.5 font-mono text-xs">
          <span
            class="px-2.5 py-1 border"
            :class="statusClasses"
          >
            {{ project.statusLabel[locale as 'ru' | 'en'] }}
          </span>
          <span
            v-if="liveVersion"
            class="px-2.5 py-1 border border-[#bee4d8]/16 bg-[#0c1717] text-[#f0efe2]"
          >
            {{ liveVersion }}
          </span>
          <button
            type="button"
            class="px-2.5 py-1 border border-[#ebe9d3]/25 bg-[#ebe9d3]/8 text-[#ebe9d3] hover:border-[#34d3aa]/55 hover:text-[#34d3aa] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            @click="openLicenseModal(project.slug)"
          >
            <UIcon
              name="i-lucide-scale"
              class="w-3.5 h-3.5"
            />
            <span>{{ project.license }}</span>
          </button>
        </div>

        <div class="space-y-2">
          <h1 class="text-3xl sm:text-5xl font-display font-bold text-[#f0efe2]">
            {{ project.name }}
          </h1>
          <p class="text-base sm:text-lg font-mono text-[#34d3aa]">
            {{ project.role[locale as 'ru' | 'en'] }}
          </p>
        </div>

        <p class="text-base text-[#c1d3cb] leading-relaxed max-w-3xl">
          {{ project.summary[locale as 'ru' | 'en'] }}
        </p>

        <!-- Actions -->
        <div class="flex flex-wrap items-center gap-3 pt-1">
          <a
            v-if="project.links.github"
            :href="project.links.github"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ebe9d3] text-[#070f0f] font-mono text-xs font-bold hover:bg-[#f6f5e6] transition-all duration-200 hover:-translate-y-0.5 cut-corner-sm btn-sheen interactive-tap active:scale-[0.98]"
          >
            <UIcon
              name="i-simple-icons-github"
              class="w-4 h-4"
            />
            <span>{{ t('projectDetail.viewRepo') }}</span>
          </a>

          <a
            v-if="project.links.website"
            :href="project.links.website"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-5 py-2.5 border border-[#bee4d8]/20 bg-[#0c1717] text-[#f0efe2] hover:border-[#34d3aa]/55 hover:text-[#34d3aa] font-mono text-xs transition-colors"
          >
            <UIcon
              name="i-lucide-globe"
              class="w-4 h-4"
            />
            <span>{{ t('projectDetail.visitWebsite') }}</span>
          </a>
        </div>

        <!-- Telemetry Metadata Strip -->
        <dl class="pt-6 border-t border-[#bee4d8]/10 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
          <div>
            <dt class="text-[10px] uppercase tracking-wider text-[#83a39a]">
              {{ t('projectDetail.metaLanguage') }}
            </dt>
            <dd class="text-[#f0efe2] font-medium mt-0.5">
              {{ project.language }}
            </dd>
          </div>
          <div>
            <dt class="text-[10px] uppercase tracking-wider text-[#83a39a]">
              {{ t('projectDetail.metaLicense') }}
            </dt>
            <dd class="text-[#ebe9d3] font-medium mt-0.5">
              {{ project.license }}
            </dd>
          </div>
          <div>
            <dt class="text-[10px] uppercase tracking-wider text-[#83a39a]">
              {{ t('projectDetail.metaRole') }}
            </dt>
            <dd class="text-[#34d3aa] font-medium mt-0.5">
              {{ project.ecosystemRole }}
            </dd>
          </div>
          <div>
            <dt class="text-[10px] uppercase tracking-wider text-[#83a39a]">
              {{ locale === 'ru' ? 'Версия' : 'Version' }}
            </dt>
            <dd class="text-[#f0efe2] font-medium mt-0.5">
              {{ liveVersion }}
            </dd>
          </div>
        </dl>
      </header>

      <!-- Overview -->
      <section
        v-reveal
        class="space-y-4"
      >
        <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#34d3aa]">
          <TacticalCross
            tone="mint"
            :size="10"
          />
          <span>01 // {{ t('projectDetail.overview') }}</span>
        </div>
        <div class="space-y-4 text-base text-[#c1d3cb] leading-relaxed max-w-3xl">
          <p
            v-for="(paragraph, idx) in project.fullDescription[locale as 'ru' | 'en']"
            :key="idx"
          >
            {{ paragraph }}
          </p>
        </div>
      </section>

      <!-- Architecture & CLI -->
      <section
        v-reveal
        class="border border-[#bee4d8]/15 hud-surface hud-corners hud-corners-hover p-6 sm:p-8 space-y-5"
      >
        <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#ebe9d3]">
          <TacticalCross
            tone="signal"
            :size="10"
          />
          <span>02 // {{ t('projectDetail.architecture') }}</span>
        </div>
        <p class="text-sm sm:text-base text-[#c1d3cb] leading-relaxed">
          {{ project.architecture[locale as 'ru' | 'en'] }}
        </p>

        <div
          v-if="project.commandExample"
          class="pt-5 border-t border-[#bee4d8]/10 space-y-2.5"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-mono text-[#83a39a] uppercase tracking-wider">
              {{ t('projectDetail.quickStart') }}
            </span>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 px-3 py-1 border border-[#bee4d8]/16 bg-[#070f0f] hover:border-[#34d3aa]/50 text-[#c1d3cb] hover:text-[#34d3aa] transition-colors font-mono text-[11px] cursor-pointer"
              @click="copyCode(project.commandExample!)"
            >
              <UIcon
                :name="copiedCommand ? 'i-lucide-check' : 'i-lucide-copy'"
                class="w-3.5 h-3.5"
                :class="copiedCommand ? 'text-[#34d3aa]' : ''"
              />
              <span>{{ copiedCommand ? t('common.copied') : (locale === 'ru' ? 'Копировать' : 'Copy') }}</span>
            </button>
          </div>
          <pre class="p-4 bg-[#050a0a] border border-[#bee4d8]/12 text-xs font-mono text-[#7be6c9] overflow-x-auto select-all leading-relaxed"><code>{{ project.commandExample }}</code></pre>
        </div>
      </section>

      <!-- Capabilities -->
      <section
        v-reveal
        class="space-y-5"
      >
        <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#34d3aa]">
          <TacticalCross
            tone="cream"
            :size="10"
          />
          <span>03 // {{ t('projectDetail.capabilities') }}</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#bee4d8]/12 border border-[#bee4d8]/12">
          <div
            v-for="(feature, idx) in project.features"
            :key="idx"
            class="flex items-start gap-3.5 p-5 bg-[#0c1717]"
          >
            <UIcon
              :name="feature.implemented ? 'i-lucide-check-circle-2' : 'i-lucide-clock'"
              class="w-4 h-4 shrink-0 mt-1"
              :class="feature.implemented ? 'text-[#34d3aa]' : 'text-[#e05a47]'"
            />
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="text-sm font-semibold text-[#f0efe2]">
                  {{ feature.title[locale as 'ru' | 'en'] }}
                </h3>
                <span
                  class="text-[10px] font-mono px-1.5 py-0.5 border"
                  :class="feature.implemented
                    ? 'bg-[#34d3aa]/10 text-[#34d3aa] border-[#34d3aa]/25'
                    : 'bg-[#e05a47]/10 text-[#e05a47] border-[#e05a47]/25'"
                >
                  {{ feature.implemented ? t('common.implemented') : t('common.inProgress') }}
                </span>
              </div>
              <p class="text-sm text-[#c1d3cb]/85 leading-relaxed">
                {{ feature.description[locale as 'ru' | 'en'] }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Tech Tags -->
      <section class="pt-6 border-t border-[#bee4d8]/10 space-y-3">
        <div class="text-xs font-mono text-[#83a39a] uppercase tracking-wider">
          {{ locale === 'ru' ? 'Технологии и примитивы' : 'Technologies & Primitives' }}
        </div>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="tech in project.technologies"
            :key="tech"
            class="text-xs font-mono px-3 py-1 bg-[#0c1717] border border-[#bee4d8]/14 text-[#c1d3cb]"
          >
            {{ tech }}
          </span>
        </div>
      </section>

      <!-- Prev / Next Project Navigation -->
      <nav
        v-reveal
        class="pt-8 border-t border-[#bee4d8]/12 grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs"
        aria-label="Adjacent projects"
      >
        <NuxtLink
          v-if="prevProject"
          :to="localePath(`/projects/${prevProject.slug}`)"
          class="p-4 border border-[#bee4d8]/12 bg-[#0c1717] hover:border-[#34d3aa]/45 card-hover-lift group"
        >
          <span class="text-[10px] text-[#83a39a] uppercase block mb-1">← {{ locale === 'ru' ? 'Предыдущий' : 'Previous' }}</span>
          <span class="text-sm font-semibold text-[#f0efe2] group-hover:text-[#34d3aa] transition-colors">{{ prevProject.name }}</span>
        </NuxtLink>
        <div v-else />

        <NuxtLink
          v-if="nextProject"
          :to="localePath(`/projects/${nextProject.slug}`)"
          class="p-4 border border-[#bee4d8]/12 bg-[#0c1717] hover:border-[#34d3aa]/45 card-hover-lift text-left sm:text-right group"
        >
          <span class="text-[10px] text-[#83a39a] uppercase block mb-1">{{ locale === 'ru' ? 'Следующий' : 'Next' }} →</span>
          <span class="text-sm font-semibold text-[#f0efe2] group-hover:text-[#34d3aa] transition-colors">{{ nextProject.name }}</span>
        </NuxtLink>
      </nav>
    </div>

    <!-- 404 Fallback -->
    <div
      v-else
      class="max-w-xl mx-auto px-4 py-24 text-center space-y-6 animate-reveal"
    >
      <div class="text-5xl font-display font-bold text-[#e05a47]">
        404
      </div>
      <h1 class="text-2xl font-semibold text-[#f0efe2]">
        {{ locale === 'ru' ? 'Проект не найден' : 'Project Not Found' }}
      </h1>
      <p class="text-sm text-[#83a39a] font-mono">
        {{ locale === 'ru' ? 'Запрошенный идентификатор отсутствует в реестре.' : 'The requested project slug was not found in the registry.' }}
      </p>
      <NuxtLink
        :to="localePath('/projects')"
        class="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ebe9d3] text-[#070f0f] font-mono text-xs font-bold cut-corner-sm"
      >
        {{ t('common.backToProjects') }}
      </NuxtLink>
    </div>
  </div>
</template>
