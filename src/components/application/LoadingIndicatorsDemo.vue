<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";

type Variant = "line" | "circle" | "dots";
type Size = "sm" | "md" | "lg" | "xl";

interface SizeSpec {
  sizeCls: string;
  box: number;
  r: number;
  stroke: number;
  textCls: string;
  gapCls: string;
}

const SIZE_SPECS: Record<Size, SizeSpec> = {
  sm: {
    sizeCls: "size-8",
    box: 32,
    r: 14,
    stroke: 4,
    textCls: "text-sm font-medium leading-5",
    gapCls: "gap-4",
  },
  md: {
    sizeCls: "size-12",
    box: 48,
    r: 21,
    stroke: 6,
    textCls: "text-sm font-medium leading-5",
    gapCls: "gap-4",
  },
  lg: {
    sizeCls: "size-14",
    box: 56,
    r: 25,
    stroke: 6,
    textCls: "text-lg font-medium leading-7",
    gapCls: "gap-4",
  },
  xl: {
    sizeCls: "size-16",
    box: 64,
    r: 28,
    stroke: 8,
    textCls: "text-lg font-medium leading-7",
    gapCls: "gap-5",
  },
};

const VARIANT_OPTIONS: ReadonlyArray<{ value: Variant; label: string }> = [
  { value: "line", label: "Line simple" },
  { value: "circle", label: "Circle" },
  { value: "dots", label: "Dot circle" },
];

const SIZE_OPTIONS: ReadonlyArray<Size> = ["sm", "md", "lg", "xl"];

const DOT_POSITIONS: ReadonlyArray<readonly [number, number]> = [
  [32, 6],
  [45, 9.48],
  [54.52, 19],
  [58, 32],
  [54.52, 45],
  [45, 54.52],
  [32, 58],
  [19, 54.52],
  [9.48, 45],
  [6, 32],
  [9.48, 19],
  [19, 9.48],
];

const variant = ref<Variant>("line");
const size = ref<Size>("md");
const showLabel = ref(true);
const isPaused = ref(false);
const isDone = ref(false);
const isSimulating = ref(false);
const isSaving = ref(false);

let simulateTimer: ReturnType<typeof setTimeout> | null = null;
let saveTimer: ReturnType<typeof setTimeout> | null = null;

const spec = computed(() => SIZE_SPECS[size.value]);
const center = computed(() => spec.value.box / 2);

const statusText = computed(() => {
  if (isDone.value) return "Submitted";
  return isPaused.value ? "Paused" : "Submitting...";
});

function setVariant(next: Variant) {
  variant.value = next;
  isDone.value = false;
}

function setSize(next: Size) {
  size.value = next;
  isDone.value = false;
}

function toggleLabel() {
  showLabel.value = !showLabel.value;
}

function togglePause() {
  isPaused.value = !isPaused.value;
  isDone.value = false;
}

function simulateLoad() {
  if (isSimulating.value) return;
  if (simulateTimer) {
    clearTimeout(simulateTimer);
    simulateTimer = null;
  }
  isDone.value = false;
  isPaused.value = false;
  isSimulating.value = true;

  simulateTimer = setTimeout(() => {
    isDone.value = true;
    isSimulating.value = false;
    simulateTimer = null;
  }, 2000);
}

function saveChanges() {
  if (isSaving.value) return;
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  isSaving.value = true;

  saveTimer = setTimeout(() => {
    isSaving.value = false;
    saveTimer = null;
  }, 1500);
}

onBeforeUnmount(() => {
  if (simulateTimer) {
    clearTimeout(simulateTimer);
    simulateTimer = null;
  }
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
});
</script>

<template>
  <div class="bg-neutral-50 rounded-xl p-4 sm:p-6 border border-neutral-200/80 flex flex-col gap-6 min-w-0">
    <div class="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-neutral-200 min-w-0">
      <div class="flex flex-wrap items-center gap-3 sm:gap-4 min-w-0">
        <div class="btn-group btn-group-sm" role="group" aria-label="Spinner variant">
          <button
            v-for="opt in VARIANT_OPTIONS"
            :key="opt.value"
            type="button"
            class="btn-group-item whitespace-nowrap"
            :aria-pressed="variant === opt.value ? 'true' : 'false'"
            @click="setVariant(opt.value)"
          >
            {{ opt.label }}
          </button>
        </div>

        <div class="btn-group btn-group-sm" role="group" aria-label="Spinner size">
          <button
            v-for="s in SIZE_OPTIONS"
            :key="s"
            type="button"
            class="btn-group-item whitespace-nowrap"
            :aria-pressed="size === s ? 'true' : 'false'"
            @click="setSize(s)"
          >
            {{ s }}
          </button>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2.5 min-w-0">
        <button
          type="button"
          class="btn btn-sm btn-secondary whitespace-nowrap"
          :aria-pressed="showLabel ? 'true' : 'false'"
          @click="toggleLabel"
        >
          {{ showLabel ? "Hide label" : "Show label" }}
        </button>

        <button
          type="button"
          class="btn btn-sm btn-secondary whitespace-nowrap"
          :aria-pressed="isPaused ? 'true' : 'false'"
          @click="togglePause"
        >
          {{ isPaused ? "Resume" : "Pause" }}
        </button>

        <button
          type="button"
          class="btn btn-sm btn-primary whitespace-nowrap"
          :disabled="isSimulating"
          @click="simulateLoad"
        >
          {{ isSimulating ? "Loading..." : "Simulate 2s load" }}
        </button>

        <button
          type="button"
          class="btn btn-md btn-primary whitespace-nowrap"
          :disabled="isSaving"
          :aria-busy="isSaving ? 'true' : undefined"
          @click="saveChanges"
        >
          <template v-if="isSaving">
            <svg
              class="size-5 shrink-0 loading-spinner"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5C14.1421 17.5 17.5 14.1421 17.5 10"
                stroke="currentColor"
                stroke-width="1.67"
                stroke-linecap="round"
              />
            </svg>
            <span>Submitting...</span>
          </template>
          <template v-else>Save changes</template>
        </button>
      </div>
    </div>

    <div class="bg-white rounded-lg border border-neutral-200 min-h-48 p-8 flex flex-col items-center justify-center gap-4">
      <div
        class="flex flex-col items-center"
        :class="spec.gapCls"
        role="status"
        aria-live="polite"
      >
        <div
          v-if="isDone"
          :class="[
            spec.sizeCls,
            'rounded-full bg-success-50 border border-success-200 inline-flex items-center justify-center text-success-600',
          ]"
          aria-hidden="true"
        >
          <svg
            class="size-1/2"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <svg
          v-else-if="variant === 'dots'"
          :class="[spec.sizeCls, 'loading-dots-pulse', isPaused && 'is-paused', 'text-brand-600']"
          viewBox="0 0 64 64"
          fill="currentColor"
          aria-hidden="true"
        >
          <circle
            v-for="([cx, cy], idx) in DOT_POSITIONS"
            :key="idx"
            :cx="cx"
            :cy="cy"
            r="4"
            :style="{ '--i': 11 - idx }"
          />
        </svg>

        <svg
          v-else-if="variant === 'circle'"
          :class="[spec.sizeCls, 'loading-spinner', isPaused && 'is-paused']"
          :viewBox="`0 0 ${spec.box} ${spec.box}`"
          fill="none"
          aria-hidden="true"
        >
          <circle
            :cx="center"
            :cy="center"
            :r="spec.r"
            :stroke-width="spec.stroke"
            pathLength="100"
            stroke-dasharray="72 28"
            stroke-linecap="round"
            class="stroke-brand-600 origin-center -rotate-90"
          />
        </svg>

        <svg
          v-else
          :class="[spec.sizeCls, 'loading-spinner', isPaused && 'is-paused']"
          :viewBox="`0 0 ${spec.box} ${spec.box}`"
          fill="none"
          aria-hidden="true"
        >
          <circle
            :cx="center"
            :cy="center"
            :r="spec.r"
            :stroke-width="spec.stroke"
            class="stroke-neutral-100"
          />
          <circle
            :cx="center"
            :cy="center"
            :r="spec.r"
            :stroke-width="spec.stroke"
            pathLength="100"
            stroke-dasharray="26 74"
            stroke-linecap="round"
            class="stroke-brand-600 origin-center -rotate-90"
          />
        </svg>

        <span
          v-if="showLabel"
          :class="[spec.textCls, isDone ? 'text-success-700' : 'text-neutral-700']"
        >
          {{ statusText }}
        </span>
        <span v-else class="sr-only">{{ statusText }}</span>
      </div>
    </div>
  </div>
</template>
