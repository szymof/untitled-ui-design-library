<script setup lang="ts">
import { computed, reactive, ref, useId } from "vue";

interface MonthPoint {
  short: string;
  month: string;
  s1: number;
  s2: number;
  s3: number;
}

interface SeriesConfig {
  id: 1 | 2 | 3;
  key: "s1" | "s2" | "s3";
  label: string;
  dotClass: string;
  barClass: string;
  strokeClass: string;
  gradColor: string;
  gradOpacity: number;
  linePath: string;
  areaPath: string;
}

const uid = useId();
const mode = ref<"bar" | "line">("bar");
const activeIndex = ref<number>(11);
const activeSeries = reactive<Record<1 | 2 | 3, boolean>>({
  1: true,
  2: true,
  3: true,
});

// Normalized scale so Dec 2027 (378 + 430 + 410 = 1,218) stays strictly <= 100% of h-56
const SCALE_MAX = 1280;

const months: MonthPoint[] = [
  { short: "Jan", month: "Jan 2027", s1: 180, s2: 240, s3: 220 },
  { short: "Feb", month: "Feb 2027", s1: 210, s2: 260, s3: 240 },
  { short: "Mar", month: "Mar 2027", s1: 170, s2: 210, s3: 200 },
  { short: "Apr", month: "Apr 2027", s1: 200, s2: 250, s3: 240 },
  { short: "May", month: "May 2027", s1: 180, s2: 220, s3: 210 },
  { short: "Jun", month: "Jun 2027", s1: 250, s2: 290, s3: 280 },
  { short: "Jul", month: "Jul 2027", s1: 220, s2: 270, s3: 250 },
  { short: "Aug", month: "Aug 2027", s1: 230, s2: 270, s3: 260 },
  { short: "Sep", month: "Sep 2027", s1: 210, s2: 260, s3: 250 },
  { short: "Oct", month: "Oct 2027", s1: 240, s2: 290, s3: 280 },
  { short: "Nov", month: "Nov 2027", s1: 290, s2: 330, s3: 320 },
  { short: "Dec", month: "Dec 2027", s1: 378, s2: 430, s3: 410 },
];

// Legend order (Series 1 -> Series 2 -> Series 3) with consistent colors across legend, Bar, and Line
const legendSeries: SeriesConfig[] = [
  {
    id: 1,
    key: "s1",
    label: "Series 1",
    dotClass: "bg-brand-700",
    barClass: "bg-brand-700",
    strokeClass: "stroke-brand-700",
    gradColor: "#6941C6",
    gradOpacity: 0.16,
    linePath: "M0 148 C50 144, 100 140, 150 134 C200 128, 250 122, 300 126 C350 130, 400 112, 450 118 C500 116, 550 104, 600 96",
    areaPath: "M0 148 C50 144, 100 140, 150 134 C200 128, 250 122, 300 126 C350 130, 400 112, 450 118 C500 116, 550 104, 600 96 L600 180 L0 180 Z",
  },
  {
    id: 2,
    key: "s2",
    label: "Series 2",
    dotClass: "bg-brand-500",
    barClass: "bg-brand-500",
    strokeClass: "stroke-brand-500",
    gradColor: "#9E77ED",
    gradOpacity: 0.18,
    linePath: "M0 108 C50 104, 100 98, 150 96 C200 94, 250 86, 300 88 C350 92, 400 76, 450 80 C500 82, 550 70, 600 66",
    areaPath: "M0 108 C50 104, 100 98, 150 96 C200 94, 250 86, 300 88 C350 92, 400 76, 450 80 C500 82, 550 70, 600 66 L600 180 L0 180 Z",
  },
  {
    id: 3,
    key: "s3",
    label: "Series 3",
    dotClass: "bg-brand-400",
    barClass: "bg-brand-400/50",
    strokeClass: "stroke-brand-400",
    gradColor: "#B692F6",
    gradOpacity: 0.22,
    linePath: "M0 62 C50 56, 100 50, 150 48 C200 46, 250 38, 300 42 C350 46, 400 30, 450 32 C500 34, 550 22, 600 18",
    areaPath: "M0 62 C50 56, 100 50, 150 48 C200 46, 250 38, 300 42 C350 46, 400 30, 450 32 C500 34, 550 22, 600 18 L600 180 L0 180 Z",
  },
];

// Top-to-bottom stack order for bars and painter's order for SVG area fills
const stackedSeries = computed(() => [...legendSeries].reverse());

const topVisibleSeriesId = computed<1 | 2 | 3 | null>(() => {
  if (activeSeries[3]) return 3;
  if (activeSeries[2]) return 2;
  if (activeSeries[1]) return 1;
  return null;
});

const activeSeriesCount = computed(
  () => ([1, 2, 3] as const).filter((id) => activeSeries[id]).length
);

const currentPoint = computed(() => months[activeIndex.value] ?? months[11]);

const tooltipLeft = computed(() => {
  const pct = ((activeIndex.value + 0.5) / months.length) * 100;
  return Math.min(92, Math.max(8, pct));
});

const getActiveTotal = (point: MonthPoint): number => {
  let total = 0;
  if (activeSeries[1]) total += point.s1;
  if (activeSeries[2]) total += point.s2;
  if (activeSeries[3]) total += point.s3;
  return total;
};

const formattedTotal = computed(() => getActiveTotal(currentPoint.value).toLocaleString("en-US"));

const formatValue = (val: number) => val.toLocaleString("en-US");

const getBarHeight = (val: number) => `${((val / SCALE_MAX) * 100).toFixed(2)}%`;

const getGradId = (id: 1 | 2 | 3) => `${uid}-line-grad-s${id}`;

const toggleSeries = (id: 1 | 2 | 3) => {
  activeSeries[id] = !activeSeries[id];
};

const getPointAriaLabel = (point: MonthPoint) => {
  if (activeSeriesCount.value === 0) {
    return `${point.month}: 0 active users (no series selected)`;
  }
  const total = getActiveTotal(point).toLocaleString("en-US");
  return `${point.month}: ${total} active users`;
};
</script>

<template>
  <div class="p-6 rounded-xl bg-neutral-50 border border-neutral-200 flex flex-col gap-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="btn-group btn-group-md" role="group" aria-label="Chart type">
        <button
          type="button"
          :class="[
            'btn-group-item focus-visible:outline-none focus-visible:focus-ring',
            mode === 'bar' && 'bg-neutral-50 text-neutral-900',
          ]"
          :aria-pressed="mode === 'bar'"
          @click="mode = 'bar'"
        >
          Bar chart
        </button>
        <button
          type="button"
          :class="[
            'btn-group-item focus-visible:outline-none focus-visible:focus-ring',
            mode === 'line' && 'bg-neutral-50 text-neutral-900',
          ]"
          :aria-pressed="mode === 'line'"
          @click="mode = 'line'"
        >
          Line chart
        </button>
      </div>

      <div class="flex flex-wrap items-center gap-2.5" role="group" aria-label="Toggle data series">
        <button
          v-for="s in legendSeries"
          :key="s.id"
          type="button"
          :class="[
            'px-3.5 py-2 rounded-lg border border-neutral-200 bg-white text-sm font-medium text-neutral-700 inline-flex items-center gap-2 cursor-pointer transition hover:bg-neutral-50 focus-visible:outline-none focus-visible:focus-ring',
            !activeSeries[s.id] && 'opacity-50',
          ]"
          :aria-pressed="activeSeries[s.id]"
          @click="toggleSeries(s.id)"
        >
          <span :class="['size-2.5 rounded-full border border-black/10', s.dotClass]" aria-hidden="true" />
          {{ s.label }}
        </button>
      </div>
    </div>

    <div class="p-6 rounded-xl bg-white border border-neutral-200 flex flex-col gap-2 relative">
      <div class="flex items-center justify-between mb-24">
        <span class="text-sm font-semibold text-neutral-900">Active users</span>
        <span v-if="activeSeriesCount === 0" class="text-xs text-neutral-500">
          Select at least one series to display data
        </span>
      </div>

      <div class="relative h-56 flex flex-col justify-between">
        <div class="w-full border-t border-neutral-100" />
        <div class="w-full border-t border-neutral-100" />
        <div class="w-full border-t border-neutral-100" />
        <div class="w-full border-t border-neutral-100" />
        <div class="w-full border-t border-neutral-100" />
        <div class="w-full border-t border-neutral-200" />

        <!-- Floating per-series crosshair tooltip -->
        <div
          :class="[
            'absolute -top-24 -translate-x-1/2 px-3 py-2 rounded-lg bg-neutral-900 text-white text-xs flex flex-col gap-1 shadow-lg pointer-events-none transition-all duration-150 z-20 min-w-[144px]',
            activeSeriesCount === 0 && 'hidden',
          ]"
          :style="{ left: `${tooltipLeft}%` }"
          role="status"
          aria-live="polite"
        >
          <span class="text-neutral-300 font-medium border-b border-neutral-700 pb-1">
            {{ currentPoint.month }}
          </span>
          <div
            v-for="s in legendSeries"
            :key="s.id"
            :class="['flex items-center gap-2 leading-4', !activeSeries[s.id] && 'hidden']"
          >
            <span :class="['size-2 rounded-full shrink-0', s.dotClass]" aria-hidden="true" />
            <span class="text-neutral-300">{{ s.label }}</span>
            <span class="font-semibold text-white ml-auto tabular-nums">
              {{ formatValue(currentPoint[s.key]) }}
            </span>
          </div>
          <div class="flex items-center justify-between gap-2 border-t border-neutral-700 pt-1 mt-0.5 leading-4">
            <span class="text-neutral-300 font-medium">Total</span>
            <span class="font-semibold text-white tabular-nums">{{ formattedTotal }}</span>
          </div>
        </div>

        <!-- Bar view -->
        <div
          :class="[
            'absolute inset-0 px-4 flex items-end justify-between gap-2 pointer-events-none',
            mode !== 'bar' && 'hidden',
          ]"
          aria-hidden="true"
        >
          <div
            v-for="point in months"
            :key="point.month"
            class="flex-1 h-full flex flex-col justify-end items-center"
          >
            <div class="w-7 h-full flex flex-col justify-end items-stretch rounded-t-sm">
              <div
                v-for="s in stackedSeries"
                :key="s.id"
                :class="[
                  'w-full transition-all duration-200',
                  s.barClass,
                  topVisibleSeriesId === s.id && 'rounded-t-sm',
                  !activeSeries[s.id] && 'hidden',
                ]"
                :style="{ height: getBarHeight(point[s.key]) }"
              />
            </div>
          </div>
        </div>

        <!-- Line view -->
        <div
          :class="[
            'absolute inset-0 pointer-events-none',
            mode !== 'line' && 'hidden',
          ]"
          aria-hidden="true"
        >
          <svg viewBox="0 0 600 180" preserveAspectRatio="none" class="w-full h-full overflow-visible">
            <defs>
              <linearGradient
                v-for="s in stackedSeries"
                :id="getGradId(s.id)"
                :key="s.id"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" :stop-color="s.gradColor" :stop-opacity="s.gradOpacity" />
                <stop offset="100%" :stop-color="s.gradColor" stop-opacity="0" />
              </linearGradient>
            </defs>
            <path
              v-for="s in stackedSeries"
              :key="`area-${s.id}`"
              :d="s.areaPath"
              :fill="`url(#${getGradId(s.id)})`"
              :class="['transition-opacity duration-200', !activeSeries[s.id] && 'opacity-0']"
            />
            <path
              v-for="s in stackedSeries"
              :key="`line-${s.id}`"
              :d="s.linePath"
              fill="none"
              :class="['transition-opacity duration-200', s.strokeClass, !activeSeries[s.id] && 'opacity-0']"
              stroke-width="2.5"
              stroke-linecap="round"
            />
          </svg>
        </div>

        <!-- Shared interactive month columns (works for both Bar and Line views) -->
        <div
          class="absolute inset-0 px-4 flex items-stretch justify-between gap-2 z-10"
          role="group"
          aria-label="Monthly active users data points"
        >
          <button
            v-for="(point, idx) in months"
            :key="point.month"
            type="button"
            class="group flex-1 h-full flex flex-col justify-end items-center relative cursor-pointer focus-visible:outline-none focus-visible:focus-ring rounded-md"
            :aria-current="activeIndex === idx ? 'true' : 'false'"
            :aria-label="getPointAriaLabel(point)"
            @mouseover="activeIndex = idx"
            @focus="activeIndex = idx"
            @click="activeIndex = idx"
          >
            <span
              :class="[
                'w-0.5 h-full bg-brand-500/70 transition-opacity pointer-events-none',
                activeIndex === idx
                  ? 'opacity-100'
                  : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100',
              ]"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      <div class="flex items-center justify-between px-4 pt-2" aria-hidden="true">
        <span
          v-for="point in months"
          :key="`label-${point.short}`"
          class="text-xs text-neutral-600 flex-1 text-center"
        >
          {{ point.short }}
        </span>
      </div>
    </div>
  </div>
</template>
