<script setup lang="ts">
interface Mote {
  id: number
  kind: 'cross' | 'dot'
  left: string
  top: string
  size: number
  tone: 'mint' | 'cream' | 'signal'
  duration: string
  delay: string
  dx: string
  opacity: number
}

// Deterministic positions so SSR & client hydration match cleanly
const motes: Mote[] = [
  { id: 1, kind: 'cross', left: '7%', top: '26%', size: 10, tone: 'mint', duration: '19s', delay: '-4s', dx: '18px', opacity: 0.2 },
  { id: 2, kind: 'dot', left: '16%', top: '68%', size: 4, tone: 'cream', duration: '15s', delay: '-9s', dx: '-14px', opacity: 0.26 },
  { id: 3, kind: 'cross', left: '29%', top: '42%', size: 8, tone: 'cream', duration: '22s', delay: '-2s', dx: '22px', opacity: 0.14 },
  { id: 4, kind: 'dot', left: '43%', top: '82%', size: 3, tone: 'mint', duration: '17s', delay: '-11s', dx: '-10px', opacity: 0.28 },
  { id: 5, kind: 'cross', left: '58%', top: '20%', size: 9, tone: 'mint', duration: '21s', delay: '-7s', dx: '-18px', opacity: 0.16 },
  { id: 6, kind: 'dot', left: '71%', top: '58%', size: 4, tone: 'signal', duration: '18s', delay: '-3s', dx: '14px', opacity: 0.22 },
  { id: 7, kind: 'cross', left: '84%', top: '34%', size: 11, tone: 'cream', duration: '24s', delay: '-14s', dx: '-20px', opacity: 0.16 },
  { id: 8, kind: 'dot', left: '92%', top: '76%', size: 3, tone: 'mint', duration: '16s', delay: '-6s', dx: '-12px', opacity: 0.26 },
  { id: 9, kind: 'dot', left: '64%', top: '88%', size: 4, tone: 'cream', duration: '20s', delay: '-12s', dx: '16px', opacity: 0.2 },
  { id: 10, kind: 'cross', left: '12%', top: '90%', size: 8, tone: 'signal', duration: '23s', delay: '-16s', dx: '15px', opacity: 0.14 }
]

const dotColor = {
  mint: 'bg-[#34d3aa]',
  cream: 'bg-[#ebe9d3]',
  signal: 'bg-[#e05a47]'
}
</script>

<template>
  <div
    class="fixed inset-0 pointer-events-none overflow-hidden z-0"
    aria-hidden="true"
  >
    <!-- Crisp 40px technical grid -->
    <div class="absolute inset-0 bg-clinic-grid opacity-85" />

    <!-- Top clinical-teal lab mist -->
    <div class="absolute inset-x-0 top-0 h-[560px] bg-clinic-mist animate-mist" />

    <!-- Secondary deep lower-left ambient glow -->
    <div class="absolute -bottom-32 -left-32 w-[480px] h-[480px] rounded-full bg-[#194c44]/15 blur-3xl animate-aura" />

    <!-- Drifting atmospheric micro-crosses & dust motes -->
    <div
      v-for="mote in motes"
      :key="mote.id"
      class="absolute animate-mote"
      :style="{
        'left': mote.left,
        'top': mote.top,
        '--mote-duration': mote.duration,
        '--mote-delay': mote.delay,
        '--mote-dx': mote.dx,
        '--mote-opacity': String(mote.opacity)
      }"
    >
      <TacticalCross
        v-if="mote.kind === 'cross'"
        :tone="mote.tone"
        :size="mote.size"
      />
      <span
        v-else
        class="block rotate-45"
        :class="dotColor[mote.tone]"
        :style="{ width: `${mote.size}px`, height: `${mote.size}px` }"
      />
    </div>
  </div>
</template>
