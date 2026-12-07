<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useProjectVersions } from '~/composables/useProjectVersions'

export type TerminalTabId = 'runtime' | 'wings' | 'panel' | 'blueprints'

const props = withDefaults(
  defineProps<{
    modelValue?: TerminalTabId
    embedded?: boolean
  }>(),
  {
    modelValue: undefined,
    embedded: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: TerminalTabId]
}>()

const { locale } = useI18n()
const { getVersion } = useProjectVersions()

const internalTab = ref<TerminalTabId>(props.modelValue ?? 'runtime')
const copied = ref(false)

watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      internalTab.value = val
    }
  }
)

const activeTab = computed<TerminalTabId>({
  get: () => props.modelValue ?? internalTab.value,
  set: (val) => {
    internalTab.value = val
    emit('update:modelValue', val)
  }
})

interface TerminalTab {
  id: TerminalTabId
  label: string
  shortLabel: string
  badge: string
  command: string
  description: {
    ru: string
    en: string
  }
  lines: Array<{
    type: 'cmd' | 'info' | 'success' | 'detail' | 'prompt'
    text: string
  }>
}

const tabs = computed<TerminalTab[]>(() => {
  const cardinalVer = getVersion('cardinal') || 'v2.4.13'
  const wingsVer = getVersion('cardinal-wings') || 'v0.5.20'
  const panelVer = getVersion('cardinal-panel') || 'v0.6.7'

  return [
    {
      id: 'runtime',
      label: 'Cardinal Runtime',
      shortLabel: 'Runtime',
      badge: `Go · ${cardinalVer}`,
      command: 'cardinal run -d -n web -p 8081:80 nginx:alpine',
      description: {
        ru: 'Прямой запуск OCI-контейнера через Linux namespaces и cgroups v2 без фонового демона',
        en: 'Daemonless OCI container execution via Linux namespaces and cgroups v2 primitives'
      },
      lines: [
        { type: 'cmd', text: 'cardinal run -d -n web -p 8081:80 nginx:alpine' },
        { type: 'info', text: `[+] cardinal ${cardinalVer} (static binary · daemonless mode)` },
        { type: 'info', text: '[+] cgroups v2 controllers ready: cpu, memory, pids, io' },
        { type: 'info', text: '[+] isolated namespaces: PID, NET, IPC, UTS, MNT' },
        { type: 'success', text: '[+] OverlayFS mounted -> /var/lib/cardinal/containers/web/rootfs' },
        { type: 'success', text: '[+] bridge cardinal0 (172.20.0.1/16) -> 172.20.0.4:80 [host :8081]' },
        { type: 'detail', text: '$ cardinal stats web  ->  cpu: 0.4%  |  mem: 14.2 MiB  |  pids: 3' },
        { type: 'prompt', text: 'animesao@node:~$ ' }
      ]
    },
    {
      id: 'wings',
      label: 'Cardinal Wings',
      shortLabel: 'Wings',
      badge: `REST / SSE · ${wingsVer}`,
      command: 'cardinal-wings --config /etc/cardinal-wings/config.toml',
      description: {
        ru: 'Нодовый демон на Go: REST API, потоковые логи по SSE, RBAC-аудит и изолированный SFTP',
        en: 'Go node daemon: REST API, real-time SSE log streaming, RBAC audit log, and isolated SFTP'
      },
      lines: [
        { type: 'cmd', text: 'cardinal-wings --config /etc/cardinal-wings/config.toml' },
        { type: 'info', text: `[INFO] Cardinal Wings ${wingsVer} initializing node agent...` },
        { type: 'info', text: '[INFO] Connected to local cardinal serve loopback interface' },
        { type: 'success', text: '[INFO] HTTP REST API active on 0.0.0.0:8080 (SSE stream enabled)' },
        { type: 'success', text: '[INFO] Embedded per-container SFTP active on 0.0.0.0:2022' },
        { type: 'detail', text: '[AUDIT] Bearer RBAC verified (role=admin) -> GET /v1/system/info 200' },
        { type: 'prompt', text: '[SSE] streaming metrics srv-9f2a4c [cpu: 1.2%, mem: 42 MiB] ' }
      ]
    },
    {
      id: 'panel',
      label: 'Cardinal Panel',
      shortLabel: 'Panel',
      badge: `Nuxt 4 · ${panelVer}`,
      command: 'curl -fsSL https://raw.githubusercontent.com/animesao/cardinal-panel/main/install.sh | sudo bash',
      description: {
        ru: 'Веб-панель управления на Nuxt 4, Drizzle ORM (SQLite/MySQL), WebSocket-консоли и Monaco Editor',
        en: 'Web control panel built on Nuxt 4, Drizzle ORM (SQLite/MySQL), WebSocket console, and Monaco Editor'
      },
      lines: [
        { type: 'cmd', text: 'pnpm run dev' },
        { type: 'info', text: `Cardinal Panel ${panelVer} · Nuxt 4 + Nitro` },
        { type: 'success', text: 'Drizzle ORM: schema synced (SQLite / MySQL adapter ready)' },
        { type: 'success', text: 'WebSocket console gateway listening on /ws/terminal' },
        { type: 'info', text: 'Monaco Editor & Wings REST client connected (:8080)' },
        { type: 'detail', text: 'Deterministic server target: srv-9f2a4c [node: eu-central-01]' },
        { type: 'prompt', text: 'Listening on http://0.0.0.0:3000/ ' }
      ]
    },
    {
      id: 'blueprints',
      label: 'Blueprints',
      shortLabel: 'Blueprints',
      badge: 'JSON · 27 templates',
      command: 'cardinal blueprint install postgres-16 --name db -y',
      description: {
        ru: 'Официальный реестр 27 декларативных шаблонов: БД, игровые серверы, веб-сервисы и мониторинг',
        en: 'Official registry of 27 declarative templates: databases, game servers, web apps, and monitoring'
      },
      lines: [
        { type: 'cmd', text: 'cardinal blueprint install postgres-16 --name db -y' },
        { type: 'info', text: '[+] Fetching manifest from cardinal-organization/cardinal-blueprints' },
        { type: 'info', text: '[+] Blueprint: postgres-16 (category: databases · license: MIT)' },
        { type: 'success', text: '[+] Port collision check passed -> 5432:5432 available' },
        { type: 'success', text: '[+] Volume mounted -> /var/lib/cardinal/volumes/db:/var/lib/postgresql/data' },
        { type: 'detail', text: 'Available categories: Databases (7) · Games (7) · Web (6) · Net/Ops (7)' },
        { type: 'prompt', text: 'animesao@node:~$ ' }
      ]
    }
  ]
})

const currentTab = computed<TerminalTab>(() => {
  return tabs.value.find(t => t.id === activeTab.value) ?? (tabs.value[0] as TerminalTab)
})

async function copyCommand() {
  try {
    await navigator.clipboard.writeText(currentTab.value.command)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div
    class="bg-[#050a0a] overflow-hidden font-mono text-xs"
    :class="embedded ? 'border-t border-[#bee4d8]/12' : 'border border-[#bee4d8]/15 hud-corners'"
  >
    <!-- Top Control Bar -->
    <div class="px-4 py-2.5 bg-[#0a1515] border-b border-[#bee4d8]/10 flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center gap-2.5 shrink-0">
        <TacticalCross
          tone="mint"
          :size="11"
        />
        <span class="text-[11px] text-[#c1d3cb] tracking-wider uppercase">
          tty // cardinal
        </span>
      </div>

      <!-- Responsive Scrollable Tab Switcher -->
      <div
        class="flex items-center gap-1 overflow-x-auto max-w-full"
        role="tablist"
        aria-label="Cardinal terminal examples"
      >
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          role="tab"
          :aria-selected="activeTab === tab.id"
          class="px-2.5 py-1 text-[11px] whitespace-nowrap transition-colors duration-150 cursor-pointer border interactive-tap"
          :class="activeTab === tab.id
            ? 'bg-[#34d3aa]/14 text-[#34d3aa] border-[#34d3aa]/45 font-semibold'
            : 'bg-transparent text-[#83a39a] border-transparent hover:text-[#f0efe2] hover:bg-[#112121]'"
          @click="activeTab = tab.id"
        >
          <span class="hidden sm:inline">{{ tab.label }}</span>
          <span class="sm:hidden">{{ tab.shortLabel }}</span>
        </button>
      </div>

      <!-- Copy Command Button -->
      <button
        type="button"
        class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0c1717] hover:bg-[#112121] text-[#c1d3cb] hover:text-[#f0efe2] border border-[#bee4d8]/15 hover:border-[#34d3aa]/45 transition-colors cursor-pointer interactive-tap shrink-0"
        :aria-label="locale === 'ru' ? 'Скопировать команду' : 'Copy command'"
        @click="copyCommand"
      >
        <UIcon
          :name="copied ? 'i-lucide-check' : 'i-lucide-copy'"
          class="w-3.5 h-3.5"
          :class="copied ? 'text-[#34d3aa]' : 'text-[#83a39a]'"
        />
        <span class="text-[11px]">
          {{ copied
            ? (locale === 'ru' ? 'Скопировано' : 'Copied')
            : (locale === 'ru' ? 'Команда' : 'Copy')
          }}
        </span>
      </button>
    </div>

    <!-- Context Description Sub-bar -->
    <div class="px-4 py-2 bg-[#081111] border-b border-[#bee4d8]/8 flex items-center justify-between gap-3 text-[11px]">
      <div class="flex items-center gap-2.5 min-w-0">
        <span class="px-2 py-0.5 bg-[#ebe9d3]/10 text-[#ebe9d3] border border-[#ebe9d3]/20 text-[10px] shrink-0">
          {{ currentTab.badge }}
        </span>
        <span class="truncate text-[#83a39a] font-sans text-xs">
          {{ currentTab.description[locale as 'ru' | 'en'] }}
        </span>
      </div>
      <span class="text-[#83a39a]/70 text-[10px] hidden lg:inline shrink-0 tracking-wider">
        LINUX · UTF-8
      </span>
    </div>

    <!-- Output Area with ultra-subtle scanlines -->
    <div class="relative p-4 sm:p-6 overflow-x-auto bg-[#050a0a]">
      <div
        class="absolute inset-0 bg-scanlines opacity-20 pointer-events-none"
        aria-hidden="true"
      />
      <div class="relative space-y-2 text-[11px] sm:text-xs leading-relaxed">
        <div
          v-for="(line, idx) in currentTab.lines"
          :key="`${currentTab.id}-${idx}`"
          class="flex items-start gap-2.5 whitespace-pre-wrap animate-term-line"
          :style="{ animationDelay: `${idx * 42}ms` }"
        >
          <template v-if="line.type === 'cmd'">
            <span class="text-[#34d3aa] font-bold select-none shrink-0">$</span>
            <span class="text-[#f0efe2] font-semibold">{{ line.text }}</span>
          </template>

          <template v-else-if="line.type === 'info'">
            <span class="text-[#ebe9d3]/65 select-none shrink-0">›</span>
            <span class="text-[#c1d3cb]">{{ line.text }}</span>
          </template>

          <template v-else-if="line.type === 'success'">
            <span class="text-[#34d3aa] select-none shrink-0">✓</span>
            <span class="text-[#7be6c9]">{{ line.text }}</span>
          </template>

          <template v-else-if="line.type === 'detail'">
            <span class="text-[#83a39a]/70 select-none shrink-0">·</span>
            <span class="text-[#83a39a]">{{ line.text }}</span>
          </template>

          <template v-else-if="line.type === 'prompt'">
            <span class="text-[#e05a47] select-none shrink-0">&gt;</span>
            <span class="text-[#c1d3cb]">{{ line.text }}<span class="inline-block w-2 h-3.5 bg-[#34d3aa] cursor-blink align-middle ml-0.5" /></span>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>
