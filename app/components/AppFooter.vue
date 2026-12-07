<script setup lang="ts">
import { getPrimaryChannelLinks, getProjectRepoLinks } from '~/data/links'
import { useLicenseModal } from '~/composables/useLicenseModal'

const { locale, t } = useI18n()
const localePath = useLocalePath()
const { openLicenseModal } = useLicenseModal()

const primaryChannels = computed(() => getPrimaryChannelLinks())
const repoLinks = computed(() => getProjectRepoLinks())
const currentYear = new Date().getFullYear()

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="relative z-10 border-t border-[#bee4d8]/12 bg-[#050b0b] text-[#83a39a]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#bee4d8]/10">
        <!-- Brand column -->
        <div class="md:col-span-5 space-y-4">
          <AppLogo />
          <p class="text-sm text-[#c1d3cb]/85 leading-relaxed max-w-md">
            {{ locale === 'ru'
              ? 'Независимый open-source разработчик, автор экосистемы Cardinal и любитель аниме. Системный Go, Nuxt 4 и AI-assisted разработка с Arena.ai.'
              : 'Independent open-source developer, creator of the Cardinal ecosystem, and anime enthusiast. Systems Go, Nuxt 4, and AI-assisted dev with Arena.ai.'
            }}
          </p>
          <div class="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              class="inline-flex items-center gap-2 px-3 py-1.5 border border-[#bee4d8]/15 bg-[#0c1717] hover:border-[#34d3aa]/50 text-[#c1d3cb] hover:text-[#34d3aa] font-mono text-[11px] transition-colors cursor-pointer interactive-tap"
              @click="openLicenseModal('website')"
            >
              <UIcon
                name="i-lucide-scale"
                class="w-3.5 h-3.5 text-[#34d3aa]"
              />
              <span>{{ locale === 'ru' ? 'Лицензия: MIT' : 'License: MIT' }}</span>
            </button>
            <span class="font-mono text-[11px] text-[#83a39a]">
              RU / EN · SSG
            </span>
          </div>
        </div>

        <!-- Navigation -->
        <div class="md:col-span-2 space-y-3">
          <h2 class="text-[11px] font-mono font-semibold text-[#f0efe2] uppercase tracking-[0.16em] flex items-center gap-2">
            <TacticalCross
              tone="mint"
              :size="10"
            />
            <span>{{ locale === 'ru' ? 'Разделы' : 'Pages' }}</span>
          </h2>
          <ul class="space-y-2 text-xs font-mono">
            <li>
              <NuxtLink
                :to="localePath('/')"
                class="hover:text-[#34d3aa] transition-colors"
              >
                {{ t('nav.home') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/projects')"
                class="hover:text-[#34d3aa] transition-colors"
              >
                {{ t('nav.projects') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/stack')"
                class="hover:text-[#34d3aa] transition-colors"
              >
                {{ t('nav.stack') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/notes')"
                class="hover:text-[#34d3aa] transition-colors"
              >
                {{ t('nav.notes') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/about')"
                class="hover:text-[#34d3aa] transition-colors"
              >
                {{ t('nav.about') }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Repositories -->
        <div class="md:col-span-2 space-y-3">
          <h2 class="text-[11px] font-mono font-semibold text-[#f0efe2] uppercase tracking-[0.16em] flex items-center gap-2">
            <TacticalCross
              tone="cream"
              :size="10"
            />
            <span>Cardinal</span>
          </h2>
          <ul class="space-y-2 text-xs font-mono">
            <li
              v-for="repo in repoLinks"
              :key="repo.id"
            >
              <a
                :href="repo.url"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[#f0efe2] transition-colors inline-flex items-center gap-1.5"
              >
                <span>{{ repo.label[locale as 'ru' | 'en'] }}</span>
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="w-3 h-3 opacity-60"
                />
              </a>
            </li>
          </ul>
        </div>

        <!-- Primary Channels -->
        <div class="md:col-span-3 space-y-3">
          <h2 class="text-[11px] font-mono font-semibold text-[#f0efe2] uppercase tracking-[0.16em] flex items-center gap-2">
            <TacticalCross
              tone="signal"
              :size="10"
            />
            <span>{{ locale === 'ru' ? 'Каналы' : 'Channels' }}</span>
          </h2>
          <ul class="space-y-2 text-xs font-mono">
            <li
              v-for="link in primaryChannels"
              :key="link.id"
            >
              <a
                :href="link.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 hover:text-[#34d3aa] transition-colors"
              >
                <UIcon
                  :name="link.icon"
                  class="w-3.5 h-3.5 text-[#34d3aa]/80"
                />
                <span>{{ link.label[locale as 'ru' | 'en'] }}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
        <div class="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-[#83a39a]">
          <span class="text-[#c1d3cb]">© {{ currentYear }} animesao</span>
          <span class="text-[#bee4d8]/25">·</span>
          <span>{{ t('footer.builtWith') }}</span>
          <span class="text-[#bee4d8]/25">·</span>
          <span class="text-[#83a39a]/80 tracking-widest">アニメサオ // 2026</span>
        </div>

        <button
          type="button"
          class="inline-flex items-center gap-2 px-3 py-1.5 border border-[#bee4d8]/15 bg-[#0c1717] hover:border-[#34d3aa]/50 hover:text-[#34d3aa] text-[#c1d3cb] transition-colors cursor-pointer interactive-tap"
          @click="scrollToTop"
        >
          <span>{{ locale === 'ru' ? 'Наверх' : 'Top' }}</span>
          <UIcon
            name="i-lucide-arrow-up"
            class="w-3.5 h-3.5"
          />
        </button>
      </div>
    </div>
  </footer>
</template>
