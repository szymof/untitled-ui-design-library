<script setup lang="ts">
import { computed, reactive } from "vue";

interface GaugeSeries {
  id: 1 | 2 | 3;
  label: string;
  radius: number;
  strokeClass: string;
  dotClass: string;
  accentClass: string;
}

const series: GaugeSeries[] = [
  {
    id: 1,
    label: "Series 1",
    radius: 104,
    strokeClass: "stroke-brand-700",
    dotClass: "bg-brand-700",
    accentClass: "accent-brand-700",
  },
  {
    id: 2,
    label: "Series 2",
    radius: 80,
    strokeClass: "stroke-brand-500",
    dotClass: "bg-brand-500",
    accentClass: "accent-brand-500",
  },
  {
    id: 3,
    label: "Series 3",
    radius: 56,
    strokeClass: "stroke-brand-400",
    dotClass: "bg-brand-400",
    accentClass: "accent-brand-400",
  },
];

const values = reactive<Record<1 | 2 | 3, number>>({
  1: 78,
  2: 68,
  3: 56,
});

const totalActiveUsers = computed(() => {
  const sum = values[1] + values[2] + values[3];
  return Math.round((sum / 300) * 1485);
});

const formattedTotal = computed(() => totalActiveUsers.value.toLocaleString("en-US"));

const svgAriaLabel = computed(() => `Activity gauge showing ${formattedTotal.value} active users`);

const applyPreset = (v1: number, v2: number, v3: number) => {
  values[1] = v1;
  values[2] = v2;
  values[3] = v3;
};
</script>

<template>
  <div class="p-8 rounded-xl bg-neutral-50 border border-neutral-200 flex flex-wrap items-center gap-12">
    <div class="relative shrink-0" style="width: 240px; height: 240px">
      <svg viewBox="0 0 240 240" class="size-full" role="img" :aria-label="svgAriaLabel">
        <template v-for="ring in series" :key="ring.id">
          <circle
            cx="120"
            cy="120"
            :r="ring.radius"
            fill="none"
            class="stroke-neutral-100"
            stroke-width="16"
          />
          <circle
            cx="120"
            cy="120"
            :r="ring.radius"
            fill="none"
            :class="[ring.strokeClass, 'transition-all duration-200']"
            stroke-width="16"
            stroke-linecap="round"
            pathLength="100"
            :stroke-dasharray="`${values[ring.id]} 100`"
            transform="rotate(-90 120 120)"
          />
        </template>
      </svg>
      <div class="inset-0 absolute flex flex-col items-center justify-center pointer-events-none">
        <span class="text-neutral-600 font-medium text-sm leading-5">Active users</span>
        <span class="text-neutral-900 font-semibold text-3xl leading-9 tabular-nums">{{ formattedTotal }}</span>
      </div>
    </div>

    <div class="flex-1 min-w-[280px] max-w-md flex flex-col gap-5">
      <label v-for="ring in series" :key="`ctrl-${ring.id}`" class="flex flex-col gap-1.5">
        <div class="flex items-center justify-between text-sm">
          <span class="inline-flex items-center gap-2 font-medium text-neutral-700">
            <span :class="['size-2 rounded-full border border-black/10', ring.dotClass]" aria-hidden="true" />
            {{ ring.label }}
          </span>
          <span class="font-semibold text-neutral-900 tabular-nums">{{ values[ring.id] }}%</span>
        </div>
        <input
          v-model.number="values[ring.id]"
          type="range"
          min="5"
          max="100"
          :class="[
            'w-full cursor-pointer rounded focus-visible:outline-none focus-visible:focus-ring',
            ring.accentClass,
          ]"
        />
      </label>

      <div class="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          class="btn btn-xs btn-secondary focus-visible:outline-none focus-visible:focus-ring"
          @click="applyPreset(78, 68, 56)"
        >
          Reset (1,000)
        </button>
        <button
          type="button"
          class="btn btn-xs btn-secondary focus-visible:outline-none focus-visible:focus-ring"
          @click="applyPreset(100, 100, 100)"
        >
          Goal met (100%)
        </button>
      </div>
    </div>
  </div>
</template>
