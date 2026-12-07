<script setup lang="ts">
import { ref, watch, onMounted, computed, nextTick } from 'vue'
import { useLicenseModal } from '~/composables/useLicenseModal'

const { locale } = useI18n()
const { isOpen, currentLicense, closeLicenseModal, openLicenseModal } = useLicenseModal()

const dialogRef = ref<HTMLDialogElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)
const copied = ref(false)

interface LicenseInfo {
  key: string
  tabLabel: string
  name: string
  project: {
    ru: string
    en: string
  }
  spdx: string
  badge: string
  repoUrl: string
  summary: {
    ru: string
    en: string
  }
  permissions: Array<{ ru: string, en: string }>
  limitations: Array<{ ru: string, en: string }>
  conditions: Array<{ ru: string, en: string }>
  text: string
}

const mitLicenseText = `MIT License

Copyright (c) 2026 animesao

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`

const apacheLicenseText = `                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.
      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      patent license to make, have made, use, offer to sell, sell, import,
      and otherwise transfer the Work.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, provided that You meet the following conditions:
      (a) You must give any other recipients of the Work a copy of this License;
      (b) You must cause any modified files to carry prominent notices stating
          that You changed the files; and
      (c) You must retain all copyright, patent, trademark, and attribution notices.`

const agplLicenseText = `                    GNU AFFERO GENERAL PUBLIC LICENSE
                       Version 3, 19 November 2007

 Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The GNU Affero General Public License is a free, copyleft license for
software and other kinds of works, specifically designed to ensure
cooperation with the community in the case of network server software.

  The licenses for most software and other practical works are designed
to take away your freedom to share and change the works.  By contrast,
our General Public License is intended to guarantee your freedom to share
and change all versions of a program--to make sure it remains free software
for all its users.

  When we speak of free software, we are referring to freedom, not price.
Our General Public Licenses are designed to make sure that you have the
freedom to distribute copies of free software (and charge for them if you
wish), that you receive source code or can get it if you want it, that you
can change the software or use pieces of it in new free programs, and that
you know you can do these things.`

const licensesCatalog: Record<string, LicenseInfo> = {
  'website': {
    key: 'website',
    tabLabel: 'Website',
    name: 'MIT License',
    project: {
      ru: 'Сайт animesao.work.gd',
      en: 'animesao.work.gd Website'
    },
    spdx: 'MIT',
    badge: 'Permissive',
    repoUrl: 'https://github.com/animesao/animesao.github.io/blob/main/LICENSE',
    summary: {
      ru: 'Исходный код сайта animesao.work.gd (Nuxt 4, Vue 3, Tailwind CSS 4), архитектурные схемы и инженерные заметки открыты под лицензией MIT. Разрешено коммерческое и частное использование, модификация и распространение с сохранением уведомления об авторстве.',
      en: 'The source code of animesao.work.gd (Nuxt 4, Vue 3, Tailwind CSS 4), architecture schematics, and engineering notes are open-source under the MIT License. Commercial and private use, modification, and reproduction are permitted with copyright attribution.'
    },
    permissions: [
      { ru: 'Коммерческое использование', en: 'Commercial use' },
      { ru: 'Модификация кода и стилей', en: 'Modification' },
      { ru: 'Распространение', en: 'Distribution' },
      { ru: 'Частное использование', en: 'Private use' }
    ],
    limitations: [
      { ru: 'Ограничение ответственности', en: 'No liability' },
      { ru: 'Отсутствие гарантий', en: 'No warranty' }
    ],
    conditions: [
      { ru: 'Уведомление об авторских правах (c) 2026 animesao', en: 'Copyright and license notice (c) 2026 animesao' }
    ],
    text: mitLicenseText
  },
  'cardinal': {
    key: 'cardinal',
    tabLabel: 'Cardinal',
    name: 'Apache License 2.0',
    project: {
      ru: 'Cardinal Runtime',
      en: 'Cardinal Runtime'
    },
    spdx: 'Apache-2.0',
    badge: 'Permissive + Patent',
    repoUrl: 'https://github.com/animesao/cardinal',
    summary: {
      ru: 'Ядро легковесного контейнерного рантайма Cardinal на Go. Лицензия Apache 2.0 предоставляет явные патентные права от контрибьюторов и разрешает встраивание рантайма в любые инфраструктурные платформы.',
      en: 'Core daemonless container runtime in Go. The Apache 2.0 license grants explicit patent rights from contributors and permits embedded integration across commercial and cloud infrastructure.'
    },
    permissions: [
      { ru: 'Коммерческое использование', en: 'Commercial use' },
      { ru: 'Модификация кода', en: 'Modification' },
      { ru: 'Распространение', en: 'Distribution' },
      { ru: 'Патентные права', en: 'Patent rights grant' }
    ],
    limitations: [
      { ru: 'Использование торговых марок', en: 'Trademark use' },
      { ru: 'Ограничение ответственности', en: 'No liability' },
      { ru: 'Отсутствие гарантий', en: 'No warranty' }
    ],
    conditions: [
      { ru: 'Уведомление об авторских правах', en: 'License and copyright notice' },
      { ru: 'Указание внесённых изменений', en: 'State changes notice' }
    ],
    text: apacheLicenseText
  },
  'cardinal-wings': {
    key: 'cardinal-wings',
    tabLabel: 'Wings',
    name: 'GNU AGPL v3',
    project: {
      ru: 'Cardinal Wings',
      en: 'Cardinal Wings'
    },
    spdx: 'AGPL-3.0-or-later',
    badge: 'Copyleft (Network)',
    repoUrl: 'https://github.com/animesao/cardinal-wings',
    summary: {
      ru: 'Сетевой демон управления нодами на Go с REST API, SSE-стримингом и SFTP. Лицензия AGPL v3 гарантирует, что любые сетевые модификации демона остаются открытыми для сообщества.',
      en: 'Go node orchestration daemon with REST API, SSE log streaming, and SFTP. AGPL v3 ensures that modified server versions running across network boundaries remain open-source for the community.'
    },
    permissions: [
      { ru: 'Коммерческое использование', en: 'Commercial use' },
      { ru: 'Модификация кода', en: 'Modification' },
      { ru: 'Распространение', en: 'Distribution' },
      { ru: 'Патентные права', en: 'Patent rights' }
    ],
    limitations: [
      { ru: 'Ограничение ответственности', en: 'No liability' },
      { ru: 'Отсутствие гарантий', en: 'No warranty' }
    ],
    conditions: [
      { ru: 'Раскрытие кода при сетевом доступе', en: 'Network use requires source disclosure' },
      { ru: 'Сохранение той же лицензии', en: 'Same license inheritance' }
    ],
    text: agplLicenseText
  },
  'cardinal-panel': {
    key: 'cardinal-panel',
    tabLabel: 'Panel',
    name: 'Apache License 2.0',
    project: {
      ru: 'Cardinal Panel',
      en: 'Cardinal Panel'
    },
    spdx: 'Apache-2.0',
    badge: 'Permissive + Patent',
    repoUrl: 'https://github.com/animesao/cardinal-panel',
    summary: {
      ru: 'Полнофункциональная панель управления серверами на Nuxt 4, Vue 3, Drizzle ORM, WebSocket-терминалом и Monaco Editor под открытой лицензией Apache 2.0.',
      en: 'Server orchestration control plane built on Nuxt 4, Vue 3, Drizzle ORM, interactive WebSocket terminal, and Monaco Editor licensed under Apache 2.0.'
    },
    permissions: [
      { ru: 'Коммерческое использование', en: 'Commercial use' },
      { ru: 'Модификация кода', en: 'Modification' },
      { ru: 'Распространение', en: 'Distribution' },
      { ru: 'Патентные права', en: 'Patent rights' }
    ],
    limitations: [
      { ru: 'Использование торговых марок', en: 'Trademark use' },
      { ru: 'Ограничение ответственности', en: 'No liability' },
      { ru: 'Отсутствие гарантий', en: 'No warranty' }
    ],
    conditions: [
      { ru: 'Уведомление об авторских правах', en: 'License and copyright notice' },
      { ru: 'Указание внесённых изменений', en: 'State changes notice' }
    ],
    text: apacheLicenseText
  },
  'cardinal-blueprints': {
    key: 'cardinal-blueprints',
    tabLabel: 'Blueprints',
    name: 'MIT License',
    project: {
      ru: 'Cardinal Blueprints',
      en: 'Cardinal Blueprints'
    },
    spdx: 'MIT',
    badge: 'Permissive',
    repoUrl: 'https://github.com/cardinal-organization/cardinal-blueprints',
    summary: {
      ru: 'Официальный реестр проверенных шаблонов и конфигураций контейнеров экосистемы Cardinal под свободной лицензией MIT.',
      en: 'Curated registry of ready-to-deploy container blueprints and deployment templates for Cardinal licensed under MIT.'
    },
    permissions: [
      { ru: 'Коммерческое использование', en: 'Commercial use' },
      { ru: 'Модификация шаблонов', en: 'Modification' },
      { ru: 'Распространение', en: 'Distribution' },
      { ru: 'Частное использование', en: 'Private use' }
    ],
    limitations: [
      { ru: 'Ограничение ответственности', en: 'No liability' },
      { ru: 'Отсутствие гарантий', en: 'No warranty' }
    ],
    conditions: [
      { ru: 'Сохранение уведомления об авторстве', en: 'License & copyright notice' }
    ],
    text: mitLicenseText
  }
}

function resolveLicenseKey(input: string): string {
  const norm = input.toLowerCase().trim()
  if (norm === 'cardinal-blueprints' || norm.includes('blueprint')) {
    return 'cardinal-blueprints'
  }
  if (norm === 'cardinal-wings' || norm.includes('wing') || norm.includes('agpl')) {
    return 'cardinal-wings'
  }
  if (norm === 'cardinal-panel' || norm.includes('panel')) {
    return 'cardinal-panel'
  }
  if (norm === 'cardinal' || norm.includes('apache')) {
    return 'cardinal'
  }
  if (norm === 'animesao-site' || norm.includes('site') || norm.includes('website') || norm === 'mit' || norm.includes('animesao')) {
    return 'website'
  }
  return 'website'
}

const licenseEntries = computed(() => Object.values(licensesCatalog))

const activeLicenseData = computed<LicenseInfo>(() => {
  const resolved = resolveLicenseKey(currentLicense.value)
  return (licensesCatalog[resolved] ?? licensesCatalog.website) as LicenseInfo
})

watch(isOpen, async (val) => {
  if (val) {
    await nextTick()
    if (dialogRef.value && !dialogRef.value.open) {
      dialogRef.value.showModal()
      closeButtonRef.value?.focus()
    }
  } else {
    if (dialogRef.value && dialogRef.value.open) {
      dialogRef.value.close()
    }
  }
})

function onDialogClose() {
  closeLicenseModal()
}

function onBackdropClick(event: MouseEvent) {
  if (event.target === dialogRef.value) {
    closeLicenseModal()
  }
}

async function copyLicenseText() {
  try {
    await navigator.clipboard.writeText(activeLicenseData.value.text)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copied.value = false
  }
}

onMounted(() => {
  if (dialogRef.value) {
    dialogRef.value.addEventListener('close', onDialogClose)
  }
})
</script>

<template>
  <dialog
    ref="dialogRef"
    aria-labelledby="license-dialog-title"
    class="m-auto border border-[#bee4d8]/22 bg-[#0a1414] text-[#f0efe2] p-0 max-w-2xl w-[92vw] overflow-hidden shadow-2xl shadow-black/80 hud-corners"
    @click="onBackdropClick"
  >
    <div class="flex flex-col max-h-[85vh]">
      <!-- Header -->
      <header class="px-6 py-4 bg-[#0d1b1b] border-b border-[#bee4d8]/12 flex items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#34d3aa]">
            <TacticalCross
              tone="mint"
              :size="10"
            />
            <span>{{ activeLicenseData.project[locale as 'ru' | 'en'] }} · {{ activeLicenseData.spdx }}</span>
          </div>
          <h2
            id="license-dialog-title"
            class="text-lg sm:text-xl font-semibold text-[#f0efe2] flex flex-wrap items-center gap-2.5"
          >
            <span>{{ activeLicenseData.name }}</span>
            <span class="text-[11px] font-mono px-2 py-0.5 bg-[#070f0f] text-[#ebe9d3] border border-[#ebe9d3]/22">
              {{ activeLicenseData.badge }}
            </span>
          </h2>
        </div>

        <button
          ref="closeButtonRef"
          type="button"
          class="group flex items-center justify-center w-8 h-8 border border-[#bee4d8]/18 bg-[#070f0f] hover:border-[#34d3aa]/60 text-[#83a39a] hover:text-[#f0efe2] transition-colors cursor-pointer shrink-0 active:scale-95"
          :aria-label="locale === 'ru' ? 'Закрыть окно лицензии' : 'Close license dialog'"
          @click="closeLicenseModal"
        >
          <UIcon
            name="i-lucide-x"
            class="w-4 h-4 transition-transform duration-200 group-hover:rotate-90 group-hover:text-[#34d3aa]"
          />
        </button>
      </header>

      <!-- 5-Segment Tabs -->
      <div class="px-6 py-3 bg-[#070f0f] border-b border-[#bee4d8]/10">
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-1 font-mono text-xs">
          <button
            v-for="(entry, idx) in licenseEntries"
            :key="entry.key"
            type="button"
            class="px-2.5 py-1.5 text-center transition-colors duration-150 cursor-pointer border"
            :class="[
              activeLicenseData.key === entry.key
                ? 'bg-[#34d3aa]/14 text-[#34d3aa] border-[#34d3aa]/50 font-semibold'
                : 'bg-[#0c1717] text-[#83a39a] border-[#bee4d8]/10 hover:text-[#f0efe2] hover:border-[#bee4d8]/25',
              idx === 4 ? 'col-span-2 sm:col-span-1' : ''
            ]"
            @click="openLicenseModal(entry.key)"
          >
            {{ entry.tabLabel }}
          </button>
        </div>
      </div>

      <!-- Body -->
      <div class="p-6 overflow-y-auto space-y-5 flex-1">
        <p class="text-sm text-[#c1d3cb] leading-relaxed p-4 bg-[#0c1717] border border-[#bee4d8]/10">
          {{ activeLicenseData.summary[locale as 'ru' | 'en'] }}
        </p>

        <!-- 3-Column Matrix -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#bee4d8]/12 border border-[#bee4d8]/12 font-mono text-xs">
          <div class="p-4 bg-[#0c1717] space-y-2">
            <div class="text-[#34d3aa] font-semibold uppercase tracking-wider text-[11px]">
              {{ locale === 'ru' ? 'Разрешено' : 'Permissions' }}
            </div>
            <ul class="space-y-1.5 text-[#c1d3cb] text-[11px]">
              <li
                v-for="item in activeLicenseData.permissions"
                :key="item.en"
                class="flex items-start gap-1.5"
              >
                <span class="text-[#34d3aa]">✓</span>
                <span>{{ item[locale as 'ru' | 'en'] }}</span>
              </li>
            </ul>
          </div>

          <div class="p-4 bg-[#0c1717] space-y-2">
            <div class="text-[#e05a47] font-semibold uppercase tracking-wider text-[11px]">
              {{ locale === 'ru' ? 'Ограничения' : 'Limitations' }}
            </div>
            <ul class="space-y-1.5 text-[#c1d3cb] text-[11px]">
              <li
                v-for="item in activeLicenseData.limitations"
                :key="item.en"
                class="flex items-start gap-1.5"
              >
                <span class="text-[#e05a47]">×</span>
                <span>{{ item[locale as 'ru' | 'en'] }}</span>
              </li>
            </ul>
          </div>

          <div class="p-4 bg-[#0c1717] space-y-2">
            <div class="text-[#ebe9d3] font-semibold uppercase tracking-wider text-[11px]">
              {{ locale === 'ru' ? 'Условия' : 'Conditions' }}
            </div>
            <ul class="space-y-1.5 text-[#c1d3cb] text-[11px]">
              <li
                v-for="item in activeLicenseData.conditions"
                :key="item.en"
                class="flex items-start gap-1.5"
              >
                <span class="text-[#ebe9d3]">!</span>
                <span>{{ item[locale as 'ru' | 'en'] }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Full License Text -->
        <div class="space-y-2">
          <div class="flex items-center justify-between text-[11px] font-mono text-[#83a39a]">
            <span class="uppercase tracking-wider">
              {{ locale === 'ru' ? 'Текст лицензии' : 'License Text' }}
            </span>
            <span>SPDX: {{ activeLicenseData.spdx }}</span>
          </div>
          <pre class="p-4 bg-[#050a0a] border border-[#bee4d8]/12 text-[#c1d3cb] font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre-wrap select-all max-h-56 overflow-y-auto"><code>{{ activeLicenseData.text }}</code></pre>
        </div>
      </div>

      <!-- Footer -->
      <footer class="px-6 py-4 bg-[#0d1b1b] border-t border-[#bee4d8]/12 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <a
          :href="activeLicenseData.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-[#c1d3cb] hover:text-[#34d3aa] transition-colors"
        >
          <UIcon
            name="i-simple-icons-github"
            class="w-4 h-4"
          />
          <span>{{ locale === 'ru' ? 'Репозиторий' : 'Repository' }}</span>
          <UIcon
            name="i-lucide-arrow-up-right"
            class="w-3 h-3"
          />
        </a>

        <div class="flex items-center gap-2">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#bee4d8]/18 bg-[#070f0f] hover:border-[#34d3aa]/45 text-[#c1d3cb] hover:text-[#f0efe2] transition-colors cursor-pointer interactive-tap"
            @click="copyLicenseText"
          >
            <UIcon
              :name="copied ? 'i-lucide-check' : 'i-lucide-copy'"
              class="w-3.5 h-3.5"
              :class="copied ? 'text-[#34d3aa]' : ''"
            />
            <span>{{ copied ? (locale === 'ru' ? 'Скопировано' : 'Copied') : (locale === 'ru' ? 'Копировать' : 'Copy') }}</span>
          </button>

          <button
            type="button"
            class="px-4 py-1.5 bg-[#ebe9d3] text-[#070f0f] font-bold hover:bg-[#f6f5e6] transition-colors cursor-pointer interactive-tap cut-corner-sm"
            @click="closeLicenseModal"
          >
            {{ locale === 'ru' ? 'Закрыть' : 'Close' }}
          </button>
        </div>
      </footer>
    </div>
  </dialog>
</template>

<style scoped>
dialog:modal {
  overscroll-behavior: contain;
  transition: opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
              overlay 0.22s allow-discrete,
              display 0.22s allow-discrete;
  opacity: 0;
  transform: scale(0.97) translateY(10px);
}

dialog[open]:modal {
  opacity: 1;
  transform: scale(1) translateY(0);
}

@starting-style {
  dialog[open]:modal {
    opacity: 0;
    transform: scale(0.97) translateY(10px);
  }
}

dialog::backdrop {
  overflow: hidden;
  overscroll-behavior: contain;
  background: rgba(3, 8, 8, 0.8);
  backdrop-filter: blur(8px);
  opacity: 0;
  transition: opacity 0.22s ease-out,
              overlay 0.22s allow-discrete,
              display 0.22s allow-discrete;
}

dialog[open]::backdrop {
  opacity: 1;
}

@starting-style {
  dialog[open]::backdrop {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  dialog:modal,
  dialog::backdrop {
    transition: none !important;
    transform: none !important;
  }
}
</style>
