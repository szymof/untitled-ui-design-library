<script setup lang="ts">
import { computed, ref, watch } from "vue";

export interface Props {
  min?: number;
  max?: number;
  step?: number;
  initialMin?: number;
  initialMax?: number;
  showLabels?: boolean;
  showSummary?: boolean;
  showReset?: boolean;
  unit?: string;
  label?: string;
  description?: string;
  minAriaLabel?: string;
  maxAriaLabel?: string;
}

const props = withDefaults(defineProps<Props>(), {
  min: 0,
  max: 100,
  step: 1,
  initialMin: 25,
  initialMax: 75,
  showLabels: true,
  showSummary: true,
  showReset: false,
  unit: "%",
  label: "Range",
  description: "",
  minAriaLabel: "Minimum value",
  maxAriaLabel: "Maximum value",
});

const emit = defineEmits<{
  (e: "change", value: [number, number]): void;
}>();

function clamp(val: number, lo: number, hi: number): number {
  return Math.min(Math.max(val, lo), hi);
}

function getInitialRange(): { start: number; end: number } {
  const start = clamp(props.initialMin, props.min, props.max);
  const end = clamp(props.initialMax, start, props.max);
  return { start, end };
}

const initial = getInitialRange();
const minVal = ref(initial.start);
const maxVal = ref(initial.end);

watch(
  () => [props.initialMin, props.initialMax, props.min, props.max],
  () => {
    const next = getInitialRange();
    minVal.value = next.start;
    maxVal.value = next.end;
  },
);

const span = computed(() => {
  const diff = props.max - props.min;
  return diff > 0 ? diff : 1;
});

const leftPct = computed(() => ((minVal.value - props.min) / span.value) * 100);
const rightPct = computed(() => ((maxVal.value - props.min) / span.value) * 100);
const widthPct = computed(() => ((maxVal.value - minVal.value) / span.value) * 100);

const minOnTop = computed(() => {
  if (minVal.value === maxVal.value) {
    return leftPct.value >= 50;
  }
  return leftPct.value > 80;
});

const minZIndex = computed(() => (minOnTop.value ? 3 : 2));
const maxZIndex = computed(() => (minOnTop.value ? 2 : 3));

const summaryText = computed(() => `${minVal.value}${props.unit} – ${maxVal.value}${props.unit}`);

const isDirty = computed(() => {
  const base = getInitialRange();
  return minVal.value !== base.start || maxVal.value !== base.end;
});

function onMinInput(e: Event) {
  const el = e.target as HTMLInputElement;
  const val = clamp(Number(el.value), props.min, props.max);
  minVal.value = Math.min(val, maxVal.value);
  if (val > maxVal.value) {
    el.value = String(minVal.value);
  }
  emit("change", [minVal.value, maxVal.value]);
}

function onMaxInput(e: Event) {
  const el = e.target as HTMLInputElement;
  const val = clamp(Number(el.value), props.min, props.max);
  maxVal.value = Math.max(val, minVal.value);
  if (val < minVal.value) {
    el.value = String(maxVal.value);
  }
  emit("change", [minVal.value, maxVal.value]);
}

function reset() {
  const next = getInitialRange();
  minVal.value = next.start;
  maxVal.value = next.end;
  emit("change", [minVal.value, maxVal.value]);
}
</script>

<template>
  <div class="w-full min-w-0 flex flex-col gap-3" role="group" :aria-label="label">
    <div
      v-if="showSummary || showReset || description"
      class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2"
    >
      <span class="text-xs font-medium text-neutral-500">
        {{ description || label }}
      </span>

      <div class="flex items-center gap-3">
        <span v-if="showSummary" class="text-sm font-semibold text-neutral-900 tabular-nums whitespace-nowrap">
          {{ summaryText }}
        </span>
        <button
          v-if="showReset"
          type="button"
          class="btn btn-secondary btn-sm whitespace-nowrap"
          :disabled="!isDirty"
          @click="reset"
        >
          Reset
        </button>
      </div>
    </div>

    <div class="px-4 py-2">
      <div class="slider-track">
        <div class="slider-fill" :style="{ left: `${leftPct}%`, width: `${widthPct}%` }" />
        <input
          type="range"
          :min="min"
          :max="max"
          :step="step"
          :value="minVal"
          :aria-label="minAriaLabel"
          :aria-valuemin="min"
          :aria-valuemax="maxVal"
          :aria-valuetext="`${minVal}${unit}`"
          :style="{ zIndex: minZIndex }"
          class="slider-native"
          @input="onMinInput"
        />
        <input
          type="range"
          :min="min"
          :max="max"
          :step="step"
          :value="maxVal"
          :aria-label="maxAriaLabel"
          :aria-valuemin="minVal"
          :aria-valuemax="max"
          :aria-valuetext="`${maxVal}${unit}`"
          :style="{ zIndex: maxZIndex }"
          class="slider-native"
          @input="onMaxInput"
        />
      </div>

      <div v-if="showLabels" class="relative h-5 mt-3">
        <span
          class="absolute -translate-x-1/2 text-xs font-medium text-neutral-700 tabular-nums whitespace-nowrap"
          :style="{ left: `${leftPct}%` }"
        >
          {{ minVal }}{{ unit }}
        </span>
        <span
          v-if="minVal !== maxVal"
          class="absolute -translate-x-1/2 text-xs font-medium text-neutral-700 tabular-nums whitespace-nowrap"
          :style="{ left: `${rightPct}%` }"
        >
          {{ maxVal }}{{ unit }}
        </span>
      </div>
    </div>
  </div>
</template>
