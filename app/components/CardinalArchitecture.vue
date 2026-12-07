<script setup lang="ts">
import { ref, computed } from 'vue'
import { publicContacts } from '~/data/links'
import { useProjectVersions } from '~/composables/useProjectVersions'
import type { TerminalTabId } from '~/components/TerminalPreview.vue'

withDefaults(
  defineProps<{
    showTerminal?: boolean
  }>(),
  {
    showTerminal: true
  }
)

const { locale, t } = useI18n()
const localePath = useLocalePath()
const { getVersion } = useProjectVersions()

const selectedNode = ref<TerminalTabId>('runtime')

interface EcosystemModule {
  id: TerminalTabId
  slug: string
  code: string
  role: string
  title: string
  portOrHint: string
  protocolToNext?: string
  descriptionKey: string
  stack: string
  repoUrl: string
  tone: 'mint' | 'cream' | 'signal'
}

const modules = computed<EcosystemModule[]>(() => [
  {
    id: 'panel',
    slug: 'cardinal-panel',
    code: 'M-01',
    role: 'Control Plane',
    title: 'Cardinal Panel',
    portOrHint: ':3000',
    protocolToNext: 'REST / SSE',
    descriptionKey: 'cardinalSection.panelDesc',
    stack: 'Nuxt 4 · Drizzle ORM · WebSocket · Monaco',
    repoUrl: publicContacts.cardinalPanelRepo || 'https://github.com/animesao/cardinal-panel',
    tone: 'cream'
  },
  {
    id: 'wings',
    slug: 'cardinal-wings',
    code: 'M-02',
    role: 'API Daemon',
    title: 'Cardinal Wings',
    portOrHint: ':8080',
    protocolToNext: 'HTTP / CLI',
    descriptionKey: 'cardinalSection.wingsDesc',
    stack: 'Go · REST · SSE · SFTP · Bearer RBAC',
    repoUrl: publicContacts.cardinalWingsRepo || 'https://github.com/animesao/cardinal-wings',
    tone: 'mint'
  },
  {
    id: 'runtime',
    slug: 'cardinal',
    code: 'M-03',
    role: 'Core Runtime',
    title: 'Cardinal',
    portOrHint: '~5 MB bin',
    protocolToNext: 'Manifests',
    descriptionKey: 'cardinalSection.runtimeDesc',
    stack: 'Go · cgroups v2 · Namespaces · OverlayFS',
    repoUrl: publicContacts.cardinalRepo || 'https://github.com/animesao/cardinal',
    tone: 'signal'
  },
  {
    id: 'blueprints',
    slug: 'cardinal-blueprints',
    code: 'M-04',
    role: 'Registry',
    title: 'Cardinal Blueprints',
    portOrHint: 'JSON',
    descriptionKey: 'cardinalSection.blueprintsDesc',
    stack: '27 Templates · OCI · CLI & Panel',
    repoUrl: publicContacts.cardinalBlueprintsRepo || 'https://github.com/cardinal-organization/cardinal-blueprints',
    tone: 'mint'
  }
])

function selectModule(id: TerminalTabId) {
  selectedNode.value = id
}
</script>

<template>
  <div class="border border-[#bee4d8]/15 hud-surface hud-corners hud-corners-hover overflow-hidden">
    <!-- Top Header Band -->
    <div class="p-6 sm:p-8 border-b border-[#bee4d8]/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <div class="space-y-2.5 max-w-2xl">
        <div class="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#34d3aa]">
          <TacticalCross
            tone="signal"
            :size="12"
          />
          <span>01 // {{ t('cardinalSection.eyebrow') }}</span>
          <span class="text-[#83a39a] hidden sm:inline">· カーディナル</span>
        </div>
        <h2 class="text-2xl sm:text-4xl font-display font-bold tracking-tight text-[#f0efe2]">
          {{ t('cardinalSection.title') }}
        </h2>
        <p class="text-sm sm:text-base text-[#c1d3cb] leading-relaxed">
          {{ t('cardinalSection.subtitle') }}
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <a
          v-if="publicContacts.cardinalRepo"
          :href="publicContacts.cardinalRepo"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-4 py-2 bg-[#ebe9d3] text-[#070f0f] font-mono text-xs font-bold hover:bg-[#f6f5e6] transition-colors cut-corner-sm btn-sheen interactive-tap active:scale-[0.98]"
        >
          <UIcon
            name="i-simple-icons-github"
            class="w-3.5 h-3.5"
          />
          <span>animesao/cardinal</span>
        </a>
        <a
          v-if="publicContacts.cardinalOrg"
          :href="publicContacts.cardinalOrg"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-3.5 py-2 border border-[#bee4d8]/18 bg-[#070f0f] text-[#c1d3cb] hover:text-[#34d3aa] hover:border-[#34d3aa]/45 font-mono text-xs transition-colors"
        >
          <UIcon
            name="i-lucide-layers"
            class="w-3.5 h-3.5 text-[#34d3aa]"
          />
          <span>cardinal-org</span>
        </a>
        <a
          v-if="publicContacts.discord"
          :href="publicContacts.discord"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-3.5 py-2 border border-[#bee4d8]/18 bg-[#070f0f] text-[#c1d3cb] hover:text-[#f0efe2] hover:border-[#34d3aa]/45 font-mono text-xs transition-colors"
        >
          <UIcon
            name="i-simple-icons-discord"
            class="w-3.5 h-3.5 text-[#34d3aa]"
          />
          <span>Discord</span>
        </a>
      </div>
    </div>

    <!-- Interactive Architecture Pipeline Strip (Responsive: horizontal on desktop, stacked chain on mobile) -->
    <div class="px-6 sm:px-8 py-5 bg-[#081111] border-b border-[#bee4d8]/10 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <span class="text-[#83a39a] uppercase tracking-[0.14em]">
          {{ locale === 'ru' ? 'Поток данных · выбери узел' : 'Data flow · select node' }}
        </span>
        <span class="text-[#ebe9d3] font-medium">
          "{{ t('cardinalSection.philosophy') }}"
        </span>
      </div>

      <div class="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-0">
        <!-- Browser Origin -->
        <div class="inline-flex items-center gap-2 px-3 py-2 border border-[#bee4d8]/10 bg-[#0c1717] font-mono text-xs text-[#83a39a] shrink-0">
          <UIcon
            name="i-lucide-monitor"
            class="w-3.5 h-3.5 text-[#c1d3cb]"
          />
          <span class="text-[#c1d3cb]">Browser</span>
        </div>

        <!-- Connector to Panel -->
        <div class="hidden lg:flex flex-1 min-w-[44px] flex-col items-center px-1.5">
          <span class="text-[9px] font-mono text-[#83a39a] uppercase tracking-wider mb-0.5">HTTPS/WSS</span>
          <svg
            class="w-full h-2.5 text-[#34d3aa]/65 overflow-visible"
            viewBox="0 0 80 10"
            fill="none"
          >
            <line
              x1="0"
              y1="5"
              x2="80"
              y2="5"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-dasharray="4 4"
              class="animate-flow-dash"
            />
            <circle
              r="2"
              cy="5"
              fill="#ebe9d3"
              class="motion-reduce:hidden"
            >
              <animate
                attributeName="cx"
                from="0"
                to="80"
                dur="2.2s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
        </div>

        <template
          v-for="(mod, idx) in modules"
          :key="mod.id"
        >
          <!-- Mobile vertical arrow hint -->
          <div class="flex lg:hidden items-center gap-2 pl-4 text-[10px] font-mono text-[#83a39a]">
            <UIcon
              name="i-lucide-corner-down-right"
              class="w-3 h-3 text-[#34d3aa]/70"
            />
            <span>{{ idx === 0 ? 'HTTPS / WSS' : modules[idx - 1]?.protocolToNext }}</span>
          </div>

          <button
            type="button"
            class="group inline-flex items-center justify-between lg:justify-start gap-2 px-3 py-2 border font-mono text-xs transition-all duration-200 cursor-pointer interactive-tap active:scale-[0.97] shrink-0"
            :class="selectedNode === mod.id
              ? 'bg-[#34d3aa]/16 border-[#34d3aa]/80 text-[#f0efe2] font-semibold shadow-[0_0_20px_-6px_rgba(52,211,170,0.45)] -translate-y-0.5'
              : 'bg-[#0c1717] border-[#bee4d8]/12 text-[#c1d3cb] hover:border-[#34d3aa]/45 hover:text-[#f0efe2] hover:-translate-y-0.5'"
            @click="selectModule(mod.id)"
          >
            <span class="inline-flex items-center gap-2">
              <TacticalCross
                :tone="selectedNode === mod.id ? 'mint' : mod.tone"
                :size="10"
                :spin="selectedNode === mod.id"
              />
              <span>{{ mod.title }}</span>
            </span>
            <span class="text-[10px] text-[#83a39a]">{{ mod.portOrHint }}</span>
          </button>

          <div
            v-if="mod.protocolToNext"
            class="hidden lg:flex flex-1 min-w-[44px] flex-col items-center px-1.5"
          >
            <span class="text-[9px] font-mono text-[#83a39a] uppercase tracking-wider mb-0.5">{{ mod.protocolToNext }}</span>
            <svg
              class="w-full h-2.5 text-[#34d3aa]/65 overflow-visible"
              viewBox="0 0 80 10"
              fill="none"
            >
              <line
                x1="0"
                y1="5"
                x2="80"
                y2="5"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-dasharray="4 4"
                class="animate-flow-dash"
              />
              <circle
                r="2"
                cy="5"
                :fill="mod.tone === 'signal' ? '#e05a47' : '#34d3aa'"
                class="motion-reduce:hidden"
              >
                <animate
                  attributeName="cx"
                  from="0"
                  to="80"
                  :dur="`${2.1 + idx * 0.25}s`"
                  :begin="`${idx * 0.4}s`"
                  repeatCount="indefinite"
                />
              </circle>
            </svg>
          </div>
        </template>
      </div>
    </div>

    <!-- Clean 4-column Shared-Hairline Module Grid (Zero nested boxes!) -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#bee4d8]/12">
      <article
        v-for="mod in modules"
        :key="mod.id"
        class="relative flex flex-col p-6 transition-colors duration-200 cursor-pointer group"
        :class="selectedNode === mod.id
          ? 'bg-[#112323]'
          : 'bg-[#0c1717] hover:bg-[#0f1d1d]'"
        @click="selectModule(mod.id)"
      >
        <!-- Active top edge marker -->
        <div
          class="absolute top-0 inset-x-0 h-[2px] transition-opacity duration-200"
          :class="selectedNode === mod.id
            ? (mod.tone === 'signal' ? 'bg-[#e05a47] opacity-100' : 'bg-[#34d3aa] opacity-100')
            : 'bg-[#34d3aa] opacity-0 group-hover:opacity-40'"
          aria-hidden="true"
        />

        <header class="flex items-center justify-between gap-2 mb-3 font-mono text-[11px]">
          <span
            class="uppercase tracking-wider"
            :class="mod.tone === 'signal' ? 'text-[#e05a47]' : mod.tone === 'cream' ? 'text-[#ebe9d3]' : 'text-[#34d3aa]'"
          >
            {{ mod.code }} · {{ mod.role }}
          </span>
          <span class="px-1.5 py-0.5 bg-[#070f0f] border border-[#bee4d8]/14 text-[#c1d3cb] text-[10px]">
            {{ getVersion(mod.slug) }}
          </span>
        </header>

        <h3 class="text-lg font-semibold text-[#f0efe2] group-hover:text-[#34d3aa] transition-colors mb-2">
          {{ mod.title }}
        </h3>

        <p class="text-sm text-[#c1d3cb]/90 leading-relaxed flex-1">
          {{ t(mod.descriptionKey) }}
        </p>

        <footer class="pt-4 mt-5 border-t border-[#bee4d8]/10 space-y-3">
          <div class="font-mono text-[11px] text-[#83a39a]">
            {{ mod.stack }}
          </div>
          <div class="flex items-center justify-between">
            <NuxtLink
              :to="localePath(`/projects/${mod.slug}`)"
              class="inline-flex items-center gap-1.5 text-xs font-mono text-[#f0efe2] hover:text-[#34d3aa] font-medium transition-colors"
              @click.stop
            >
              <span>{{ t('common.readMore') }}</span>
              <UIcon
                name="i-lucide-arrow-right"
                class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </NuxtLink>
            <a
              :href="mod.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="text-[#83a39a] hover:text-[#f0efe2] transition-colors p-1"
              :aria-label="`${mod.title} GitHub`"
              @click.stop
            >
              <UIcon
                name="i-simple-icons-github"
                class="w-3.5 h-3.5"
              />
            </a>
          </div>
        </footer>
      </article>
    </div>

    <!-- Synced Embedded Terminal -->
    <TerminalPreview
      v-if="showTerminal"
      v-model="selectedNode"
      embedded
    />
  </div>
</template>
