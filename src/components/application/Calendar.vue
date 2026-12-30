<script setup lang="ts">
import { computed, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";
import CalendarEventSidebar from "@/components/application/CalendarEventSidebar.vue";
import {
  CALENDAR_CURRENT_TIME_TOP,
  CALENDAR_DAY_NAMES,
  CALENDAR_DAY_SHORT,
  CALENDAR_HOURS,
  CALENDAR_MONTH_NAMES,
  CALENDAR_MONTH_SHORT,
  CALENDAR_OVERFLOW_COUNTS,
  CALENDAR_TODAY_ISO,
  CALENDAR_TONE_STYLES,
  CALENDAR_WEEKDAYS,
  INITIAL_CALENDAR_EVENTS,
  addDaysIso,
  addMonthsIso,
  addMonthsToDate,
  buildMonthGrid,
  computeTimedEventLayout,
  findNextFreeSlot,
  formatEventDateHeader,
  formatHourDecimal,
  formatLongDate,
  formatShortDate,
  getIsoWeekNumber,
  getStartOfWeekIso,
  parseIsoDate,
  type CalendarEvent,
  type CalendarViewMode,
} from "@/data/calendar";

export interface Props {
  initialView?: CalendarViewMode;
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  initialView: "month",
  class: "",
});

const viewMode = ref<CalendarViewMode>(props.initialView);
const selectedDate = ref<string>(CALENDAR_TODAY_ISO);
const viewMonth = ref({ year: 2027, monthIndex: 0 }); // January 2027

const events = ref<CalendarEvent[]>(INITIAL_CALENDAR_EVENTS.map((ev) => ({ ...ev })));
const selectedEventId = ref<string>("ev-2027-01-08-demo");

const newTitle = ref("");
const addInputRef = ref<HTMLInputElement | null>(null);
const statusMessage = ref("");

const searchOpen = ref(false);
const searchQuery = ref("");

const viewModes: { id: CalendarViewMode; label: string; longLabel: string }[] = [
  { id: "month", label: "Month", longLabel: "Month view" },
  { id: "week", label: "Week", longLabel: "Week view" },
  { id: "day", label: "Day", longLabel: "Day view" },
];

const selectedDateObj = computed(() => parseIsoDate(selectedDate.value));
const selectedMonthShort = computed(() => CALENDAR_MONTH_SHORT[selectedDateObj.value.getMonth()]);
const selectedDayNumber = computed(() => selectedDateObj.value.getDate());
const activeDayBadgeLabel = computed(
  () =>
    `${CALENDAR_DAY_SHORT[selectedDateObj.value.getDay()]} ${CALENDAR_MONTH_SHORT[selectedDateObj.value.getMonth()]} ${selectedDateObj.value.getDate()}`
);

const weekStartIso = computed(() => getStartOfWeekIso(selectedDate.value));
const weekEndIso = computed(() => addDaysIso(weekStartIso.value, 6));
const weekNumber = computed(() => getIsoWeekNumber(selectedDate.value));

const weekDays = computed(() =>
  Array.from({ length: 7 }, (_, i) => {
    const iso = addDaysIso(weekStartIso.value, i);
    const d = parseIsoDate(iso);
    return {
      iso,
      label: CALENDAR_WEEKDAYS[i],
      day: d.getDate(),
      isToday: iso === CALENDAR_TODAY_ISO,
      isSelected: iso === selectedDate.value,
    };
  })
);

const monthCells = computed(() =>
  buildMonthGrid(viewMonth.value.year, viewMonth.value.monthIndex, CALENDAR_TODAY_ISO)
);

const headerTitle = computed(() => {
  if (viewMode.value === "day") {
    return `${CALENDAR_MONTH_NAMES[selectedDateObj.value.getMonth()]} ${selectedDateObj.value.getDate()}, ${selectedDateObj.value.getFullYear()}`;
  }
  return `${CALENDAR_MONTH_NAMES[viewMonth.value.monthIndex]} ${viewMonth.value.year}`;
});

const headerSubtitle = computed(() => {
  if (viewMode.value === "month") {
    const firstIso = `${viewMonth.value.year}-${String(viewMonth.value.monthIndex + 1).padStart(2, "0")}-01`;
    const lastDayNum = new Date(viewMonth.value.year, viewMonth.value.monthIndex + 1, 0).getDate();
    const lastIso = `${viewMonth.value.year}-${String(viewMonth.value.monthIndex + 1).padStart(2, "0")}-${String(lastDayNum).padStart(2, "0")}`;
    return `${formatShortDate(firstIso)} – ${formatShortDate(lastIso)}`;
  }
  if (viewMode.value === "week") {
    return `${formatShortDate(weekStartIso.value)} – ${formatShortDate(weekEndIso.value)}`;
  }
  return formatLongDate(selectedDate.value);
});

const viewStripTitle = computed(() => {
  const modeInfo = viewModes.find((m) => m.id === viewMode.value)!;
  return `${headerTitle.value} — ${modeInfo.longLabel}`;
});

const normalizedQuery = computed(() => searchQuery.value.trim().toLowerCase());

const filteredEvents = computed(() => {
  if (!normalizedQuery.value) return events.value;
  return events.value.filter(
    (ev) =>
      ev.title.toLowerCase().includes(normalizedQuery.value) ||
      (ev.notes && ev.notes.toLowerCase().includes(normalizedQuery.value))
  );
});

const eventsByDate = computed(() => {
  const map = new Map<string, CalendarEvent[]>();
  for (const ev of filteredEvents.value) {
    const list = map.get(ev.date);
    if (list) list.push(ev);
    else map.set(ev.date, [ev]);
  }
  for (const list of map.values()) {
    list.sort((a, b) => a.startHour - b.startHour);
  }
  return map;
});

const eventDateSet = computed(() => new Set(eventsByDate.value.keys()));

const selectedEvent = computed<CalendarEvent | null>(
  () => events.value.find((ev) => ev.id === selectedEventId.value) ?? null
);

const selectedDayEvents = computed(() => eventsByDate.value.get(selectedDate.value) ?? []);

const dayTimelineLayout = computed(() => computeTimedEventLayout(selectedDayEvents.value));

function getWeekDayLayout(iso: string) {
  return computeTimedEventLayout(eventsByDate.value.get(iso) ?? []);
}

function getMonthVisibleEvents(iso: string): CalendarEvent[] {
  const list = eventsByDate.value.get(iso) ?? [];
  const base = list.filter((ev) => !ev.isUserCreated).slice(0, 3);
  const created = list.filter((ev) => ev.isUserCreated);
  return [...base, ...created];
}

function getMonthOverflowCount(iso: string): number {
  if (normalizedQuery.value) {
    const total = (eventsByDate.value.get(iso) ?? []).filter((e) => !e.isUserCreated).length;
    return Math.max(0, total - 3);
  }
  const extraFromData = CALENDAR_OVERFLOW_COUNTS[iso] ?? 0;
  const totalBase = (eventsByDate.value.get(iso) ?? []).filter((e) => !e.isUserCreated).length;
  return extraFromData + Math.max(0, totalBase - 3);
}

function formatEventTitle(ev: CalendarEvent): string {
  return ev.personal ? `• ${ev.title}` : ev.title;
}

function formatEventRange(ev: CalendarEvent): string {
  if (!ev.timeLabel) return "All day";
  return ev.endTimeLabel ? `${ev.timeLabel} – ${ev.endTimeLabel}` : ev.timeLabel;
}

function formatEventAriaLabel(ev: CalendarEvent): string {
  const when = formatEventDateHeader(ev.date);
  return `${ev.title}, ${when}, ${formatEventRange(ev)}`;
}

function syncViewMonthFromDate(iso: string) {
  const d = parseIsoDate(iso);
  viewMonth.value = { year: d.getFullYear(), monthIndex: d.getMonth() };
}

function navigate(delta: -1 | 0 | 1) {
  if (delta === 0) {
    selectedDate.value = CALENDAR_TODAY_ISO;
    syncViewMonthFromDate(CALENDAR_TODAY_ISO);
    statusMessage.value = "Returned to today, Friday, January 8, 2027.";
    return;
  }

  if (viewMode.value === "month") {
    viewMonth.value = addMonthsToDate(viewMonth.value.year, viewMonth.value.monthIndex, delta);
    selectedDate.value = addMonthsIso(selectedDate.value, delta);
  } else if (viewMode.value === "week") {
    selectedDate.value = addDaysIso(selectedDate.value, delta * 7);
    syncViewMonthFromDate(selectedDate.value);
  } else {
    selectedDate.value = addDaysIso(selectedDate.value, delta);
    syncViewMonthFromDate(selectedDate.value);
  }
}

const navPrevLabel = computed(() =>
  viewMode.value === "month"
    ? "Previous month"
    : viewMode.value === "week"
      ? "Previous week"
      : "Previous day"
);

const navNextLabel = computed(() =>
  viewMode.value === "month"
    ? "Next month"
    : viewMode.value === "week"
      ? "Next week"
      : "Next day"
);

function selectDate(iso: string, switchToDay = false) {
  selectedDate.value = iso;
  syncViewMonthFromDate(iso);
  const firstOnDay = (eventsByDate.value.get(iso) ?? [])[0];
  if (firstOnDay) {
    selectedEventId.value = firstOnDay.id;
  }
  if (switchToDay) {
    viewMode.value = "day";
  }
}

function selectEvent(ev: CalendarEvent) {
  selectedEventId.value = ev.id;
  selectedDate.value = ev.date;
  syncViewMonthFromDate(ev.date);
}

function openEventInDayView() {
  if (selectedEvent.value) {
    selectedDate.value = selectedEvent.value.date;
    syncViewMonthFromDate(selectedEvent.value.date);
  }
  viewMode.value = "day";
}

function updateEventReminder(eventId: string, reminder: string) {
  const target = events.value.find((ev) => ev.id === eventId);
  if (target) {
    target.reminder = reminder;
    statusMessage.value = `Reminder updated to ${reminder} for "${target.title}".`;
  }
}

function focusAddEventInput() {
  addInputRef.value?.scrollIntoView({ behavior: "smooth", block: "center" });
  addInputRef.value?.focus();
}

function toggleSearch() {
  searchOpen.value = !searchOpen.value;
  if (!searchOpen.value) {
    searchQuery.value = "";
  }
}

function addEvent() {
  const title = newTitle.value.trim();
  if (!title) return;

  const existingForDay = events.value.filter((ev) => ev.date === selectedDate.value);
  const slot = findNextFreeSlot(existingForDay, 1);
  const startLabel = formatHourDecimal(slot.startHour);
  const endLabel = formatHourDecimal(slot.startHour + slot.durationHrs);

  const newEv: CalendarEvent = {
    id: `ev-user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    date: selectedDate.value,
    title,
    timeLabel: startLabel,
    endTimeLabel: endLabel,
    startHour: slot.startHour,
    durationHrs: slot.durationHrs,
    tone: "emerald",
    reminder: "10 min before",
    guests: "3 guests · 3 yes",
    notes: `Custom event added to ${formatEventDateHeader(selectedDate.value)}: ${title}.`,
    isUserCreated: true,
  };

  events.value.push(newEv);
  selectedEventId.value = newEv.id;
  newTitle.value = "";
  statusMessage.value = `Added "${newEv.title}" on ${formatShortDate(selectedDate.value)} at ${startLabel}.`;
}

function timedBlockStyle(top: number, height: number, leftPct: number, widthPct: number) {
  return {
    top: `${top}px`,
    height: `${height}px`,
    left: `calc(${leftPct}% + 3px)`,
    width: `calc(${widthPct}% - 6px)`,
  };
}

const addPlaceholder = computed(
  () =>
    `New event on ${CALENDAR_MONTH_SHORT[selectedDateObj.value.getMonth()]} ${selectedDateObj.value.getDate()}...`
);

const selectedEventDateLabel = computed(() =>
  selectedEvent.value ? formatEventDateHeader(selectedEvent.value.date) : ""
);

const dayShortName = computed(() => CALENDAR_DAY_NAMES[selectedDateObj.value.getDay()]);
</script>

<template>
  <div
    :class="[
      'rounded-2xl border border-neutral-200 bg-white shadow-xs overflow-hidden flex flex-col w-full',
      props.class,
    ]"
  >
    <!-- Primary Calendar Header / Toolbar -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-4 sm:px-6 py-4">
      <div class="flex items-center gap-3 min-w-0">
        <div
          class="flex flex-col items-center justify-center w-12 sm:w-14 rounded-lg border border-neutral-200 overflow-hidden text-center shrink-0"
          aria-hidden="true"
        >
          <span class="w-full bg-neutral-50 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-500 border-b border-neutral-200">
            {{ selectedMonthShort }}
          </span>
          <span class="py-0.5 text-base font-bold text-neutral-900 leading-5">
            {{ selectedDayNumber }}
          </span>
        </div>
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <h3 class="text-base sm:text-lg font-semibold text-neutral-900 leading-6 truncate">
              {{ headerTitle }}
            </h3>
            <span class="badge badge-pill badge-sm badge-modern shrink-0">
              Week {{ weekNumber }}
            </span>
          </div>
          <p class="text-xs sm:text-sm text-neutral-600 truncate">{{ headerSubtitle }}</p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          :class="[
            'btn btn-icon-sm btn-tertiary focus-visible:outline-none focus-visible:focus-ring',
            searchOpen && 'bg-neutral-100 text-neutral-900',
          ]"
          aria-label="Search events"
          :aria-expanded="searchOpen"
          @click="toggleSearch"
        >
          <Icon name="general/search-lg" size="sm" class="text-neutral-500" />
        </button>

        <div class="btn-group btn-group-sm" role="group" aria-label="Calendar navigation">
          <button
            type="button"
            class="btn-group-item px-2 focus-visible:outline-none focus-visible:focus-ring"
            :aria-label="navPrevLabel"
            @click="navigate(-1)"
          >
            <Icon name="arrows/chevron-right" size="sm" class="text-neutral-600 rotate-180" />
          </button>
          <button
            type="button"
            class="btn-group-item focus-visible:outline-none focus-visible:focus-ring"
            @click="navigate(0)"
          >
            Today
          </button>
          <button
            type="button"
            class="btn-group-item px-2 focus-visible:outline-none focus-visible:focus-ring"
            :aria-label="navNextLabel"
            @click="navigate(1)"
          >
            <Icon name="arrows/chevron-right" size="sm" class="text-neutral-600" />
          </button>
        </div>

        <div class="btn-group btn-group-sm" role="group" aria-label="Calendar view">
          <button
            v-for="mode in viewModes"
            :key="mode.id"
            type="button"
            :class="[
              'btn-group-item focus-visible:outline-none focus-visible:focus-ring',
              viewMode === mode.id && 'is-active',
            ]"
            :aria-pressed="viewMode === mode.id"
            @click="viewMode = mode.id"
          >
            {{ mode.label }}
          </button>
        </div>

        <button
          type="button"
          class="btn btn-sm btn-primary focus-visible:outline-none focus-visible:focus-ring"
          @click="focusAddEventInput"
        >
          <Icon name="general/plus" size="sm" />
          <span>Add event</span>
        </button>
      </div>
    </div>

    <!-- Collapsible Live Search Bar -->
    <div
      v-if="searchOpen"
      class="px-4 sm:px-6 py-2.5 border-b border-neutral-200 bg-neutral-50 flex flex-wrap items-center gap-2"
    >
      <div class="input-control input-sm px-3 flex-1 min-w-[180px] bg-white flex items-center gap-2">
        <Icon name="general/search-lg" size="xs" class="text-neutral-400 shrink-0" />
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Filter events by title or notes..."
          aria-label="Filter calendar events"
          class="input-native min-w-0 flex-1 text-sm"
        />
      </div>
      <span class="text-xs text-neutral-600">
        {{ filteredEvents.length }} {{ filteredEvents.length === 1 ? "match" : "matches" }}
      </span>
      <button
        v-if="searchQuery"
        type="button"
        class="btn btn-sm btn-secondary focus-visible:outline-none focus-visible:focus-ring"
        @click="searchQuery = ''"
      >
        Clear
      </button>
    </div>

    <!-- Active View Sub-header Strip -->
    <div class="px-4 sm:px-6 py-2.5 border-b border-neutral-200 bg-white flex flex-wrap items-center justify-between gap-2">
      <span class="text-sm font-semibold text-neutral-900">{{ viewStripTitle }}</span>
      <span class="badge badge-pill badge-sm badge-brand">{{ activeDayBadgeLabel }}</span>
    </div>

    <!-- 1. MONTH VIEW -->
    <div v-if="viewMode === 'month'" class="overflow-x-auto">
      <div class="min-w-[680px]">
        <div class="grid grid-cols-7 border-b border-neutral-200 bg-neutral-50">
          <div
            v-for="(w, wIdx) in CALENDAR_WEEKDAYS"
            :key="w"
            :class="[
              'py-2 text-center text-xs font-medium text-neutral-600 border-neutral-200',
              wIdx < 6 && 'border-r',
            ]"
          >
            {{ w }}
          </div>
        </div>
        <div class="grid grid-cols-7">
          <div
            v-for="(cell, idx) in monthCells"
            :key="cell.iso"
            :class="[
              'min-h-28 p-1.5 flex flex-col gap-1 border-neutral-200 min-w-0',
              (idx + 1) % 7 !== 0 && 'border-r',
              idx < monthCells.length - 7 && 'border-b',
              cell.outside ? 'bg-neutral-50' : 'bg-white',
            ]"
          >
            <div class="flex items-center justify-between px-0.5">
              <button
                type="button"
                :aria-label="`${formatLongDate(cell.iso)}`"
                :aria-pressed="cell.iso === selectedDate"
                :aria-current="cell.isToday ? 'date' : undefined"
                :class="[
                  'inline-flex size-6 items-center justify-center rounded-full text-xs transition cursor-pointer focus-visible:outline-none focus-visible:focus-ring',
                  cell.iso === selectedDate || cell.isToday
                    ? 'bg-brand-600 text-white font-semibold'
                    : cell.outside
                      ? 'text-neutral-400 font-medium hover:bg-neutral-200/60'
                      : 'text-neutral-700 font-medium hover:bg-neutral-100',
                ]"
                @click="selectDate(cell.iso)"
              >
                {{ cell.day }}
              </button>
            </div>

            <button
              v-for="ev in getMonthVisibleEvents(cell.iso)"
              :key="ev.id"
              type="button"
              :aria-label="formatEventAriaLabel(ev)"
              :aria-pressed="selectedEventId === ev.id"
              :class="[
                'w-full px-1.5 py-0.5 rounded border flex items-center justify-between gap-1 text-[11px] leading-4 text-left transition cursor-pointer focus-visible:outline-none focus-visible:focus-ring',
                CALENDAR_TONE_STYLES[ev.tone].card,
                CALENDAR_TONE_STYLES[ev.tone].hover,
                cell.outside && 'opacity-50',
                selectedEventId === ev.id && 'ring-2 ring-brand-500 ring-offset-0 z-10',
              ]"
              @click="selectEvent(ev)"
            >
              <span class="font-semibold truncate min-w-0">{{ formatEventTitle(ev) }}</span>
              <span
                v-if="ev.timeLabel"
                :class="['shrink-0 text-[10px]', CALENDAR_TONE_STYLES[ev.tone].time]"
              >
                {{ ev.timeLabel.replace(" AM", "a").replace(" PM", "p") }}
              </span>
            </button>

            <button
              v-if="getMonthOverflowCount(cell.iso) > 0"
              type="button"
              :class="[
                'self-start text-[11px] font-medium text-neutral-500 hover:text-brand-700 px-1 rounded-xs transition cursor-pointer focus-visible:outline-none focus-visible:focus-ring',
                cell.outside && 'opacity-50',
              ]"
              :aria-label="`View ${getMonthOverflowCount(cell.iso)} more events on ${formatLongDate(cell.iso)}`"
              @click="selectDate(cell.iso, true)"
            >
              {{ getMonthOverflowCount(cell.iso) }} more...
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 2. WEEK VIEW (Time Grid + 2:20 PM Indicator Line) -->
    <div v-else-if="viewMode === 'week'" class="overflow-x-auto">
      <div class="min-w-[680px]">
        <div class="grid grid-cols-[64px_repeat(7,minmax(0,1fr))] border-b border-neutral-200 bg-neutral-50 text-xs font-medium text-neutral-600">
          <div class="py-2.5 border-r border-neutral-200" />
          <button
            v-for="(wd, wIdx) in weekDays"
            :key="wd.iso"
            type="button"
            :aria-label="formatLongDate(wd.iso)"
            :aria-pressed="wd.isSelected"
            :class="[
              'py-2 text-center border-neutral-200 flex items-center justify-center gap-1 transition cursor-pointer hover:bg-neutral-100/80 focus-visible:outline-none focus-visible:focus-ring',
              wIdx < 6 && 'border-r',
              wd.isSelected && 'text-neutral-900 font-semibold',
            ]"
            @click="selectDate(wd.iso)"
          >
            <span>{{ wd.label }}</span>
            <span
              v-if="wd.isToday || wd.isSelected"
              class="size-5 rounded-full bg-brand-600 text-white inline-flex items-center justify-center font-semibold"
            >
              {{ wd.day }}
            </span>
            <span v-else>{{ wd.day }}</span>
          </button>
        </div>

        <div class="relative grid grid-cols-[64px_repeat(7,minmax(0,1fr))] h-[512px]">
          <div class="border-r border-neutral-200 flex flex-col text-right text-xs text-neutral-500">
            <div
              v-for="(hr, hIdx) in CALENDAR_HOURS"
              :key="hr"
              :class="['h-16 pr-2 pt-1 border-neutral-100', hIdx < CALENDAR_HOURS.length - 1 && 'border-b']"
            >
              {{ hr }}
            </div>
          </div>

          <div
            v-for="(wd, wIdx) in weekDays"
            :key="wd.iso"
            :class="[
              'relative border-neutral-200 bg-[linear-gradient(to_bottom,#f5f5f5_1px,transparent_1px)] bg-[length:100%_64px] min-w-0',
              wIdx < 6 && 'border-r',
            ]"
          >
            <button
              v-for="item in getWeekDayLayout(wd.iso)"
              :key="item.event.id"
              type="button"
              :style="timedBlockStyle(item.top, item.height, item.leftPct, item.widthPct)"
              :aria-label="formatEventAriaLabel(item.event)"
              :aria-pressed="selectedEventId === item.event.id"
              :class="[
                'absolute rounded-md border text-xs overflow-hidden text-left transition cursor-pointer focus-visible:outline-none focus-visible:focus-ring',
                item.compact
                  ? 'px-1.5 py-1 flex items-center justify-between gap-1'
                  : 'p-1.5 flex flex-col justify-start',
                CALENDAR_TONE_STYLES[item.event.tone].card,
                CALENDAR_TONE_STYLES[item.event.tone].hover,
                selectedEventId === item.event.id && 'ring-2 ring-brand-500 z-10',
              ]"
              @click="selectEvent(item.event)"
            >
              <span class="font-semibold truncate min-w-0">{{ formatEventTitle(item.event) }}</span>
              <span
                v-if="item.event.timeLabel"
                :class="[
                  'text-[11px] truncate shrink-0',
                  CALENDAR_TONE_STYLES[item.event.tone].time,
                ]"
              >
                {{ item.compact ? item.event.timeLabel.replace(" AM", "").replace(" PM", "") : formatEventRange(item.event) }}
              </span>
            </button>
          </div>

          <!-- Current Time Indicator Line at 2:20 PM -->
          <div
            class="pointer-events-none absolute inset-x-0 flex items-center z-20"
            :style="{ top: `${CALENDAR_CURRENT_TIME_TOP}px` }"
            aria-label="Current time 2:20 PM"
          >
            <span class="w-16 pr-2 text-right text-[11px] font-semibold text-brand-600 bg-white">
              2:20 PM
            </span>
            <span class="size-2 rounded-full bg-brand-600 -ml-1 shrink-0" />
            <span class="flex-1 h-0.5 bg-brand-600" />
          </div>
        </div>
      </div>
    </div>

    <!-- 3. DAY VIEW (Timeline + 2:20 PM Indicator Line + 340px Sidebar) -->
    <div v-else class="grid lg:grid-cols-[minmax(0,1fr)_340px]">
      <div class="relative grid grid-cols-[64px_minmax(0,1fr)] h-[512px] min-w-0">
        <div class="border-r border-neutral-200 flex flex-col text-right text-xs text-neutral-500">
          <div
            v-for="(hr, hIdx) in CALENDAR_HOURS"
            :key="hr"
            :class="['h-16 pr-2 pt-1 border-neutral-100', hIdx < CALENDAR_HOURS.length - 1 && 'border-b']"
          >
            {{ hr }}
          </div>
        </div>
        <div class="relative bg-[linear-gradient(to_bottom,#f5f5f5_1px,transparent_1px)] bg-[length:100%_64px] min-w-0">
          <button
            v-for="item in dayTimelineLayout"
            :key="item.event.id"
            type="button"
            :style="timedBlockStyle(item.top, item.height, item.leftPct, item.widthPct)"
            :aria-label="formatEventAriaLabel(item.event)"
            :aria-pressed="selectedEventId === item.event.id"
            :class="[
              'absolute rounded-md border text-xs overflow-hidden text-left transition cursor-pointer focus-visible:outline-none focus-visible:focus-ring',
              item.compact
                ? 'px-2.5 py-1 flex items-center justify-between gap-2'
                : 'p-2.5 flex flex-col justify-start gap-0.5',
              CALENDAR_TONE_STYLES[item.event.tone].card,
              CALENDAR_TONE_STYLES[item.event.tone].hover,
              selectedEventId === item.event.id && 'ring-2 ring-brand-500 z-10',
            ]"
            @click="selectEvent(item.event)"
          >
            <span class="font-semibold truncate min-w-0">{{ formatEventTitle(item.event) }}</span>
            <span
              v-if="item.event.timeLabel"
              :class="[
                'text-[11px] truncate shrink-0',
                CALENDAR_TONE_STYLES[item.event.tone].time,
              ]"
            >
              {{ formatEventRange(item.event) }}
            </span>
          </button>

          <p
            v-if="dayTimelineLayout.length === 0"
            class="absolute inset-x-4 top-6 text-xs text-neutral-500"
          >
            No timed events scheduled between 9 AM and 5 PM on {{ dayShortName }}.
          </p>
        </div>

        <!-- Current Time Indicator Line at 2:20 PM -->
        <div
          class="pointer-events-none absolute inset-x-0 flex items-center z-20"
          :style="{ top: `${CALENDAR_CURRENT_TIME_TOP}px` }"
          aria-label="Current time 2:20 PM"
        >
          <span class="w-16 pr-2 text-right text-[11px] font-semibold text-brand-600 bg-white">
            2:20 PM
          </span>
          <span class="size-2 rounded-full bg-brand-600 -ml-1 shrink-0" />
          <span class="flex-1 h-0.5 bg-brand-600" />
        </div>
      </div>

      <CalendarEventSidebar
        :selected-date="selectedDate"
        :selected-event="selectedEvent"
        :day-event-count="selectedDayEvents.length"
        :event-dates="eventDateSet"
        @select-date="selectDate($event)"
        @update-reminder="updateEventReminder"
      />
    </div>

    <!-- Selected Event Inspector Strip (visible in Month & Week views) -->
    <div
      v-if="viewMode !== 'day' && selectedEvent"
      class="border-t border-neutral-200 bg-neutral-50/70 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3"
    >
      <div class="flex items-start gap-2.5 min-w-0">
        <span
          :class="['mt-1.5 size-2 rounded-full shrink-0', CALENDAR_TONE_STYLES[selectedEvent.tone].dot]"
          aria-hidden="true"
        />
        <div class="min-w-0 text-xs">
          <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span class="font-semibold text-neutral-900">{{ selectedEvent.title }}</span>
            <span class="text-neutral-500">·</span>
            <span class="text-neutral-600">{{ selectedEventDateLabel }}</span>
            <span class="text-neutral-500">·</span>
            <span :class="CALENDAR_TONE_STYLES[selectedEvent.tone].time">
              {{ formatEventRange(selectedEvent) }}
            </span>
          </div>
          <p v-if="selectedEvent.guests || selectedEvent.notes" class="text-neutral-500 truncate mt-0.5">
            {{ selectedEvent.guests }}
            <template v-if="selectedEvent.guests && selectedEvent.notes"> — </template>
            {{ selectedEvent.notes }}
          </p>
        </div>
      </div>
      <button
        type="button"
        class="btn btn-sm btn-secondary shrink-0 focus-visible:outline-none focus-visible:focus-ring"
        @click="openEventInDayView"
      >
        Open in Day view
      </button>
    </div>

    <!-- Add Event Form Footer -->
    <div class="border-t border-neutral-200 bg-white px-4 sm:px-6 py-3.5 flex flex-col gap-2">
      <form class="flex flex-wrap items-center gap-2" @submit.prevent="addEvent">
        <div class="input-control input-sm px-3 flex-1 min-w-[200px]">
          <input
            ref="addInputRef"
            v-model="newTitle"
            type="text"
            required
            :placeholder="addPlaceholder"
            aria-label="New event title"
            class="input-native min-w-0 flex-1 text-sm"
          />
        </div>
        <button
          type="submit"
          class="btn btn-sm btn-primary shrink-0 focus-visible:outline-none focus-visible:focus-ring"
        >
          <Icon name="general/plus" size="sm" />
          <span>Add event</span>
        </button>
      </form>
      <p v-if="statusMessage" role="status" aria-live="polite" class="text-xs text-emerald-700 font-medium">
        {{ statusMessage }}
      </p>
    </div>
  </div>
</template>
