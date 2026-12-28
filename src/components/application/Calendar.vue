<script setup lang="ts">
import { computed, ref } from "vue";

type ViewMode = "month" | "week" | "day";
type EventTone = "neutral" | "brand" | "indigo" | "sky" | "emerald" | "pink" | "orange";

interface CalendarEvent {
  id: string;
  day: number;
  title: string;
  time: string;
  startHour: number; // 9..16
  durationHrs: number;
  tone: EventTone;
}

const viewMode = ref<ViewMode>("month");
const events = ref<CalendarEvent[]>([
  { id: "1", day: 12, title: "Design review", time: "10:00 AM", startHour: 10, durationHrs: 1, tone: "brand" },
  { id: "2", day: 15, title: "Product demo", time: "2:20 PM", startHour: 14, durationHrs: 1.5, tone: "emerald" },
  { id: "3", day: 21, title: "Monday standup", time: "9:00 AM", startHour: 9, durationHrs: 1, tone: "neutral" },
  { id: "4", day: 21, title: "Content planning", time: "11:00 AM", startHour: 11, durationHrs: 1.5, tone: "sky" },
  { id: "5", day: 22, title: "One-on-one", time: "10:00 AM", startHour: 10, durationHrs: 1, tone: "pink" },
  { id: "6", day: 23, title: "Deep work", time: "9:00 AM", startHour: 9, durationHrs: 1.5, tone: "sky" },
  { id: "7", day: 23, title: "Design sync", time: "11:00 AM", startHour: 11, durationHrs: 1, tone: "indigo" },
  { id: "8", day: 24, title: "Lunch with team", time: "12:00 PM", startHour: 12, durationHrs: 1.25, tone: "emerald" },
  { id: "9", day: 25, title: "Release prep", time: "10:00 AM", startHour: 10, durationHrs: 1, tone: "orange" },
  { id: "10", day: 27, title: "Sunday standup", time: "9:00 AM", startHour: 9, durationHrs: 1, tone: "neutral" },
  { id: "11", day: 27, title: "Olivia x Riley", time: "10:00 AM", startHour: 10, durationHrs: 1, tone: "brand" },
  { id: "12", day: 27, title: "Sprint planning", time: "1:30 PM", startHour: 13.5, durationHrs: 2, tone: "indigo" },
]);
const newTitle = ref("");

const toneClasses: Record<EventTone, string> = {
  neutral: "bg-neutral-50 border-neutral-200 text-neutral-700",
  brand: "bg-brand-50 border-brand-200 text-brand-700",
  indigo: "bg-indigo-50 border-indigo-200 text-indigo-700",
  sky: "bg-sky-50 border-sky-200 text-sky-700",
  emerald: "bg-emerald-50 border-emerald-200 text-emerald-700",
  pink: "bg-pink-50 border-pink-200 text-pink-700",
  orange: "bg-orange-50 border-orange-200 text-orange-700",
};

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = ["9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM", "4 PM"];
const weekDays = [
  { label: "Mon", day: 21 },
  { label: "Tue", day: 22 },
  { label: "Wed", day: 23 },
  { label: "Thu", day: 24 },
  { label: "Fri", day: 25 },
  { label: "Sat", day: 26 },
  { label: "Sun", day: 27 },
];

// December 2026 starts on Tuesday (offset 1 from Monday) and has 31 days
const monthCells = computed(() => {
  const cells: { day: number; outside: boolean; isToday: boolean }[] = [
    { day: 30, outside: true, isToday: false },
  ];
  for (let d = 1; d <= 31; d++) {
    cells.push({ day: d, outside: false, isToday: d === 27 });
  }
  for (let d = 1; d <= 3; d++) {
    cells.push({ day: d, outside: true, isToday: false });
  }
  return cells;
});

function eventsForDay(day: number, outside = false) {
  if (outside) return [];
  return events.value.filter((e) => e.day === day);
}

function eventBlockStyle(ev: CalendarEvent) {
  const top = Math.max(0, (ev.startHour - 9) * 64) + 2;
  const height = Math.max(36, ev.durationHrs * 64 - 4);
  return { top: `${top}px`, height: `${height}px` };
}

function addEvent() {
  const t = newTitle.value.trim();
  if (!t) return;
  events.value.push({
    id: String(Date.now()),
    day: 27,
    title: t,
    time: "11:00 AM",
    startHour: 11,
    durationHrs: 1,
    tone: "brand",
  });
  newTitle.value = "";
}
</script>

<template>
  <div class="rounded-2xl border border-neutral-200 bg-white shadow-xs overflow-hidden">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-6 py-4">
      <div class="flex items-center gap-3">
        <div class="flex flex-col items-center justify-center w-14 rounded-lg border border-neutral-200 overflow-hidden text-center">
          <span class="w-full bg-neutral-50 py-0.5 text-[10px] font-semibold uppercase text-neutral-500 border-b border-neutral-200">DEC</span>
          <span class="py-0.5 text-base font-bold text-neutral-900">27</span>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h3 class="text-lg font-semibold text-neutral-900">December 2026</h3>
            <span class="badge badge-sm badge-pill badge-gray">Week 52</span>
          </div>
          <p class="body-xs text-neutral-600">Dec 1, 2026 – Dec 31, 2026</p>
        </div>
      </div>
      <div class="btn-group btn-group-sm" role="group" aria-label="Widok kalendarza">
        <button
          v-for="mode in (['month', 'week', 'day'] as const)"
          :key="mode"
          type="button"
          :class="['btn-group-item capitalize', viewMode === mode && 'is-active']"
          :aria-pressed="viewMode === mode"
          @click="viewMode = mode"
        >
          {{ mode }}
        </button>
      </div>
    </div>

    <!-- Month View -->
    <div v-if="viewMode === 'month'" class="overflow-x-auto">
      <div class="min-w-[640px]">
        <div class="grid grid-cols-7 border-b border-neutral-200 bg-white">
          <div v-for="w in weekdays" :key="w" class="py-2 text-center text-xs font-medium text-neutral-600 border-r last:border-r-0 border-neutral-200">
            {{ w }}
          </div>
        </div>
        <div class="grid grid-cols-7">
          <div
            v-for="(cell, idx) in monthCells"
            :key="idx"
            :class="[
              'min-h-32 border-b border-r border-neutral-200 p-2 flex flex-col gap-1',
              cell.outside && 'bg-neutral-50',
            ]"
          >
            <span
              :class="[
                'inline-flex size-6 items-center justify-center rounded-full text-xs font-medium',
                cell.isToday
                  ? 'bg-brand-600 text-white font-semibold'
                  : cell.outside
                    ? 'text-neutral-400'
                    : 'text-neutral-700',
              ]"
            >
              {{ cell.day }}
            </span>
            <div
              v-for="ev in eventsForDay(cell.day, cell.outside)"
              :key="ev.id"
              :class="['px-2 py-1 rounded border flex items-center justify-between gap-1 text-xs', toneClasses[ev.tone]]"
            >
              <span class="font-semibold truncate">{{ ev.title }}</span>
              <span class="opacity-80 shrink-0">{{ ev.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Week View (Time Grid) -->
    <div v-else-if="viewMode === 'week'" class="overflow-x-auto">
      <div class="min-w-[720px]">
        <div class="grid grid-cols-[64px_repeat(7,minmax(0,1fr))] border-b border-neutral-200 bg-white text-xs font-medium text-neutral-600">
          <div class="py-2.5 border-r border-neutral-200" />
          <div
            v-for="wd in weekDays"
            :key="wd.day"
            class="py-2.5 text-center border-r last:border-r-0 border-neutral-200 flex items-center justify-center gap-1"
          >
            <span>{{ wd.label }}</span>
            <span
              v-if="wd.day === 27"
              class="size-5 rounded-full bg-brand-600 text-white inline-flex items-center justify-center font-semibold"
            >
              {{ wd.day }}
            </span>
            <span v-else>{{ wd.day }}</span>
          </div>
        </div>
        <div class="relative grid grid-cols-[64px_repeat(7,minmax(0,1fr))] h-[512px]">
          <div class="border-r border-neutral-200 flex flex-col text-right text-xs text-neutral-500">
            <div v-for="hr in hours" :key="hr" class="h-16 pr-2 pt-1 border-b last:border-b-0 border-neutral-100">{{ hr }}</div>
          </div>
          <div
            v-for="wd in weekDays"
            :key="wd.day"
            class="relative border-r last:border-r-0 border-neutral-200 bg-[linear-gradient(to_bottom,#f5f5f5_1px,transparent_1px)] bg-[length:100%_64px]"
          >
            <div
              v-for="ev in eventsForDay(wd.day)"
              :key="ev.id"
              :style="eventBlockStyle(ev)"
              :class="['absolute inset-x-1 p-1.5 rounded-md border text-xs overflow-hidden', toneClasses[ev.tone]]"
            >
              <p class="font-semibold truncate">{{ ev.title }}</p>
              <p class="opacity-80 text-[11px] truncate">{{ ev.time }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Day View (Time Grid + Mini Sidebar) -->
    <div v-else class="grid lg:grid-cols-[minmax(0,1fr)_280px]">
      <div class="relative grid grid-cols-[64px_minmax(0,1fr)] h-[512px] border-b lg:border-b-0 lg:border-r border-neutral-200">
        <div class="border-r border-neutral-200 flex flex-col text-right text-xs text-neutral-500">
          <div v-for="hr in hours" :key="hr" class="h-16 pr-2 pt-1 border-b last:border-b-0 border-neutral-100">{{ hr }}</div>
        </div>
        <div class="relative bg-[linear-gradient(to_bottom,#f5f5f5_1px,transparent_1px)] bg-[length:100%_64px]">
          <div
            v-for="ev in eventsForDay(27)"
            :key="ev.id"
            :style="eventBlockStyle(ev)"
            :class="['absolute inset-x-3 p-2.5 rounded-md border text-xs overflow-hidden', toneClasses[ev.tone]]"
          >
            <p class="font-semibold">{{ ev.title }}</p>
            <p class="opacity-80">{{ ev.time }}</p>
          </div>
        </div>
        <div class="pointer-events-none absolute inset-x-0 top-[341px] flex items-center z-10">
          <span class="w-16 pr-2 text-right text-[11px] font-semibold text-brand-600 bg-white">2:20 PM</span>
          <span class="size-2 rounded-full bg-brand-600 -ml-1 shrink-0" />
          <span class="flex-1 h-0.5 bg-brand-600" />
        </div>
      </div>

      <aside aria-label="Mini calendar and event details" class="p-6 flex flex-col gap-5 bg-white">
        <div class="space-y-1">
          <h4 class="text-base font-semibold text-neutral-900">Sunday, Dec 27, 2026</h4>
          <p class="body-xs text-neutral-500">{{ eventsForDay(27).length }} events scheduled</p>
        </div>
        <div class="space-y-2.5">
          <div
            v-for="ev in eventsForDay(27)"
            :key="ev.id"
            :class="['p-3 rounded-lg border text-xs space-y-0.5', toneClasses[ev.tone]]"
          >
            <p class="font-semibold">{{ ev.title }}</p>
            <p class="opacity-80">{{ ev.time }}</p>
          </div>
        </div>
      </aside>
    </div>

    <div class="border-t border-neutral-200 p-4">
      <form class="flex flex-wrap gap-2" @submit.prevent="addEvent">
        <div class="input-control input-md px-3.5 flex-1">
          <input
            v-model="newTitle"
            type="text"
            placeholder="Nowe wydarzenie (Dec 27)..."
            aria-label="Nazwa nowego wydarzenia"
            class="input-native min-w-0 flex-1"
          />
        </div>
        <button type="submit" class="btn btn-md btn-primary">Add event</button>
      </form>
    </div>
  </div>
</template>
