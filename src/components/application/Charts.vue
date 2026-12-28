<script setup lang="ts">
import { ref } from "vue";

export interface Props {
  type?: "line-bar" | "gauge" | "pie";
}

withDefaults(defineProps<Props>(), {
  type: "line-bar",
});

const range = ref<"12m" | "30d" | "7d">("12m");
const barsByRange: Record<"12m" | "30d" | "7d", { label: string; a: number; b: number; c: number }[]> = {
  "12m": [
    { label: "Jan", a: 28, b: 30, c: 18 },
    { label: "Feb", a: 34, b: 28, c: 22 },
    { label: "Mar", a: 24, b: 24, c: 18 },
    { label: "Apr", a: 30, b: 26, c: 16 },
    { label: "May", a: 24, b: 22, c: 16 },
    { label: "Jun", a: 34, b: 32, c: 20 },
    { label: "Jul", a: 26, b: 28, c: 18 },
    { label: "Aug", a: 28, b: 26, c: 18 },
    { label: "Sep", a: 26, b: 26, c: 16 },
    { label: "Oct", a: 30, b: 28, c: 18 },
    { label: "Nov", a: 36, b: 28, c: 18 },
    { label: "Dec", a: 28, b: 26, c: 18 },
  ],
  "30d": [
    { label: "W1", a: 32, b: 24, c: 14 },
    { label: "W2", a: 28, b: 30, c: 18 },
    { label: "W3", a: 36, b: 26, c: 20 },
    { label: "W4", a: 30, b: 28, c: 16 },
  ],
  "7d": [
    { label: "Mon", a: 26, b: 22, c: 14 },
    { label: "Tue", a: 32, b: 26, c: 16 },
    { label: "Wed", a: 38, b: 28, c: 18 },
    { label: "Thu", a: 30, b: 24, c: 14 },
    { label: "Fri", a: 34, b: 30, c: 20 },
    { label: "Sat", a: 20, b: 18, c: 12 },
    { label: "Sun", a: 22, b: 16, c: 10 },
  ],
};
const pieHover = ref<number | null>(null);
const pieSeries = [
  { label: "Series 1", pct: 32, color: "var(--color-brand-600)", dot: "bg-brand-600" },
  { label: "Series 2", pct: 22, color: "var(--color-brand-500)", dot: "bg-brand-500" },
  { label: "Series 3", pct: 18, color: "var(--color-brand-400)", dot: "bg-brand-400" },
  { label: "Series 4", pct: 12, color: "var(--color-brand-300)", dot: "bg-brand-300" },
  { label: "Series 5", pct: 10, color: "var(--color-brand-200)", dot: "bg-brand-200" },
  { label: "Series 6", pct: 6, color: "var(--color-neutral-200)", dot: "bg-neutral-200" },
];
const pieCirc = 2 * Math.PI * 64;
const pieSegments = pieSeries.map((s, idx) => {
  const offset = pieSeries.slice(0, idx).reduce((acc, item) => acc + (item.pct / 100) * pieCirc, 0);
  return {
    ...s,
    dash: `${(s.pct / 100) * pieCirc} ${pieCirc}`,
    offset: -offset,
  };
});
</script>

<template>
  <div class="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 class="text-md font-semibold text-neutral-900">
          {{ type === 'gauge' ? 'Activity gauge' : type === 'pie' ? 'Traffic breakdown' : 'Active users' }}
        </h3>
        <p class="body-xs text-neutral-600">Zakres: {{ range }}</p>
      </div>
      <div class="btn-group btn-group-sm" role="group" aria-label="Zakres wykresu">
        <button
          v-for="r in (['12m', '30d', '7d'] as const)"
          :key="r"
          type="button"
          :class="['btn-group-item', range === r && 'is-active']"
          :aria-pressed="range === r"
          @click="range = r"
        >
          {{ r }}
        </button>
      </div>
    </div>

    <div v-if="type === 'line-bar'" class="w-full space-y-3">
      <div class="flex items-center justify-end gap-4">
        <span class="inline-flex items-center gap-1.5 text-xs text-neutral-600"><span class="size-2 rounded-full bg-brand-700" />Series 1</span>
        <span class="inline-flex items-center gap-1.5 text-xs text-neutral-600"><span class="size-2 rounded-full bg-brand-500" />Series 2</span>
        <span class="inline-flex items-center gap-1.5 text-xs text-neutral-600"><span class="size-2 rounded-full bg-neutral-200" />Series 3</span>
      </div>
      <div class="flex flex-col w-full">
        <div class="relative h-48 flex flex-col justify-between">
          <div class="w-full border-t border-neutral-100" />
          <div class="w-full border-t border-neutral-100" />
          <div class="w-full border-t border-neutral-100" />
          <div class="w-full border-t border-neutral-100" />
          <div class="w-full border-t border-neutral-100" />
          <div class="w-full border-t border-neutral-200" />
          <div class="absolute inset-0 px-3 flex items-end justify-between gap-2" role="img" aria-label="Wykres słupkowy aktywnych użytkowników">
            <div
              v-for="bar in barsByRange[range]"
              :key="bar.label"
              class="w-6 sm:w-8 h-full flex flex-col justify-end items-stretch"
            >
              <div class="w-full bg-neutral-100 rounded-t-sm transition-all" :style="{ height: `${bar.c}%` }" />
              <div class="w-full bg-brand-500 transition-all" :style="{ height: `${bar.b}%` }" />
              <div class="w-full bg-brand-700 transition-all" :style="{ height: `${bar.a}%` }" />
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between px-3 pt-2">
          <span v-for="bar in barsByRange[range]" :key="bar.label" class="w-6 sm:w-8 text-center text-xs text-neutral-600">
            {{ bar.label }}
          </span>
        </div>
      </div>
    </div>

    <div v-else-if="type === 'gauge'" class="flex flex-wrap items-center justify-center gap-8 py-4">
      <svg width="220" height="220" viewBox="0 0 220 220" role="img" aria-label="Wskaźnik aktywności 3 pierścienie">
        <circle cx="110" cy="110" r="92" fill="none" stroke="var(--color-neutral-100)" stroke-width="14" />
        <circle cx="110" cy="110" r="92" fill="none" stroke="var(--color-brand-700)" stroke-width="14" stroke-linecap="round" stroke-dasharray="578" stroke-dashoffset="115" transform="rotate(-90 110 110)" />
        <circle cx="110" cy="110" r="72" fill="none" stroke="var(--color-neutral-100)" stroke-width="14" />
        <circle cx="110" cy="110" r="72" fill="none" stroke="var(--color-brand-500)" stroke-width="14" stroke-linecap="round" stroke-dasharray="452" stroke-dashoffset="150" transform="rotate(-90 110 110)" />
        <circle cx="110" cy="110" r="52" fill="none" stroke="var(--color-neutral-100)" stroke-width="14" />
        <circle cx="110" cy="110" r="52" fill="none" stroke="var(--color-brand-400)" stroke-width="14" stroke-linecap="round" stroke-dasharray="327" stroke-dashoffset="160" transform="rotate(-90 110 110)" />
        <text x="110" y="103" text-anchor="middle" fill="var(--color-neutral-500)" font-size="11" font-weight="500">
          Active users
        </text>
        <text x="110" y="124" text-anchor="middle" fill="var(--color-neutral-900)" font-size="22" font-weight="600">
          1,000
        </text>
      </svg>
      <ul class="space-y-2 body-sm text-neutral-700">
        <li class="flex items-center gap-2"><span class="size-2.5 rounded-full bg-brand-700" /> Series 1 (80%)</li>
        <li class="flex items-center gap-2"><span class="size-2.5 rounded-full bg-brand-500" /> Series 2 (67%)</li>
        <li class="flex items-center gap-2"><span class="size-2.5 rounded-full bg-brand-400" /> Series 3 (51%)</li>
      </ul>
    </div>

    <div v-else class="flex flex-wrap items-center justify-center gap-8 py-4">
      <svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="Wykres kołowy 6-segmentowy">
        <circle
          v-for="(seg, idx) in pieSegments"
          :key="seg.label"
          cx="90"
          cy="90"
          r="64"
          fill="none"
          :stroke="seg.color"
          stroke-width="28"
          :stroke-dasharray="seg.dash"
          :stroke-dashoffset="seg.offset"
          :opacity="pieHover === null || pieHover === idx ? 1 : 0.35"
          transform="rotate(-90 90 90)"
          class="transition-opacity cursor-pointer"
          @mouseenter="pieHover = idx"
          @mouseleave="pieHover = null"
        />
      </svg>
      <ul class="space-y-1.5 body-sm text-neutral-700">
        <li
          v-for="(seg, idx) in pieSegments"
          :key="seg.label"
          :class="['flex items-center gap-2 cursor-pointer rounded px-1.5 py-0.5 transition-colors', pieHover === idx && 'bg-neutral-50 font-semibold']"
          @mouseenter="pieHover = idx"
          @mouseleave="pieHover = null"
        >
          <span :class="['size-2.5 rounded-full', seg.dot]" />
          <span>{{ seg.label }} ({{ seg.pct }}%)</span>
        </li>
      </ul>
    </div>
  </div>
</template>
