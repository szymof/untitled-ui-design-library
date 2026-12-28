<script setup lang="ts">
import { computed, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

const year = ref(2026);
const month = ref(11); // December (0-indexed)
const startDay = ref<number | null>(10);
const endDay = ref<number | null>(16);
const activePreset = ref<string>("This week");

const presets = [
  { label: "Today", start: 27, end: 27 },
  { label: "Yesterday", start: 26, end: 26 },
  { label: "This week", start: 21, end: 27 },
  { label: "Last week", start: 10, end: 16 },
  { label: "This month", start: 1, end: 31 },
  { label: "First half", start: 1, end: 15 },
];

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const daysOfWeek = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const daysInMonth = computed(() => new Date(year.value, month.value + 1, 0).getDate());
const prevMonthDays = computed(() => new Date(year.value, month.value, 0).getDate());
const firstWeekdayOffset = computed(() => {
  const d = new Date(year.value, month.value, 1).getDay();
  return d === 0 ? 6 : d - 1;
});
const leadingDays = computed(() =>
  Array.from({ length: firstWeekdayOffset.value }, (_, i) => prevMonthDays.value - firstWeekdayOffset.value + 1 + i)
);
const trailingDaysCount = computed(() => {
  const total = firstWeekdayOffset.value + daysInMonth.value;
  return (7 - (total % 7)) % 7;
});
const todayDay = computed(() => (year.value === 2026 && month.value === 11 ? 27 : -1));

function prevMonth() {
  if (month.value === 0) {
    month.value = 11;
    year.value -= 1;
  } else {
    month.value -= 1;
  }
}

function nextMonth() {
  if (month.value === 11) {
    month.value = 0;
    year.value += 1;
  } else {
    month.value += 1;
  }
}

function pickDay(day: number) {
  activePreset.value = "";
  if (startDay.value === null || (startDay.value !== null && endDay.value !== null)) {
    startDay.value = day;
    endDay.value = null;
  } else if (day < startDay.value) {
    endDay.value = startDay.value;
    startDay.value = day;
  } else {
    endDay.value = day;
  }
}

function applyPreset(preset: { label: string; start: number; end: number }) {
  activePreset.value = preset.label;
  year.value = 2026;
  month.value = 11;
  startDay.value = preset.start;
  endDay.value = preset.end;
}

function isSelected(day: number) {
  return day === startDay.value || day === endDay.value;
}

function isInRange(day: number) {
  if (startDay.value === null || endDay.value === null) return false;
  return day > startDay.value && day < endDay.value;
}
</script>

<template>
  <div class="w-full max-w-xl bg-white rounded-2xl shadow-xl border border-neutral-200 flex flex-col sm:flex-row overflow-hidden">
    <aside class="w-full sm:w-40 px-3 py-3 border-b sm:border-b-0 sm:border-r border-neutral-200 flex sm:flex-col gap-0.5 overflow-x-auto" aria-label="Date range presets">
      <button
        v-for="p in presets"
        :key="p.label"
        type="button"
        :class="[
          'px-3 py-2 rounded-md text-left text-sm font-medium whitespace-nowrap transition-colors cursor-pointer',
          activePreset === p.label
            ? 'bg-neutral-50 text-neutral-900 font-semibold'
            : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900',
        ]"
        @click="applyPreset(p)"
      >
        {{ p.label }}
      </button>
    </aside>

    <div class="flex-1 flex flex-col">
      <div class="px-6 py-5 space-y-3">
        <div class="flex items-center justify-between">
          <button type="button" class="btn btn-tertiary btn-icon-sm rounded-md text-neutral-500 hover:bg-neutral-100" aria-label="Poprzedni miesiąc" @click="prevMonth">
            <Icon name="arrows/arrows-24" size="sm" />
          </button>
          <span class="text-sm font-semibold text-neutral-700">
            {{ monthNames[month] }} {{ year }}
          </span>
          <button type="button" class="btn btn-tertiary btn-icon-sm rounded-md text-neutral-500 hover:bg-neutral-100" aria-label="Następny miesiąc" @click="nextMonth">
            <Icon name="arrows/chevron-right" size="sm" />
          </button>
        </div>

        <div role="grid" aria-label="Kalendarz wyboru dat" class="grid grid-cols-7 text-center">
          <span v-for="dow in daysOfWeek" :key="dow" class="size-10 inline-flex items-center justify-center text-sm font-medium text-neutral-700">
            {{ dow }}
          </span>
          <span v-for="d in leadingDays" :key="`prev-${d}`" class="calendar-day is-outside" aria-hidden="true">{{ d }}</span>
          <button
            v-for="day in daysInMonth"
            :key="day"
            type="button"
            :aria-selected="isSelected(day)"
            :class="[
              'calendar-day relative',
              day === todayDay && 'is-today',
              isSelected(day) && 'is-selected',
              !isSelected(day) && isInRange(day) && 'is-in-range',
            ]"
            @click="pickDay(day)"
          >
            <span>{{ day }}</span>
            <span v-if="day === todayDay && !isSelected(day)" class="absolute bottom-1 size-1 rounded-full bg-brand-600" aria-hidden="true" />
          </button>
          <span v-for="d in trailingDaysCount" :key="`next-${d}`" class="calendar-day is-outside" aria-hidden="true">{{ d }}</span>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 px-6 py-4">
        <span class="body-xs text-neutral-600">
          <strong class="text-neutral-900">
            {{ monthNames[month].slice(0, 3) }} {{ startDay ?? "—" }}, {{ year }}
          </strong>
          –
          <strong class="text-neutral-900">
            {{ monthNames[month].slice(0, 3) }} {{ endDay ?? startDay ?? "—" }}, {{ year }}
          </strong>
        </span>
        <div class="flex items-center gap-2">
          <button type="button" class="btn btn-sm btn-secondary" @click="startDay = 10; endDay = 16; activePreset = 'Last week';">
            Reset
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
