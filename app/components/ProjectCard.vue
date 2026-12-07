<script setup lang="ts">
import type { ProjectItem } from '~/data/projects'
import { useProjectVersions } from '~/composables/useProjectVersions'
import { useLicenseModal } from '~/composables/useLicenseModal'

const props = defineProps<{
  project: ProjectItem
}>()

const { locale, t } = useI18n()
const localePath = useLocalePath()
const { getVersion } = useProjectVersions()
const { openLicenseModal } = useLicenseModal()

const liveVersion = computed(() => {
  return getVersion(props.project.slug) || props.project.versionBadge
})

const statusTone = computed(() => {
  switch (props.project.status) {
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
</script>

<template>
  <article class="relative flex flex-col border border-[#bee4d8]/14 bg-[#0c1717] hover:bg-[#102020] hover:border-[#34d3aa]/45 transition-all duration-200 p-6 group">
    <!-- Subtle top hover accent bar -->
    <div
      class="absolute top-0 left-0 right-0 h-[2px] bg-[#34d3aa] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
      aria-hidden="true"
    />

    <!-- Top Meta Row -->
    <header class="flex items-start justify-between gap-3 mb-4">
      <div class="flex flex-wrap items-center gap-2 font-mono text-[11px]">
        <span
          class="px-2 py-0.5 border"
          :class="statusTone"
        >
          {{ project.statusLabel[locale as 'ru' | 'en'] }}
        </span>
        <span
          v-if="liveVersion"
          class="px-2 py-0.5 border border-[#bee4d8]/15 bg-[#070f0f] text-[#c1d3cb]"
        >
          {{ liveVersion }}
        </span>
      </div>

      <div class="flex items-center gap-1.5 shrink-0">
        <a
          v-if="project.links.website"
          :href="project.links.website"
          target="_blank"
          rel="noopener noreferrer"
          class="w-7 h-7 border border-[#bee4d8]/14 bg-[#070f0f] text-[#83a39a] hover:text-[#34d3aa] hover:border-[#34d3aa]/45 transition-colors inline-flex items-center justify-center"
          :aria-label="`${project.name} Website`"
        >
          <UIcon
            name="i-lucide-external-link"
            class="w-3.5 h-3.5"
          />
        </a>
        <a
          v-if="project.links.github"
          :href="project.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="w-7 h-7 border border-[#bee4d8]/14 bg-[#070f0f] text-[#83a39a] hover:text-[#f0efe2] hover:border-[#34d3aa]/45 transition-colors inline-flex items-center justify-center"
          :aria-label="`${project.name} GitHub`"
        >
          <UIcon
            name="i-simple-icons-github"
            class="w-3.5 h-3.5"
          />
        </a>
      </div>
    </header>

    <!-- Title & Role -->
    <div class="mb-3 space-y-1">
      <NuxtLink
        :to="localePath(`/projects/${project.slug}`)"
        class="inline-flex items-center gap-2"
      >
        <h3 class="text-xl font-semibold text-[#f0efe2] group-hover:text-[#34d3aa] transition-colors">
          {{ project.name }}
        </h3>
      </NuxtLink>
      <p class="text-xs font-mono text-[#83a39a]">
        {{ project.role[locale as 'ru' | 'en'] }}
      </p>
    </div>

    <!-- Summary -->
    <p class="text-sm text-[#c1d3cb]/90 leading-relaxed mb-5 flex-1">
      {{ project.summary[locale as 'ru' | 'en'] }}
    </p>

    <!-- Technologies -->
    <div class="flex flex-wrap gap-1.5 mb-5">
      <span
        v-for="tech in project.technologies.slice(0, 6)"
        :key="tech"
        class="text-[11px] font-mono px-2 py-0.5 bg-[#070f0f] text-[#c1d3cb] border border-[#bee4d8]/10"
      >
        {{ tech }}
      </span>
      <span
        v-if="project.technologies.length > 6"
        class="text-[11px] font-mono px-2 py-0.5 text-[#83a39a]"
      >
        +{{ project.technologies.length - 6 }}
      </span>
    </div>

    <!-- Bottom Action -->
    <footer class="pt-4 border-t border-[#bee4d8]/10 flex items-center justify-between gap-2 font-mono text-xs">
      <NuxtLink
        :to="localePath(`/projects/${project.slug}`)"
        class="inline-flex items-center gap-1.5 text-[#f0efe2] hover:text-[#34d3aa] font-semibold group/link"
      >
        <span>{{ t('common.readMore') }}</span>
        <UIcon
          name="i-lucide-arrow-right"
          class="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1"
        />
      </NuxtLink>

      <button
        type="button"
        class="text-[11px] text-[#83a39a] hover:text-[#ebe9d3] transition-colors inline-flex items-center gap-1 cursor-pointer"
        @click="openLicenseModal(project.slug)"
      >
        <UIcon
          name="i-lucide-scale"
          class="w-3 h-3"
        />
        <span>{{ project.license }}</span>
      </button>
    </footer>
  </article>
</template>
