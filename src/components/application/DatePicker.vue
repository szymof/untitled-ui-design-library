<script setup lang="ts">
import { computed, nextTick, ref, useId } from "vue";
import Icon from "@/components/foundations/Icon.vue";
import {
  DP_COMPACT_PRESET_IDS,
  DP_DAY_NAMES,
  DP_DEFAULT_END,
  DP_DEFAULT_EVENT_DATES,
  DP_DEFAULT_MONTH,
  DP_DEFAULT_PRESET,
  DP_DEFAULT_START,
  DP_DEFAULT_TODAY,
  DP_DEFAULT_YEAR,
  DP_MONTH_NAMES,
  DP_PRESETS,
  addDaysIso,
  addMonths,
  addMonthsClampedIso,
  buildMonthGridCells,
  chunkWeeks,
  findPresetById,
  formatIsoAriaLabel,
  formatIsoDate,
  formatRangeLabel,
  getWeekBoundaryIso,
  parseIsoDate,
  type CalendarCell,
  type DatePickerPreset,
} from "@/data/datePickers";

export interface Props {
  mode?: "range" | "single";
  months?: 1 | 2;
  popover?: boolean;
  compact?: boolean;
  interactive?: boolean;
  showTrigger?: boolean;
  triggerFocused?: boolean;
  showPresets?: boolean;
  showFooter?: boolean;
  showReset?: boolean;
  showStatus?: boolean;
  initialYear?: number;
  initialMonth?: number;
  initialStart?: string;
  initialEnd?: string;
  initialPreset?: string;
  today?: string;
  eventDates?: string[];
  popoverId?: string;
  ariaLabel?: string;
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  mode: "range",
  months: 2,
  popover: true,
  compact: false,
  interactive: true,
  showTrigger: true,
  triggerFocused: false,
  showPresets: true,
  showFooter: true,
  showReset: true,
  showStatus: true,
  initialYear: DP_DEFAULT_YEAR,
  initialMonth: DP_DEFAULT_MONTH,
  initialStart: DP_DEFAULT_START,
  initialEnd: DP_DEFAULT_END,
  initialPreset: DP_DEFAULT_PRESET,
  today: DP_DEFAULT_TODAY,
  eventDates: () => [...DP_DEFAULT_EVENT_DATES],
  popoverId: "",
  ariaLabel: "",
  class: "",
});

const emit = defineEmits<{
  apply: [payload: { start: string; end: string; preset: string }];
  cancel: [];
  reset: [];
}>();

const generatedId = useId();
const resolvedPopoverId = computed(() => props.popoverId || `dp-popover-${generatedId}`);
const rootEl = ref<HTMLElement | null>(null);

const isDual = computed(() => props.mode === "range" && !props.compact && props.months === 2);
const isCompactLayout = computed(() => !isDual.value);
const monthCount = computed<1 | 2>(() => (isDual.value ? 2 : 1));

// Reactive view & selection state
const viewYear = ref(props.initialYear);
const viewMonth = ref(props.initialMonth);

const normalizedInitialEnd = props.mode === "range" ? props.initialEnd : "";
const draftStart = ref(props.initialStart);
const draftEnd = ref(normalizedInitialEnd);
const draftPreset = ref(props.mode === "range" ? props.initialPreset : "");

const appliedStart = ref(props.initialStart);
const appliedEnd = ref(normalizedInitialEnd);
const appliedPreset = ref(props.mode === "range" ? props.initialPreset : "");

const pickingEnd = ref(false);
const hoverIso = ref("");
const focusedIso = ref(props.initialStart || props.today);
const statusKind = ref<"applied" | "reverted">("applied");

const eventDateSet = computed(() => new Set(props.eventDates));
const compactPresets = computed(() =>
  DP_PRESETS.filter((preset) => DP_COMPACT_PRESET_IDS.includes(preset.id))
);

// Effective displayed range (live hover/focus preview while pickingEnd === true)
const isPicking = computed(
  () => props.interactive && props.mode === "range" && pickingEnd.value && Boolean(draftStart.value)
);
const isPreview = computed(() => isPicking.value && Boolean(hoverIso.value));

const effectiveStart = computed(() => {
  if (isPreview.value && hoverIso.value < draftStart.value) return hoverIso.value;
  return draftStart.value;
});

const effectiveEnd = computed(() => {
  if (props.mode === "single") return "";
  if (isPreview.value) {
    return hoverIso.value < draftStart.value ? draftStart.value : hoverIso.value;
  }
  return draftEnd.value || draftStart.value;
});

const startInputValue = computed(() => formatIsoDate(effectiveStart.value));
const endInputValue = computed(() => formatIsoDate(effectiveEnd.value));

const appliedLabel = computed(() =>
  formatRangeLabel(props.mode, appliedStart.value, appliedEnd.value)
);
const appliedPresetLabel = computed(() => {
  if (props.mode !== "range" || !appliedPreset.value) return "";
  return findPresetById(appliedPreset.value)?.label ?? "";
});

const isPlaceholderTrigger = computed(() => !appliedStart.value);

interface MonthPanel {
  offset: number;
  year: number;
  month: number;
  label: string;
  weeks: CalendarCell[][];
  tabStopIso: string;
}

const monthPanels = computed<MonthPanel[]>(() => {
  const panels: MonthPanel[] = [];
  for (let offset = 0; offset < monthCount.value; offset++) {
    const { year, month } = addMonths(viewYear.value, viewMonth.value, offset);
    const cells = buildMonthGridCells(year, month);
    const monthPrefix = `${year}-${String(month + 1).padStart(2, "0")}-`;

    let tabStopIso = `${monthPrefix}01`;
    if (focusedIso.value.startsWith(monthPrefix)) {
      tabStopIso = focusedIso.value;
    } else if (effectiveStart.value && effectiveStart.value.startsWith(monthPrefix)) {
      tabStopIso = effectiveStart.value;
    } else if (props.today.startsWith(monthPrefix)) {
      tabStopIso = props.today;
    }

    panels.push({
      offset,
      year,
      month,
      label: `${DP_MONTH_NAMES[month]} ${year}`,
      weeks: chunkWeeks(cells),
      tabStopIso,
    });
  }
  return panels;
});

const cellSizeClass = computed(() => (isDual.value ? "size-9 2xl:size-10" : "size-9"));
const dotClass = computed(() =>
  isDual.value
    ? "absolute bottom-1 size-1.5 rounded-full bg-brand-600"
    : "absolute bottom-0.5 size-1 rounded-full bg-brand-600"
);

const rootAriaLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel;
  if (props.mode === "single") return "Single date picker";
  if (isDual.value) return "Date range picker";
  return "Compact date range picker";
});

function isIsoVisible(iso: string): boolean {
  return monthPanels.value.some((panel) => {
    const prefix = `${panel.year}-${String(panel.month + 1).padStart(2, "0")}-`;
    return iso.startsWith(prefix);
  });
}

function ensureIsoVisible(iso: string) {
  if (isIsoVisible(iso)) return;
  const parsed = parseIsoDate(iso);
  if (!parsed) return;
  const firstPanel = monthPanels.value[0];
  const lastPanel = monthPanels.value[monthPanels.value.length - 1];
  const firstKey = firstPanel.year * 12 + firstPanel.month;
  const lastKey = lastPanel.year * 12 + lastPanel.month;
  const targetKey = parsed.year * 12 + parsed.month;

  if (targetKey < firstKey) {
    viewYear.value = parsed.year;
    viewMonth.value = parsed.month;
  } else if (targetKey > lastKey) {
    const shifted = addMonths(parsed.year, parsed.month, -(monthCount.value - 1));
    viewYear.value = shifted.year;
    viewMonth.value = shifted.month;
  }
}

function isRangeStart(iso: string): boolean {
  return Boolean(effectiveStart.value && iso === effectiveStart.value);
}

function isRangeEnd(iso: string): boolean {
  return Boolean(props.mode === "range" && effectiveEnd.value && iso === effectiveEnd.value);
}

function isInRange(iso: string): boolean {
  if (props.mode !== "range" || !effectiveStart.value || !effectiveEnd.value) return false;
  return iso > effectiveStart.value && iso < effectiveEnd.value;
}

function isHoverEndpoint(iso: string): boolean {
  return isPreview.value && iso === hoverIso.value && hoverIso.value !== draftStart.value;
}

function isTodayDate(iso: string): boolean {
  return iso === props.today;
}

function hasDot(iso: string): boolean {
  if (isRangeStart(iso) || isRangeEnd(iso) || isHoverEndpoint(iso)) return false;
  return isTodayDate(iso) || eventDateSet.value.has(iso);
}

function getWrapperClasses(cell: CalendarCell): string[] {
  if (cell.outside) return [];
  if (props.mode !== "range") return [];
  if (!effectiveStart.value || !effectiveEnd.value || effectiveStart.value === effectiveEnd.value) {
    return [];
  }
  const start = isRangeStart(cell.iso);
  const end = isRangeEnd(cell.iso);
  const middle = isInRange(cell.iso);
  if (!start && !end && !middle) return [];

  const classes = [isPreview.value ? "bg-brand-50" : "bg-neutral-100"];
  if (start || cell.col === 0) classes.push("rounded-l-full");
  if (end || cell.col === 6) classes.push("rounded-r-full");
  return classes;
}

function getDayButtonClasses(cell: CalendarCell): string[] {
  const base = [
    cellSizeClass.value,
    "relative inline-flex items-center justify-center rounded-full text-sm transition focus-visible:outline-none focus-visible:focus-ring",
    props.interactive ? "cursor-pointer" : "cursor-default",
  ];

  const start = isRangeStart(cell.iso);
  const end = isRangeEnd(cell.iso);
  const middle = isInRange(cell.iso);
  const hoverEnd = isHoverEndpoint(cell.iso);
  const today = isTodayDate(cell.iso);

  if (hoverEnd) {
    base.push("bg-brand-500 font-medium text-white ring-2 ring-brand-200");
  } else if (start || end) {
    base.push("bg-brand-600 font-medium text-white");
  } else if (middle) {
    if (isPreview.value) {
      base.push("font-medium text-brand-900", props.interactive ? "hover:bg-brand-100" : "");
    } else {
      base.push("font-medium text-neutral-900", props.interactive ? "hover:bg-neutral-200" : "");
    }
  } else if (today) {
    base.push("bg-neutral-100 font-medium text-neutral-900", props.interactive ? "hover:bg-neutral-200" : "");
  } else {
    base.push("text-neutral-700", props.interactive ? "hover:bg-neutral-100" : "");
  }

  return base;
}

function getPresetButtonClasses(preset: DatePickerPreset): string[] {
  const isActive = draftPreset.value === preset.id;
  return [
    "w-full px-3 py-2 rounded-md text-left text-sm whitespace-nowrap transition focus-visible:outline-none focus-visible:focus-ring",
    props.interactive ? "cursor-pointer" : "cursor-default",
    isActive
      ? "bg-neutral-50 font-semibold text-neutral-900"
      : "font-medium text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900",
  ];
}

function getCompactPresetClasses(preset: DatePickerPreset): string[] {
  const isActive = draftPreset.value === preset.id;
  return [
    "rounded-sm text-sm font-semibold text-brand-700 hover:text-brand-800 transition focus-visible:outline-none focus-visible:focus-ring",
    props.interactive ? "cursor-pointer" : "cursor-default",
    isActive ? "underline" : "",
  ];
}

// Actions
function prevMonth() {
  if (!props.interactive) return;
  const next = addMonths(viewYear.value, viewMonth.value, -1);
  viewYear.value = next.year;
  viewMonth.value = next.month;
}

function nextMonth() {
  if (!props.interactive) return;
  const next = addMonths(viewYear.value, viewMonth.value, 1);
  viewYear.value = next.year;
  viewMonth.value = next.month;
}

function selectDay(iso: string) {
  if (!props.interactive) return;
  focusedIso.value = iso;

  if (props.mode === "single") {
    draftStart.value = iso;
    hoverIso.value = "";
    return;
  }

  draftPreset.value = "";
  const curStart = draftStart.value;
  const curEnd = draftEnd.value;

  if (!curStart || (curStart && curEnd && curStart !== curEnd) || !pickingEnd.value) {
    draftStart.value = iso;
    draftEnd.value = iso;
    pickingEnd.value = true;
    hoverIso.value = "";
  } else {
    if (iso < curStart) {
      draftEnd.value = curStart;
      draftStart.value = iso;
    } else {
      draftEnd.value = iso;
    }
    pickingEnd.value = false;
    hoverIso.value = "";
  }
}

function onDayPreview(iso: string) {
  if (!props.interactive || props.mode !== "range" || !pickingEnd.value) return;
  hoverIso.value = iso;
}

function onDayFocus(iso: string) {
  focusedIso.value = iso;
  if (props.interactive && props.mode === "range" && pickingEnd.value) {
    hoverIso.value = iso;
  }
}

function clearPreview() {
  if (hoverIso.value) {
    hoverIso.value = "";
  }
}

function applyPreset(preset: DatePickerPreset) {
  if (!props.interactive) return;
  draftStart.value = preset.start;
  draftEnd.value = preset.end;
  viewYear.value = preset.year;
  viewMonth.value = preset.month;
  draftPreset.value = preset.id;
  pickingEnd.value = false;
  hoverIso.value = "";
  focusedIso.value = preset.start;
}

function jumpToToday() {
  if (!props.interactive) return;
  const parsed = parseIsoDate(props.today);
  if (parsed) {
    viewYear.value = parsed.year;
    viewMonth.value = parsed.month;
  }
  draftStart.value = props.today;
  if (props.mode === "range") {
    draftEnd.value = props.today;
    draftPreset.value = "today";
    pickingEnd.value = false;
  }
  hoverIso.value = "";
  focusedIso.value = props.today;
}

function commitApply() {
  if (!props.interactive) return;
  appliedStart.value = draftStart.value;
  appliedEnd.value = props.mode === "range" ? (draftEnd.value || draftStart.value) : "";
  appliedPreset.value = props.mode === "range" ? draftPreset.value : "";
  pickingEnd.value = false;
  hoverIso.value = "";
  statusKind.value = "applied";
  emit("apply", {
    start: appliedStart.value,
    end: appliedEnd.value,
    preset: appliedPreset.value,
  });
}

function revertCancel() {
  if (!props.interactive) return;
  draftStart.value = appliedStart.value;
  draftEnd.value = appliedEnd.value;
  draftPreset.value = appliedPreset.value;
  pickingEnd.value = false;
  hoverIso.value = "";
  if (appliedStart.value) {
    focusedIso.value = appliedStart.value;
    ensureIsoVisible(appliedStart.value);
  }
  statusKind.value = "reverted";
  emit("cancel");
}

function resetPicker() {
  if (!props.interactive) return;
  const defStart = props.initialStart;
  const defEnd = props.mode === "range" ? props.initialEnd : "";
  const defPreset = props.mode === "range" ? props.initialPreset : "";

  draftStart.value = defStart;
  draftEnd.value = defEnd;
  appliedStart.value = defStart;
  appliedEnd.value = defEnd;
  draftPreset.value = defPreset;
  appliedPreset.value = defPreset;
  viewYear.value = props.initialYear;
  viewMonth.value = props.initialMonth;
  pickingEnd.value = false;
  hoverIso.value = "";
  focusedIso.value = defStart || props.today;
  statusKind.value = "applied";
  emit("reset");
}

async function moveFocusToIso(nextIso: string) {
  focusedIso.value = nextIso;
  ensureIsoVisible(nextIso);
  if (props.mode === "range" && pickingEnd.value) {
    hoverIso.value = nextIso;
  }
  await nextTick();
  const target = rootEl.value?.querySelector<HTMLButtonElement>(`[data-dp-iso="${nextIso}"]`);
  target?.focus();
}

function onDayKeydown(event: KeyboardEvent, iso: string) {
  if (!props.interactive) return;
  let nextIso: string | null = null;

  switch (event.key) {
    case "ArrowLeft":
      nextIso = addDaysIso(iso, -1);
      break;
    case "ArrowRight":
      nextIso = addDaysIso(iso, 1);
      break;
    case "ArrowUp":
      nextIso = addDaysIso(iso, -7);
      break;
    case "ArrowDown":
      nextIso = addDaysIso(iso, 7);
      break;
    case "Home":
      nextIso = getWeekBoundaryIso(iso, "start");
      break;
    case "End":
      nextIso = getWeekBoundaryIso(iso, "end");
      break;
    case "PageUp":
      nextIso = addMonthsClampedIso(iso, event.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      nextIso = addMonthsClampedIso(iso, event.shiftKey ? 12 : 1);
      break;
    case "Escape":
      if (pickingEnd.value) {
        event.preventDefault();
        event.stopPropagation();
        pickingEnd.value = false;
        hoverIso.value = "";
      }
      return;
    default:
      return;
  }

  if (nextIso) {
    event.preventDefault();
    void moveFocusToIso(nextIso);
  }
}
</script>

<template>
  <div ref="rootEl" :class="['flex flex-col gap-4 max-w-full', props.class]">
    <!-- Trigger, Reset & Status Bar -->
    <div
      v-if="showTrigger || showReset || showStatus"
      class="flex flex-wrap items-center justify-between gap-3"
    >
      <div v-if="showTrigger || showReset" class="flex flex-wrap items-center gap-3">
        <button
          v-if="showTrigger && popover"
          type="button"
          :popovertarget="resolvedPopoverId"
          :class="[
            'btn btn-secondary btn-md',
            triggerFocused && 'is-focused',
            isPlaceholderTrigger ? 'text-neutral-500' : 'text-neutral-700',
          ]"
        >
          <svg
            :class="['size-5 shrink-0', isPlaceholderTrigger ? 'text-neutral-400' : 'text-neutral-500']"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.67"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="2.5" y="3.33" width="15" height="14.17" rx="2" />
            <path d="M13.33 1.67V5M6.67 1.67V5M2.5 8.33h15" />
          </svg>
          <span>{{ appliedLabel }}</span>
        </button>

        <button
          v-else-if="showTrigger"
          type="button"
          :class="[
            'btn btn-secondary btn-sm',
            triggerFocused && 'is-focused',
            isPlaceholderTrigger ? 'text-neutral-500' : 'text-neutral-700',
          ]"
        >
          <svg
            :class="['size-5 shrink-0', isPlaceholderTrigger ? 'text-neutral-400' : 'text-neutral-500']"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.67"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="2.5" y="3.33" width="15" height="14.17" rx="2" />
            <path d="M13.33 1.67V5M6.67 1.67V5M2.5 8.33h15" />
          </svg>
          <span>{{ appliedLabel }}</span>
        </button>

        <button
          v-if="showReset && interactive"
          type="button"
          class="btn btn-tertiary btn-sm"
          @click="resetPicker"
        >
          Reset
        </button>
      </div>

      <p
        v-if="showStatus"
        class="text-sm text-neutral-600"
        role="status"
        aria-live="polite"
      >
        <template v-if="statusKind === 'reverted'">
          Selection reverted to last applied value.
        </template>
        <template v-else>
          {{ mode === "single" ? "Applied date:" : "Applied range:" }}
          <span class="font-semibold text-neutral-900">{{ appliedLabel }}</span>
          <template v-if="appliedPresetLabel"> ({{ appliedPresetLabel }})</template>
        </template>
      </p>
    </div>

    <!-- Native Popover Summary -->
    <div
      v-if="showTrigger && popover"
      :id="resolvedPopoverId"
      popover
      class="m-auto p-6 rounded-2xl bg-white shadow-2xl border border-neutral-200 text-sm text-neutral-700 max-w-sm"
    >
      <div class="flex flex-col gap-3">
        <div class="flex items-center justify-between gap-4">
          <span class="font-semibold text-neutral-900">Quick popover summary</span>
          <button
            type="button"
            :popovertarget="resolvedPopoverId"
            popovertargetaction="hide"
            class="btn-close-x"
            aria-label="Close popover"
          >
            <Icon name="general/x-close" size="sm" />
          </button>
        </div>
        <p class="text-neutral-600">
          Current selection:
          <strong class="font-semibold text-neutral-900">{{ appliedLabel }}</strong><template v-if="appliedPresetLabel"> ({{ appliedPresetLabel }})</template>.
        </p>
        <p class="text-neutral-600">
          Use the inline {{ isDual ? "dual-calendar" : "calendar" }} below to pick
          {{ mode === "single" ? "a date" : "a custom range or preset" }}, then click
          <strong>Apply</strong>. Press
          <kbd class="px-1.5 py-0.5 rounded bg-neutral-100 border border-neutral-200 text-xs">Esc</kbd>
          or click outside to dismiss.
        </p>
      </div>
    </div>

    <!-- Main Picker Surface: Dual Range Layout -->
    <div
      v-if="isDual"
      role="region"
      :aria-label="rootAriaLabel"
      class="w-fit max-w-full bg-white rounded-2xl shadow-xl border border-neutral-200 flex flex-col md:flex-row items-stretch overflow-hidden"
    >
      <!-- Preset Sidebar -->
      <aside
        v-if="showPresets"
        class="w-full md:w-36 2xl:w-40 px-3 py-3 border-b md:border-b-0 md:border-r border-neutral-200 flex md:flex-col gap-0.5 overflow-x-auto md:overflow-x-visible shrink-0"
        aria-label="Date range presets"
      >
        <button
          v-for="preset in DP_PRESETS"
          :key="preset.id"
          type="button"
          :aria-pressed="draftPreset === preset.id ? 'true' : 'false'"
          :class="getPresetButtonClasses(preset)"
          @click="applyPreset(preset)"
        >
          {{ preset.label }}
        </button>
      </aside>

      <!-- Dual Month Grids + Footer -->
      <div class="flex flex-col min-w-0">
        <div
          class="flex flex-col sm:flex-row items-start"
          @mouseleave="clearPreview"
        >
          <div
            v-for="panel in monthPanels"
            :key="panel.offset"
            :class="[
              'w-full sm:w-auto px-3.5 py-4 2xl:px-6 2xl:py-5 flex flex-col gap-3',
              panel.offset === 0 && 'sm:border-r sm:border-neutral-200',
            ]"
          >
            <!-- Month Header -->
            <div class="flex items-center justify-between">
              <button
                v-if="panel.offset === 0"
                type="button"
                class="btn btn-tertiary btn-icon-sm rounded-md text-neutral-500"
                aria-label="Previous month"
                @click="prevMonth"
              >
                <Icon name="arrows/chevron-right" size="md" class="rotate-180" />
              </button>
              <span v-else class="size-8" aria-hidden="true" />

              <span class="text-sm font-semibold text-neutral-700" aria-live="polite">
                {{ panel.label }}
              </span>

              <button
                v-if="panel.offset === monthPanels.length - 1"
                type="button"
                class="btn btn-tertiary btn-icon-sm rounded-md text-neutral-500"
                aria-label="Next month"
                @click="nextMonth"
              >
                <Icon name="arrows/chevron-right" size="md" />
              </button>
              <span v-else class="size-8" aria-hidden="true" />
            </div>

            <!-- 6-Week Fixed Calendar Grid (zero gap for seamless range band) -->
            <div
              class="grid grid-cols-7 gap-0 text-center"
              role="grid"
              :aria-label="panel.label"
            >
              <div role="row" class="contents">
                <span
                  v-for="dow in DP_DAY_NAMES"
                  :key="dow"
                  role="columnheader"
                  :class="[cellSizeClass, 'inline-flex items-center justify-center text-sm font-medium text-neutral-700']"
                >
                  {{ dow }}
                </span>
              </div>

              <div
                v-for="(week, weekIdx) in panel.weeks"
                :key="`${panel.year}-${panel.month}-w${weekIdx}`"
                role="row"
                class="contents"
              >
                <div
                  v-for="cell in week"
                  :key="cell.iso"
                  role="gridcell"
                  :class="getWrapperClasses(cell)"
                  @mouseenter="cell.outside ? clearPreview() : undefined"
                >
                  <span
                    v-if="cell.outside"
                    :class="[cellSizeClass, 'inline-flex items-center justify-center text-sm text-neutral-400 cursor-default select-none']"
                    aria-hidden="true"
                  >
                    {{ cell.day }}
                  </span>
                  <button
                    v-else
                    type="button"
                    :data-dp-iso="cell.iso"
                    :tabindex="interactive ? (cell.iso === panel.tabStopIso ? 0 : -1) : undefined"
                    :aria-label="formatIsoAriaLabel(cell.iso)"
                    :aria-pressed="isRangeStart(cell.iso) || isRangeEnd(cell.iso) ? 'true' : 'false'"
                    :aria-current="isTodayDate(cell.iso) ? 'date' : undefined"
                    :class="getDayButtonClasses(cell)"
                    @click="selectDay(cell.iso)"
                    @mouseenter="onDayPreview(cell.iso)"
                    @focusin="onDayFocus(cell.iso)"
                    @keydown="onDayKeydown($event, cell.iso)"
                  >
                    <span>{{ cell.day }}</span>
                    <span
                      v-if="hasDot(cell.iso)"
                      :class="dotClass"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Dual Footer -->
        <div
          v-if="showFooter"
          class="p-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3"
        >
          <div class="flex items-center gap-2">
            <div class="input-control input-sm w-28 2xl:w-32 px-2.5 2xl:px-3">
              <input
                type="text"
                readonly
                :value="startInputValue"
                placeholder="Select date"
                :aria-label="interactive ? 'Interactive start date' : 'Start date'"
                class="input-native text-sm text-neutral-900"
              />
            </div>
            <span class="text-sm text-neutral-500">–</span>
            <div class="input-control input-sm w-28 2xl:w-32 px-2.5 2xl:px-3">
              <input
                type="text"
                readonly
                :value="endInputValue"
                placeholder="Select date"
                :aria-label="interactive ? 'Interactive end date' : 'End date'"
                class="input-native text-sm text-neutral-900"
              />
            </div>
          </div>
          <div class="flex items-center gap-2.5">
            <button
              type="button"
              class="btn btn-secondary btn-md"
              @click="revertCancel"
            >
              Cancel
            </button>
            <button
              type="button"
              class="btn btn-primary btn-md"
              @click="commitApply"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Picker Surface: Compact Range / Single Date Layout -->
    <div
      v-else-if="isCompactLayout"
      role="region"
      :aria-label="rootAriaLabel"
      class="w-full max-w-80 bg-white rounded-2xl shadow-xl border border-neutral-200 flex flex-col overflow-hidden"
    >
      <div
        v-for="panel in monthPanels"
        :key="panel.offset"
        class="px-5 py-4 sm:px-6 sm:py-5 flex flex-col gap-3"
        @mouseleave="clearPreview"
      >
        <!-- Month Header -->
        <div class="flex items-center justify-between">
          <button
            type="button"
            class="btn btn-tertiary btn-icon-sm rounded-md text-neutral-500"
            aria-label="Previous month"
            @click="prevMonth"
          >
            <Icon name="arrows/chevron-right" size="md" class="rotate-180" />
          </button>
          <span class="text-sm font-semibold text-neutral-700" aria-live="polite">
            {{ panel.label }}
          </span>
          <button
            type="button"
            class="btn btn-tertiary btn-icon-sm rounded-md text-neutral-500"
            aria-label="Next month"
            @click="nextMonth"
          >
            <Icon name="arrows/chevron-right" size="md" />
          </button>
        </div>

        <!-- Compact Range Inputs + Inline Presets -->
        <template v-if="mode === 'range'">
          <div class="flex items-center gap-2">
            <div class="input-control input-sm flex-1 px-3">
              <input
                type="text"
                readonly
                :value="startInputValue"
                placeholder="Select date"
                :aria-label="interactive ? 'Interactive start date' : 'Start date'"
                class="input-native text-sm text-neutral-900"
              />
            </div>
            <span class="text-sm text-neutral-500">–</span>
            <div class="input-control input-sm flex-1 px-3">
              <input
                type="text"
                readonly
                :value="endInputValue"
                placeholder="Select date"
                :aria-label="interactive ? 'Interactive end date' : 'End date'"
                class="input-native text-sm text-neutral-900"
              />
            </div>
          </div>

          <div
            v-if="showPresets"
            class="flex items-center justify-around py-1 text-sm font-semibold text-brand-700"
          >
            <button
              v-for="preset in compactPresets"
              :key="preset.id"
              type="button"
              :aria-pressed="draftPreset === preset.id ? 'true' : 'false'"
              :class="getCompactPresetClasses(preset)"
              @click="applyPreset(preset)"
            >
              {{ preset.label }}
            </button>
          </div>
        </template>

        <!-- Single Date Input + Today Button -->
        <div v-else class="flex items-center gap-3">
          <div class="input-control input-sm flex-1 px-3">
            <input
              type="text"
              readonly
              :value="startInputValue"
              placeholder="Select date"
              :aria-label="interactive ? 'Interactive single date' : 'Selected date'"
              class="input-native text-sm text-neutral-900"
            />
          </div>
          <button
            type="button"
            class="btn btn-secondary btn-md"
            @click="jumpToToday"
          >
            Today
          </button>
        </div>

        <!-- 6-Week Fixed Calendar Grid -->
        <div
          class="grid grid-cols-7 gap-0 text-center text-sm"
          role="grid"
          :aria-label="panel.label"
        >
          <div role="row" class="contents">
            <span
              v-for="dow in DP_DAY_NAMES"
              :key="dow"
              role="columnheader"
              class="size-9 inline-flex items-center justify-center font-medium text-neutral-700"
            >
              {{ dow }}
            </span>
          </div>

          <div
            v-for="(week, weekIdx) in panel.weeks"
            :key="`${panel.year}-${panel.month}-w${weekIdx}`"
            role="row"
            class="contents"
          >
            <div
              v-for="cell in week"
              :key="cell.iso"
              role="gridcell"
              :class="getWrapperClasses(cell)"
              @mouseenter="cell.outside ? clearPreview() : undefined"
            >
              <span
                v-if="cell.outside"
                class="size-9 inline-flex items-center justify-center text-neutral-400 cursor-default select-none"
                aria-hidden="true"
              >
                {{ cell.day }}
              </span>
              <button
                v-else
                type="button"
                :data-dp-iso="cell.iso"
                :tabindex="interactive ? (cell.iso === panel.tabStopIso ? 0 : -1) : undefined"
                :aria-label="formatIsoAriaLabel(cell.iso)"
                :aria-pressed="isRangeStart(cell.iso) || isRangeEnd(cell.iso) ? 'true' : 'false'"
                :aria-current="isTodayDate(cell.iso) ? 'date' : undefined"
                :class="getDayButtonClasses(cell)"
                @click="selectDay(cell.iso)"
                @mouseenter="onDayPreview(cell.iso)"
                @focusin="onDayFocus(cell.iso)"
                @keydown="onDayKeydown($event, cell.iso)"
              >
                <span>{{ cell.day }}</span>
                <span
                  v-if="hasDot(cell.iso)"
                  :class="dotClass"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Compact / Single Footer -->
      <div
        v-if="showFooter"
        class="p-4 border-t border-neutral-200 grid grid-cols-2 gap-3"
      >
        <button
          type="button"
          class="btn btn-secondary btn-md w-full"
          @click="revertCancel"
        >
          Cancel
        </button>
        <button
          type="button"
          class="btn btn-primary btn-md w-full"
          @click="commitApply"
        >
          Apply
        </button>
      </div>
    </div>
  </div>
</template>
