<script setup lang="ts">
import { computed, ref } from "vue";

interface PieSegment {
  label: string;
  pct: number;
  strokeClass: string;
  dotClass: string;
  dash: string;
  offset: number;
}

const rawSeries = [
  { label: "Series 1", pct: 20, strokeClass: "stroke-brand-600", dotClass: "bg-brand-600" },
  { label: "Series 2", pct: 25, strokeClass: "stroke-brand-500", dotClass: "bg-brand-500" },
  { label: "Series 3", pct: 15, strokeClass: "stroke-brand-400", dotClass: "bg-brand-400" },
  { label: "Series 4", pct: 12, strokeClass: "stroke-brand-300", dotClass: "bg-brand-300" },
  { label: "Series 5", pct: 18, strokeClass: "stroke-brand-200", dotClass: "bg-brand-200" },
  { label: "Series 6", pct: 10, strokeClass: "stroke-neutral-200", dotClass: "bg-neutral-200" },
];

const segments: PieSegment[] = rawSeries.map((item, idx) => {
  const offset = rawSeries.slice(0, idx).reduce((sum, s) => sum + s.pct, 0);
  return {
    ...item,
    dash: `${item.pct} 100`,
    offset: -offset,
  };
});

const selectedIdx = ref<number | null>(null);
const focusedIdx = ref<number | null>(null);

const selectedSegment = computed(() =>
  selectedIdx.value !== null ? segments[selectedIdx.value] : null
);

const centerName = computed(() => selectedSegment.value?.label ?? "Total");
const centerPct = computed(() => (selectedSegment.value ? `${selectedSegment.value.pct}%` : "100%"));

const toggleSegment = (idx: number) => {
  selectedIdx.value = selectedIdx.value === idx ? null : idx;
};

const clearSelection = () => {
  selectedIdx.value = null;
};

const handleSliceKeydown = (idx: number, event: KeyboardEvent) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    toggleSegment(idx);
  }
};
</script>

<template>
  <div class="p-8 rounded-xl bg-neutral-50 border border-neutral-200 flex flex-wrap items-center gap-12">
    <div class="relative shrink-0" style="width: 240px; height: 240px">
      <svg viewBox="0 0 100 100" class="size-full overflow-visible" role="img" aria-label="Donut chart showing 6 data series">
        <circle
          v-for="(seg, idx) in segments"
          :key="seg.label"
          cx="50"
          cy="50"
          r="37.5"
          fill="none"
          stroke-width="25"
          pathLength="100"
          :stroke-dasharray="seg.dash"
          :stroke-dashoffset="seg.offset"
          transform="rotate(-90 50 50)"
          tabindex="0"
          role="button"
          :aria-label="`${seg.label}: ${seg.pct}%`"
          :aria-pressed="selectedIdx === idx"
          :class="[
            seg.strokeClass,
            'transition-opacity duration-150 cursor-pointer focus-visible:outline-none',
            selectedIdx !== null && selectedIdx !== idx && 'opacity-30',
          ]"
          @click="toggleSegment(idx)"
          @keydown="handleSliceKeydown(idx, $event)"
          @focus="focusedIdx = idx"
          @blur="focusedIdx === idx && (focusedIdx = null)"
        />
        <!-- Crisp SVG keyboard focus ring synchronized with the focused slice -->
        <circle
          v-if="focusedIdx !== null"
          cx="50"
          cy="50"
          r="50"
          fill="none"
          stroke-width="2"
          pathLength="100"
          :stroke-dasharray="segments[focusedIdx].dash"
          :stroke-dashoffset="segments[focusedIdx].offset"
          transform="rotate(-90 50 50)"
          class="stroke-brand-500 pointer-events-none"
          aria-hidden="true"
        />
      </svg>
      <div class="inset-0 absolute flex flex-col items-center justify-center pointer-events-none">
        <span class="text-xs font-medium text-neutral-500">{{ centerName }}</span>
        <span class="text-xl font-semibold text-neutral-900 tabular-nums">{{ centerPct }}</span>
      </div>
    </div>

    <div class="flex flex-col gap-3">
      <div class="grid grid-cols-2 gap-2.5 min-w-[300px]" role="group" aria-label="Isolate donut chart series">
        <button
          v-for="(seg, idx) in segments"
          :key="`btn-${seg.label}`"
          type="button"
          :aria-pressed="selectedIdx === idx"
          :class="[
            'inline-flex items-center justify-between gap-4 px-3 py-1.5 rounded-lg border text-sm text-neutral-700 hover:bg-neutral-100 transition cursor-pointer focus-visible:outline-none focus-visible:focus-ring',
            selectedIdx === idx
              ? 'border-brand-500 bg-brand-50'
              : 'border-neutral-200 bg-white',
          ]"
          @click="toggleSegment(idx)"
        >
          <span class="inline-flex items-center gap-2">
            <span :class="['size-2.5 rounded-full border border-black/10', seg.dotClass]" aria-hidden="true" />
            {{ seg.label }}
          </span>
          <span class="font-semibold text-neutral-900 tabular-nums">{{ seg.pct }}%</span>
        </button>
      </div>

      <button
        type="button"
        :class="[
          'btn btn-xs btn-secondary self-start focus-visible:outline-none focus-visible:focus-ring',
          selectedIdx === null && 'hidden',
        ]"
        @click="clearSelection"
      >
        Clear selection
      </button>
    </div>
  </div>
</template>
