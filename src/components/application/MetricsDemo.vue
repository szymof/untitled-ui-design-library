<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

type RangeKey = "24h" | "7d" | "30d" | "12m";

interface MetricRangeSpec {
  shortLabel: string;
  label: string;
  views: string;
  users: string;
  conv: string;
  pctPos: string;
  pctNeg: string;
  deltaPos: string;
  deltaNeg: string;
  convPos: string;
  convNeg: string;
}

const RANGE_OPTIONS: { key: RangeKey; label: string }[] = [
  { key: "24h", label: "24 hours" },
  { key: "7d", label: "7 days" },
  { key: "30d", label: "30 days" },
  { key: "12m", label: "12 months" },
];

const METRICS_DATA: Record<RangeKey, MetricRangeSpec> = {
  "24h": {
    shortLabel: "24h",
    label: "24 hours",
    views: "2,000",
    users: "1,420",
    conv: "4.8%",
    pctPos: "100%",
    pctNeg: "12%",
    deltaPos: "↑ 24%",
    deltaNeg: "↓ 8%",
    convPos: "↑ 12%",
    convNeg: "↓ 4%",
  },
  "7d": {
    shortLabel: "7d",
    label: "7 days",
    views: "14,820",
    users: "8,940",
    conv: "5.2%",
    pctPos: "42%",
    pctNeg: "9%",
    deltaPos: "↑ 18%",
    deltaNeg: "↓ 6%",
    convPos: "↑ 9%",
    convNeg: "↓ 3%",
  },
  "30d": {
    shortLabel: "30d",
    label: "30 days",
    views: "64,300",
    users: "31,200",
    conv: "5.6%",
    pctPos: "68%",
    pctNeg: "15%",
    deltaPos: "↑ 31%",
    deltaNeg: "↓ 11%",
    convPos: "↑ 14%",
    convNeg: "↓ 5%",
  },
  "12m": {
    shortLabel: "12m",
    label: "12 months",
    views: "782,400",
    users: "218,500",
    conv: "6.1%",
    pctPos: "124%",
    pctNeg: "7%",
    deltaPos: "↑ 54%",
    deltaNeg: "↓ 5%",
    convPos: "↑ 22%",
    convNeg: "↓ 2%",
  },
};

const MENU_ITEMS = [
  { id: "view-report", label: "View report" },
  { id: "export-csv", label: "Export CSV" },
] as const;

const range = ref<RangeKey>("24h");
const isNegative = ref<boolean>(false);
const menuOpen = ref<boolean>(false);
const statusMessage = ref<string>("Showing 24 hours metrics with positive trend.");

const dropdownRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLButtonElement | null>(null);
const menuItemRefs = ref<(HTMLButtonElement | null)[]>([]);

const spec = computed(() => METRICS_DATA[range.value]);
const strokeColor = computed(() => (isNegative.value ? "#F04438" : "#17B26A"));

const viewsPct = computed(() => (isNegative.value ? spec.value.pctNeg : spec.value.pctPos));
const usersDelta = computed(() => (isNegative.value ? spec.value.deltaNeg : spec.value.deltaPos));
const convDelta = computed(() => (isNegative.value ? spec.value.convNeg : spec.value.convPos));

const sparklinePaths = computed(() =>
  isNegative.value
    ? {
        area: "M2 12 L24 18 L46 22 L68 34 L90 40 L110 48 L110 56 L2 56 Z",
        line: "M2 12 L24 18 L46 22 L68 34 L90 40 L110 48",
      }
    : {
        area: "M2 46 L24 38 L46 40 L68 24 L90 18 L110 8 L110 56 L2 56 Z",
        line: "M2 46 L24 38 L46 40 L68 24 L90 18 L110 8",
      }
);

const areaChartPaths = computed(() =>
  isNegative.value
    ? {
        area: "M2 10 C52 10 88 22 140 26 C192 30 232 38 278 42 L278 48 L2 48 Z",
        line: "M2 10 C52 10 88 22 140 26 C192 30 232 38 278 42",
      }
    : {
        area: "M2 40 C52 40 88 22 140 26 C192 30 232 14 278 6 L278 48 L2 48 Z",
        line: "M2 40 C52 40 88 22 140 26 C192 30 232 14 278 6",
      }
);

function selectRange(nextRange: RangeKey) {
  range.value = nextRange;
  const trendLabel = isNegative.value ? "negative" : "positive";
  statusMessage.value = `Showing ${METRICS_DATA[nextRange].label} metrics with ${trendLabel} trend.`;
}

function toggleTrend() {
  isNegative.value = !isNegative.value;
  const trendLabel = isNegative.value ? "negative" : "positive";
  statusMessage.value = `Switched to ${trendLabel} trend for ${spec.value.label}.`;
}

function setMenuItemRef(el: unknown, index: number) {
  menuItemRefs.value[index] = el instanceof HTMLButtonElement ? el : null;
}

function closeMenu(returnFocus = false) {
  if (!menuOpen.value) return;
  menuOpen.value = false;
  if (returnFocus) {
    triggerRef.value?.focus();
  }
}

function focusMenuItem(index: number) {
  const items = menuItemRefs.value.filter((el): el is HTMLButtonElement => Boolean(el));
  if (items.length === 0) return;
  const normalized = ((index % items.length) + items.length) % items.length;
  items[normalized]?.focus();
}

async function toggleMenu() {
  if (menuOpen.value) {
    closeMenu(false);
    return;
  }
  menuOpen.value = true;
  await nextTick();
  focusMenuItem(0);
}

async function onTriggerKeydown(event: KeyboardEvent) {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    if (!menuOpen.value) {
      menuOpen.value = true;
      await nextTick();
    }
    focusMenuItem(0);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    if (!menuOpen.value) {
      menuOpen.value = true;
      await nextTick();
    }
    focusMenuItem(MENU_ITEMS.length - 1);
  } else if (event.key === "Escape" && menuOpen.value) {
    event.preventDefault();
    closeMenu(true);
  }
}

function onMenuKeydown(event: KeyboardEvent, index: number) {
  const total = MENU_ITEMS.length;
  if (event.key === "ArrowDown") {
    event.preventDefault();
    focusMenuItem((index + 1) % total);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    focusMenuItem((index - 1 + total) % total);
  } else if (event.key === "Home") {
    event.preventDefault();
    focusMenuItem(0);
  } else if (event.key === "End") {
    event.preventDefault();
    focusMenuItem(total - 1);
  } else if (event.key === "Escape") {
    event.preventDefault();
    closeMenu(true);
  } else if (event.key === "Tab") {
    menuOpen.value = false;
  }
}

function handleMenuAction(label: string) {
  statusMessage.value = `${label} triggered for Views · ${spec.value.label}.`;
  closeMenu(true);
}

function handleDocumentClick(event: MouseEvent) {
  if (!menuOpen.value) return;
  const target = event.target;
  if (dropdownRef.value && target instanceof Node && !dropdownRef.value.contains(target)) {
    menuOpen.value = false;
  }
}

onMounted(() => {
  document.addEventListener("click", handleDocumentClick);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleDocumentClick);
});
</script>

<template>
  <div class="flex min-w-0 flex-col gap-5">
    <!-- Controls Toolbar -->
    <div class="flex flex-wrap items-center gap-3">
      <div class="btn-group btn-group-sm" role="group" aria-label="Time range">
        <button
          v-for="opt in RANGE_OPTIONS"
          :key="opt.key"
          type="button"
          class="btn-group-item whitespace-nowrap"
          :class="{ 'is-active': range === opt.key }"
          :aria-pressed="range === opt.key ? 'true' : 'false'"
          @click="selectRange(opt.key)"
        >
          {{ opt.label }}
        </button>
      </div>

      <button
        type="button"
        class="btn btn-sm btn-secondary whitespace-nowrap"
        :aria-pressed="isNegative ? 'true' : 'false'"
        @click="toggleTrend"
      >
        {{ isNegative ? "Simulate positive trend" : "Simulate negative trend" }}
      </button>
    </div>

    <!-- Interactive KPI Cards Grid -->
    <div
      class="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6 bg-neutral-50 rounded-xl p-4 sm:p-6 border border-neutral-200/80 min-w-0"
    >
      <!-- Card 1: Views with Dropdown Actions -->
      <article class="min-w-0 p-5 bg-white rounded-xl shadow-xs border border-neutral-200 flex flex-col gap-5 relative">
        <div class="flex items-start justify-between gap-4">
          <div class="size-12 rounded-xl bg-white border border-neutral-300 shadow-xs-skeuomorphic inline-flex items-center justify-center text-neutral-700 shrink-0">
            <Icon name="general/eye" size="lg" />
          </div>

          <div ref="dropdownRef" class="relative shrink-0">
            <button
              ref="triggerRef"
              type="button"
              aria-label="Views metric actions"
              aria-haspopup="menu"
              aria-controls="metrics-demo-views-menu"
              :aria-expanded="menuOpen ? 'true' : 'false'"
              class="p-1 rounded-md text-neutral-400 hover:text-neutral-600 hover:bg-neutral-50 transition focus-visible:outline-none focus-visible:focus-ring"
              @click="toggleMenu"
              @keydown="onTriggerKeydown"
            >
              <Icon name="general/dots-vertical" size="md" />
            </button>

            <div
              v-show="menuOpen"
              id="metrics-demo-views-menu"
              role="menu"
              aria-label="Views metric actions"
              class="dropdown-menu absolute right-0 top-8 w-44 z-20"
            >
              <button
                v-for="(item, idx) in MENU_ITEMS"
                :key="item.id"
                :ref="(el) => setMenuItemRef(el, idx)"
                type="button"
                role="menuitem"
                tabindex="-1"
                class="dropdown-item w-full text-left"
                @click="handleMenuAction(item.label)"
                @keydown="onMenuKeydown($event, idx)"
              >
                {{ item.label }}
              </button>
            </div>
          </div>
        </div>

        <div class="flex flex-col gap-2 min-w-0">
          <span class="text-sm font-medium text-neutral-600 leading-5">Views · {{ spec.label }}</span>
          <div class="flex items-center justify-between gap-3 flex-wrap">
            <span class="text-3xl font-semibold text-neutral-900 leading-9 tabular-nums">{{ spec.views }}</span>
            <span class="px-2 py-0.5 bg-white rounded-md shadow-xs border border-neutral-300 inline-flex items-center gap-1 text-sm font-medium text-neutral-700 leading-5 shrink-0 whitespace-nowrap">
              <span :class="isNegative ? 'text-error-500' : 'text-success-500'" aria-hidden="true">
                {{ isNegative ? "↘" : "↗" }}
              </span>
              <span>{{ viewsPct }}</span>
            </span>
          </div>
        </div>
      </article>

      <!-- Card 2: Active users with dynamic sparkline -->
      <article class="min-w-0 p-5 bg-white rounded-xl shadow-xs border border-neutral-200 flex flex-col gap-5">
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-3 min-w-0">
            <div class="size-10 rounded-full bg-brand-100 border-6 border-brand-50 inline-flex items-center justify-center text-brand-600 shrink-0">
              <Icon name="general/zap" size="md" />
            </div>
            <span class="text-base font-semibold text-neutral-900 leading-6 truncate">Active users</span>
          </div>
        </div>

        <div class="flex items-end justify-between gap-3 flex-wrap">
          <div class="flex flex-col gap-2 min-w-0">
            <span class="text-3xl font-semibold text-neutral-900 leading-9 tabular-nums">{{ spec.users }}</span>
            <div class="flex items-center gap-1.5 text-sm font-medium leading-5 whitespace-nowrap">
              <span :class="isNegative ? 'text-error-700' : 'text-success-700'">{{ usersDelta }}</span>
              <span class="text-neutral-600 whitespace-nowrap">vs prior period</span>
            </div>
          </div>

          <svg class="w-28 h-14 shrink-0" viewBox="0 0 112 56" fill="none" aria-hidden="true">
            <path :d="sparklinePaths.area" :fill="strokeColor" fill-opacity="0.14" />
            <path
              :d="sparklinePaths.line"
              :stroke="strokeColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </article>

      <!-- Card 3: Framed Conversion rate card with dynamic area chart -->
      <article class="min-w-0 md:col-span-2 2xl:col-span-1 bg-neutral-50 rounded-xl shadow-xs border border-neutral-200 flex flex-col overflow-hidden">
        <div class="px-5 pt-3 pb-2 flex items-center justify-between">
          <span class="text-sm font-semibold text-neutral-900 leading-5">Conversion rate</span>
        </div>
        <div class="p-5 bg-white rounded-xl shadow-xs border-t border-neutral-200 flex flex-col gap-4 flex-1 justify-between">
          <div class="flex items-center justify-between gap-3">
            <span class="text-3xl font-semibold text-neutral-900 leading-9 tabular-nums">{{ spec.conv }}</span>
            <span
              class="text-sm font-medium leading-5 whitespace-nowrap"
              :class="isNegative ? 'text-error-700' : 'text-success-700'"
            >
              {{ convDelta }}
            </span>
          </div>

          <svg class="w-full h-12" viewBox="0 0 280 48" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path :d="areaChartPaths.area" :fill="strokeColor" fill-opacity="0.14" />
            <path
              :d="areaChartPaths.line"
              :stroke="strokeColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </div>
      </article>
    </div>

    <!-- Live Status Announcement -->
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      class="flex items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-sm transition"
      :class="
        isNegative
          ? 'border-error-200 bg-error-50 text-error-700'
          : 'border-neutral-200 bg-white text-neutral-600'
      "
    >
      <span>
        <span class="font-medium text-neutral-900">Status:</span>
        {{ " " + statusMessage }}
      </span>
      <span
        class="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full border whitespace-nowrap"
        :class="
          isNegative
            ? 'border-error-300 bg-white text-error-700'
            : 'border-success-200 bg-success-50 text-success-700'
        "
      >
        {{ isNegative ? "Negative trend" : "Positive trend" }}
      </span>
    </div>
  </div>
</template>
