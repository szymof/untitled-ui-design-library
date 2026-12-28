<script setup lang="ts">
import { computed, ref } from "vue";

export interface Props {
  min?: number;
  max?: number;
  initialMin?: number;
  initialMax?: number;
  showLabels?: boolean;
  label?: string;
}

const props = withDefaults(defineProps<Props>(), {
  min: 0,
  max: 100,
  initialMin: 25,
  initialMax: 75,
  showLabels: true,
  label: "Zakres",
});

const minVal = ref(props.initialMin);
const maxVal = ref(props.initialMax);

const leftPct = computed(() => ((minVal.value - props.min) / (props.max - props.min)) * 100);
const widthPct = computed(() => ((maxVal.value - minVal.value) / (props.max - props.min)) * 100);

function onMinInput(e: Event) {
  const val = Number((e.target as HTMLInputElement).value);
  minVal.value = Math.min(val, maxVal.value - 1);
}

function onMaxInput(e: Event) {
  const val = Number((e.target as HTMLInputElement).value);
  maxVal.value = Math.max(val, minVal.value + 1);
}
</script>

<template>
  <div class="w-full" role="group" :aria-label="label">
    <div class="px-3 py-2">
      <div class="slider-track">
        <div class="slider-fill" :style="{ left: `${leftPct}%`, width: `${widthPct}%` }" />
        <input
          type="range"
          :min="min"
          :max="max"
          :value="minVal"
          aria-label="Wartość minimalna"
          class="slider-native"
          @input="onMinInput"
        />
        <input
          type="range"
          :min="min"
          :max="max"
          :value="maxVal"
          aria-label="Wartość maksymalna"
          class="slider-native"
          @input="onMaxInput"
        />
      </div>

      <div v-if="showLabels" class="relative h-5 mt-3">
        <span
          class="absolute -translate-x-1/2 text-xs font-medium text-neutral-700 tabular-nums"
          :style="{ left: `${leftPct}%` }"
        >
          {{ minVal }}%
        </span>
        <span
          class="absolute -translate-x-1/2 text-xs font-medium text-neutral-700 tabular-nums"
          :style="{ left: `${leftPct + widthPct}%` }"
        >
          {{ maxVal }}%
        </span>
      </div>
    </div>
  </div>
</template>
