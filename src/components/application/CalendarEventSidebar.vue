<script setup lang="ts">
import { computed, ref, watch } from "vue";
import Icon from "@/components/foundations/Icon.vue";
import {
  CALENDAR_GUEST_AVATARS,
  CALENDAR_MONTH_NAMES,
  CALENDAR_TODAY_ISO,
  CALENDAR_WEEKDAYS_MINI,
  addMonthsToDate,
  buildMonthGrid,
  formatEventDateHeader,
  formatLongDate,
  getIsoWeekNumber,
  parseIsoDate,
  type CalendarEvent,
} from "@/data/calendar";

const props = defineProps<{
  selectedDate: string;
  selectedEvent: CalendarEvent | null;
  dayEventCount: number;
  eventDates: Set<string>;
}>();

const emit = defineEmits<{
  (e: "select-date", iso: string): void;
  (e: "update-reminder", eventId: string, reminder: string): void;
}>();

const REMINDER_OPTIONS = [
  "5 min before",
  "10 min before",
  "15 min before",
  "30 min before",
  "1 hour before",
  "1 day before",
];

const miniMonth = ref({
  year: parseIsoDate(props.selectedDate).getFullYear(),
  monthIndex: parseIsoDate(props.selectedDate).getMonth(),
});

const showSettings = ref(false);

watch(
  () => props.selectedDate,
  (iso) => {
    const d = parseIsoDate(iso);
    miniMonth.value = { year: d.getFullYear(), monthIndex: d.getMonth() };
  }
);

watch(
  () => props.selectedEvent?.id,
  () => {
    showSettings.value = false;
  }
);

const miniTitle = computed(
  () => `${CALENDAR_MONTH_NAMES[miniMonth.value.monthIndex]} ${miniMonth.value.year}`
);

const miniCells = computed(() =>
  buildMonthGrid(miniMonth.value.year, miniMonth.value.monthIndex, CALENDAR_TODAY_ISO)
);

const weekNumber = computed(() => getIsoWeekNumber(props.selectedDate));

function shiftMiniMonth(delta: number) {
  miniMonth.value = addMonthsToDate(miniMonth.value.year, miniMonth.value.monthIndex, delta);
}

const eventTimeSummary = computed(() => {
  const ev = props.selectedEvent;
  if (!ev) return "";
  const range = ev.timeLabel
    ? ev.endTimeLabel
      ? `${ev.timeLabel} – ${ev.endTimeLabel}`
      : ev.timeLabel
    : "All day";
  const reminder = ev.reminder || "10 min before";
  return `${range} · ${reminder}`;
});

const parsedGuestParts = computed(() => {
  const raw = props.selectedEvent?.guests || "2 guests · 2 yes";
  const idx = raw.indexOf("·");
  if (idx === -1) return { lead: raw, rest: "" };
  return { lead: raw.slice(0, idx).trim(), rest: raw.slice(idx + 1).trim() };
});
</script>

<template>
  <aside
    aria-label="Mini calendar and event details"
    class="p-5 flex flex-col gap-5 bg-white border-t lg:border-t-0 lg:border-l border-neutral-200 min-w-0"
  >
    <!-- Mini-Month Calendar Picker -->
    <div class="flex flex-col gap-3 pb-4 border-b border-neutral-200">
      <div class="flex items-center justify-between gap-2">
        <button
          type="button"
          class="btn btn-icon-sm btn-tertiary focus-visible:outline-none focus-visible:focus-ring"
          aria-label="Previous mini calendar month"
          @click="shiftMiniMonth(-1)"
        >
          <Icon name="arrows/chevron-right" size="sm" class="text-neutral-600 rotate-180" />
        </button>
        <div class="flex items-center gap-2 min-w-0">
          <span class="text-sm font-semibold text-neutral-900 truncate">{{ miniTitle }}</span>
          <span class="badge badge-pill badge-sm badge-modern shrink-0">Week {{ weekNumber }}</span>
        </div>
        <button
          type="button"
          class="btn btn-icon-sm btn-tertiary focus-visible:outline-none focus-visible:focus-ring"
          aria-label="Next mini calendar month"
          @click="shiftMiniMonth(1)"
        >
          <Icon name="arrows/chevron-right" size="sm" class="text-neutral-600" />
        </button>
      </div>

      <div class="grid grid-cols-7 text-center text-[11px] font-medium text-neutral-500">
        <span v-for="wd in CALENDAR_WEEKDAYS_MINI" :key="wd">{{ wd }}</span>
      </div>

      <div class="grid grid-cols-7 text-center text-xs gap-y-1">
        <button
          v-for="cell in miniCells"
          :key="cell.iso"
          type="button"
          :aria-label="formatLongDate(cell.iso)"
          :aria-pressed="cell.iso === selectedDate"
          :aria-current="cell.isToday ? 'date' : undefined"
          :class="[
            'relative mx-auto size-7 rounded-full inline-flex items-center justify-center transition cursor-pointer focus-visible:outline-none focus-visible:focus-ring',
            cell.iso === selectedDate
              ? 'bg-brand-600 text-white font-semibold hover:bg-brand-700'
              : cell.outside
                ? 'text-neutral-400 hover:bg-neutral-100'
                : cell.isToday
                  ? 'text-brand-700 font-semibold bg-brand-50 hover:bg-brand-100'
                  : 'text-neutral-700 hover:bg-neutral-100',
          ]"
          @click="emit('select-date', cell.iso)"
        >
          <span>{{ cell.day }}</span>
          <span
            v-if="eventDates.has(cell.iso) && cell.iso !== selectedDate"
            class="absolute bottom-0.5 size-1 rounded-full bg-brand-500"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>

    <!-- Selected Event Details -->
    <template v-if="selectedEvent">
      <div class="flex flex-col gap-1.5 pb-4 border-b border-neutral-200">
        <div class="flex items-start justify-between gap-2">
          <h4 class="text-base font-semibold text-neutral-900 leading-6 break-words min-w-0">
            {{ selectedEvent.title }}
          </h4>
          <button
            type="button"
            class="btn btn-icon-sm btn-tertiary shrink-0 focus-visible:outline-none focus-visible:focus-ring"
            aria-label="Edit event reminder settings"
            :aria-expanded="showSettings"
            @click="showSettings = !showSettings"
          >
            <Icon name="general/settings-01" size="sm" class="text-neutral-500" />
          </button>
        </div>
        <p class="text-sm text-neutral-600">{{ formatEventDateHeader(selectedEvent.date) }}</p>
        <p class="text-sm text-neutral-600">{{ eventTimeSummary }}</p>

        <div
          v-if="showSettings"
          class="mt-2 p-2.5 rounded-lg bg-neutral-50 border border-neutral-200 flex flex-col gap-1.5"
        >
          <label class="text-xs font-medium text-neutral-700" :for="`reminder-${selectedEvent.id}`">
            Reminder
          </label>
          <select
            :id="`reminder-${selectedEvent.id}`"
            class="input-control input-sm px-2.5 text-xs bg-white text-neutral-900"
            :value="selectedEvent.reminder || '10 min before'"
            @change="
              emit(
                'update-reminder',
                selectedEvent.id,
                ($event.target as HTMLSelectElement).value
              )
            "
          >
            <option v-for="opt in REMINDER_OPTIONS" :key="opt" :value="opt">
              {{ opt }}
            </option>
          </select>
        </div>
      </div>

      <div class="flex flex-col gap-2.5 pb-4 border-b border-neutral-200">
        <div class="avatar-group avatar-group-sm">
          <div
            v-for="guest in CALENDAR_GUEST_AVATARS"
            :key="guest.name"
            class="avatar avatar-sm"
          >
            <img :src="guest.avatar" :alt="guest.name" class="avatar-img" />
          </div>
        </div>
        <p class="text-xs text-neutral-600">
          <strong class="text-neutral-900">{{ parsedGuestParts.lead }}</strong>
          <template v-if="parsedGuestParts.rest"> · {{ parsedGuestParts.rest }}</template>
        </p>
      </div>

      <div class="flex flex-col gap-1.5 text-sm text-neutral-600">
        <h5 class="font-semibold text-neutral-900">About this event</h5>
        <p class="leading-5">
          {{ selectedEvent.notes || "Scheduled calendar event with team members." }}
        </p>
        <a
          v-if="selectedEvent.zoomUrl"
          :href="selectedEvent.zoomUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="text-brand-700 font-medium underline break-all hover:text-brand-800 focus-visible:outline-none focus-visible:focus-ring rounded-xs"
        >
          {{ selectedEvent.zoomUrl }}
        </a>
      </div>
    </template>

    <div v-else class="flex flex-col gap-1.5 text-sm text-neutral-600">
      <h4 class="text-base font-semibold text-neutral-900">{{ formatEventDateHeader(selectedDate) }}</h4>
      <p class="text-xs text-neutral-500">
        {{ dayEventCount === 0 ? "No events scheduled for this day." : "Select an event to view details." }}
      </p>
    </div>
  </aside>
</template>
