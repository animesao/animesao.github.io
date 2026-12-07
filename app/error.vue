<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{
  error: NuxtError
}>()

const { locale } = useI18n()

function handleError() {
  clearError({ redirect: locale.value === 'en' ? '/en' : '/' })
}
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-[#070f0f] px-4 text-[#f0efe2] selection:bg-[#34d3aa]/30 relative overflow-hidden animate-reveal">
    <div
      class="absolute inset-0 bg-clinic-grid opacity-70 pointer-events-none"
      aria-hidden="true"
    />
    <div
      class="absolute inset-x-0 top-0 h-96 bg-clinic-mist pointer-events-none"
      aria-hidden="true"
    />

    <div class="relative z-10 max-w-lg w-full border border-[#bee4d8]/18 bg-[#0c1717] hud-corners p-8 sm:p-10 text-center space-y-6">
      <div class="inline-flex items-center gap-2 px-3 py-1 border border-[#e05a47]/35 bg-[#e05a47]/10 text-[#e05a47] font-mono text-xs tracking-wider uppercase">
        <TacticalCross
          tone="signal"
          :size="10"
        />
        <span>HTTP {{ error.statusCode || 404 }} // ROUTE ANOMALY</span>
      </div>

      <h1 class="text-6xl sm:text-7xl font-display font-bold tracking-tight text-[#ebe9d3]">
        {{ error.statusCode || 404 }}
      </h1>

      <p class="text-sm sm:text-base text-[#c1d3cb] leading-relaxed">
        {{ locale === 'ru'
          ? 'Запрошенная страница не существует, была перемещена или удалена из адресного пространства.'
          : 'The requested route does not exist or has been shifted in address space.'
        }}
      </p>

      <div class="pt-2">
        <button
          type="button"
          class="inline-flex items-center gap-2 px-6 py-3 bg-[#ebe9d3] text-[#070f0f] font-mono text-xs font-bold hover:bg-[#f6f5e6] transition-colors cut-corner-sm cursor-pointer"
          @click="handleError"
        >
          <UIcon
            name="i-lucide-arrow-left"
            class="w-4 h-4"
          />
          <span>{{ locale === 'ru' ? 'Вернуться на главную' : 'Return Home' }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
