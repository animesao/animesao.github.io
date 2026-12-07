<script setup lang="ts">
import { ref, computed } from 'vue'
import { projectsData } from '~/data/projects'

const { locale, t } = useI18n()
const localePath = useLocalePath()

type ProjectFilter = 'all' | 'systems' | 'web' | 'blueprints'
const selectedFilter = ref<ProjectFilter>('all')

const filters = computed(() => [
  {
    id: 'all' as const,
    label: locale.value === 'ru' ? 'Все проекты' : 'All Projects',
    count: projectsData.length
  },
  {
    id: 'systems' as const,
    label: locale.value === 'ru' ? 'Системные (Go)' : 'Systems (Go)',
    count: projectsData.filter(p => p.ecosystemRole === 'core-runtime' || p.ecosystemRole === 'api-daemon').length
  },
  {
    id: 'web' as const,
    label: locale.value === 'ru' ? 'Веб и сайт (Nuxt 4)' : 'Web & Site (Nuxt 4)',
    count: projectsData.filter(p => p.ecosystemRole === 'control-plane' || p.ecosystemRole === 'standalone').length
  },
  {
    id: 'blueprints' as const,
    label: locale.value === 'ru' ? 'Шаблоны (Blueprints)' : 'Blueprints',
    count: projectsData.filter(p => p.ecosystemRole === 'blueprints').length
  }
])

const filteredProjects = computed(() => {
  if (selectedFilter.value === 'systems') {
    return projectsData.filter(p => p.ecosystemRole === 'core-runtime' || p.ecosystemRole === 'api-daemon')
  }
  if (selectedFilter.value === 'web') {
    return projectsData.filter(p => p.ecosystemRole === 'control-plane' || p.ecosystemRole === 'standalone')
  }
  if (selectedFilter.value === 'blueprints') {
    return projectsData.filter(p => p.ecosystemRole === 'blueprints')
  }
  return projectsData
})

const cardinalProjects = computed(() => filteredProjects.value.filter(p => p.ecosystemRole !== 'standalone'))
const standaloneProjects = computed(() => filteredProjects.value.filter(p => p.ecosystemRole === 'standalone'))

useSeoMeta({
  title: () => locale.value === 'ru' ? 'Проекты' : 'Projects',
  description: () => locale.value === 'ru'
    ? 'Открытые проекты animesao: daemonless container runtime Cardinal, демон Cardinal Wings, веб-панель Cardinal Panel и реестр Blueprints.'
    : 'Open-source projects by animesao: daemonless container runtime Cardinal, Cardinal Wings daemon, Cardinal Panel dashboard, and Blueprints registry.',
  ogTitle: () => locale.value === 'ru' ? 'Проекты · animesao' : 'Projects · animesao'
})
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12 animate-reveal">
    <!-- Header -->
    <div class="space-y-5 border-b border-[#bee4d8]/12 pb-8">
      <div class="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#34d3aa]">
        <TacticalCross
          tone="mint"
          :size="11"
        />
        <span>{{ locale === 'ru' ? 'ОТКРЫТЫЕ РЕПОЗИТОРИИ' : 'OPEN-SOURCE ARCHIVE' }} · プロジェクト</span>
      </div>
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div class="space-y-3 max-w-3xl">
          <h1 class="text-3xl sm:text-5xl font-display font-bold text-[#f0efe2]">
            {{ t('nav.projects') }}
          </h1>
          <p class="text-base text-[#c1d3cb] leading-relaxed">
            {{ locale === 'ru'
              ? 'Флагманские и инфраструктурные проекты с открытым исходным кодом. Указаны актуальные версии релизов, лицензии и архитектурные детали.'
              : 'Flagship open-source projects and infrastructure tools with live release versions, licenses, and verified architectural details.'
            }}
          </p>
        </div>

        <NuxtLink
          :to="localePath('/#cardinal')"
          class="inline-flex items-center gap-2 px-4 py-2.5 border border-[#34d3aa]/35 bg-[#34d3aa]/10 text-[#34d3aa] hover:bg-[#34d3aa]/18 font-mono text-xs transition-colors shrink-0 self-start lg:self-auto"
        >
          <UIcon
            name="i-lucide-terminal"
            class="w-3.5 h-3.5"
          />
          <span>{{ locale === 'ru' ? 'Схема и терминал Cardinal' : 'Interactive Cardinal Flow' }}</span>
        </NuxtLink>
      </div>

      <!-- Category Filter Tabs -->
      <div class="flex flex-wrap items-center gap-2 pt-2">
        <button
          v-for="filter in filters"
          :key="filter.id"
          type="button"
          class="px-3.5 py-2 font-mono text-xs transition-colors cursor-pointer border interactive-tap"
          :class="selectedFilter === filter.id
            ? 'bg-[#ebe9d3] text-[#070f0f] border-[#ebe9d3] font-bold cut-corner-sm'
            : 'bg-[#0c1717] text-[#c1d3cb] border-[#bee4d8]/15 hover:text-[#34d3aa] hover:border-[#34d3aa]/45'"
          @click="selectedFilter = filter.id"
        >
          <span>{{ filter.label }}</span>
          <span class="ml-1.5 opacity-70">({{ filter.count }})</span>
        </button>
      </div>
    </div>

    <!-- Grouped view when showing all (4 Cardinal = clean 2x2, plus Standalone banner card) -->
    <template v-if="selectedFilter === 'all'">
      <section class="space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <TacticalCross
              tone="signal"
              :size="12"
            />
            <h2 class="text-xl font-semibold text-[#f0efe2]">
              {{ t('common.ecosystem') }}
            </h2>
          </div>
          <span class="text-xs font-mono text-[#83a39a]">
            {{ cardinalProjects.length }} {{ locale === 'ru' ? 'компонента' : 'modules' }} · No daemon. No Docker.
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="(project, pIdx) in cardinalProjects"
            :key="project.id"
            v-reveal="pIdx * 75"
            class="flex"
          >
            <ProjectCard
              :project="project"
              class="w-full"
            />
          </div>
        </div>
      </section>

      <section
        v-if="standaloneProjects.length > 0"
        v-reveal
        class="space-y-6 pt-4 border-t border-[#bee4d8]/10"
      >
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <TacticalCross
              tone="cream"
              :size="12"
            />
            <h2 class="text-xl font-semibold text-[#f0efe2]">
              {{ locale === 'ru' ? 'Персональные и веб-проекты' : 'Standalone & Web' }}
            </h2>
          </div>
          <span class="text-xs font-mono text-[#83a39a]">
            {{ standaloneProjects.length }} {{ locale === 'ru' ? 'проект' : 'entry' }}
          </span>
        </div>

        <div class="grid grid-cols-1 gap-6">
          <ProjectCard
            v-for="project in standaloneProjects"
            :key="project.id"
            :project="project"
          />
        </div>
      </section>
    </template>

    <!-- Filtered view -->
    <section
      v-else
      class="space-y-6"
    >
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-xl font-semibold text-[#f0efe2]">
          {{ locale === 'ru' ? 'Отфильтрованные проекты' : 'Filtered Repositories' }}
        </h2>
        <span class="text-xs font-mono text-[#83a39a]">
          {{ filteredProjects.length }} {{ locale === 'ru' ? 'поз.' : 'entries' }}
        </span>
      </div>

      <TransitionGroup
        name="list"
        tag="div"
        class="grid grid-cols-1 gap-6"
        :class="filteredProjects.length > 1 ? 'md:grid-cols-2' : ''"
      >
        <ProjectCard
          v-for="project in filteredProjects"
          :key="project.id"
          :project="project"
        />
      </TransitionGroup>
    </section>
  </div>
</template>
