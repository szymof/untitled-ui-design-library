<script setup lang="ts">
import { computed, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

type FilterValue = "all" | "active" | "inactive";
type PageNumber = 1 | 2;

interface NotificationItem {
  id: number;
  title: string;
  meta: string;
  status: "active" | "inactive";
  page: PageNumber;
  added?: boolean;
}

const createInitialItems = (): NotificationItem[] => [
  {
    id: 1,
    title: "Design system tokens updated",
    meta: "Published by Phoenix Baker · 12 mins ago",
    status: "active",
    page: 1,
  },
  {
    id: 2,
    title: "New comment on Marketing Landing",
    meta: "Olivia Rhye mentioned you · 48 mins ago",
    status: "active",
    page: 1,
  },
  {
    id: 3,
    title: "Weekly analytics digest ready",
    meta: "Archived automatically · 3 hours ago",
    status: "inactive",
    page: 1,
  },
  {
    id: 4,
    title: "Figma library sync completed",
    meta: "14 components updated · Yesterday",
    status: "active",
    page: 2,
  },
  {
    id: 5,
    title: "Q3 roadmap review archived",
    meta: "Closed by Lana Steiner · Yesterday",
    status: "inactive",
    page: 2,
  },
];

const filterOptions: Array<{ value: FilterValue; label: string }> = [
  { value: "all", label: "View all" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

const items = ref<NotificationItem[]>(createInitialItems());
const currentFilter = ref<FilterValue>("all");
const currentPage = ref<PageNumber>(1);
const addedCount = ref(0);
let nextId = 6;

const visibleItems = computed(() =>
  items.value.filter(
    (item) =>
      item.page === currentPage.value &&
      (currentFilter.value === "all" || item.status === currentFilter.value)
  )
);

const periodLabel = computed(() => (currentPage.value === 1 ? "Today" : "Yesterday"));

const filterLabel = computed(() => {
  if (currentFilter.value === "active") return "Active";
  if (currentFilter.value === "inactive") return "Inactive";
  return "View all";
});

const statusText = computed(() => {
  const count = visibleItems.value.length;
  const noun = count === 1 ? "item" : "items";
  return `Showing ${count} ${noun} (${periodLabel.value} · Page ${currentPage.value} of 2 · Filter: ${filterLabel.value})`;
});

function setFilter(value: FilterValue) {
  currentFilter.value = value;
}

function setPage(page: PageNumber) {
  currentPage.value = page;
}

function addNotification() {
  addedCount.value += 1;
  items.value.push({
    id: nextId++,
    title: `New notification #${addedCount.value}`,
    meta: "Added via divider action · Just now",
    status: "active",
    page: currentPage.value,
    added: true,
  });
  if (currentFilter.value === "inactive") {
    currentFilter.value = "all";
  }
}

function resetDemo() {
  items.value = createInitialItems();
  addedCount.value = 0;
  currentFilter.value = "all";
  currentPage.value = 1;
  nextId = 6;
}
</script>

<template>
  <div
    class="w-full max-w-[760px] min-w-0 p-4 sm:p-6 rounded-xl border border-neutral-200 bg-white flex flex-col gap-5"
  >
    <!-- Title divider -->
    <div class="w-full min-w-0 flex items-center gap-2">
      <div class="flex-1 h-px bg-neutral-200" aria-hidden="true" />
      <h3 class="text-base font-semibold text-neutral-900 leading-6 whitespace-nowrap">
        Notifications
      </h3>
      <div class="flex-1 h-px bg-neutral-200" aria-hidden="true" />
    </div>

    <!-- Segmented filter divider -->
    <div class="w-full min-w-0 flex items-center gap-2">
      <div class="flex-1 h-px bg-neutral-200" aria-hidden="true" />
      <div class="btn-group btn-group-sm" role="group" aria-label="Filter notifications">
        <button
          v-for="option in filterOptions"
          :key="option.value"
          type="button"
          class="btn-group-item"
          :class="{ 'is-active': currentFilter === option.value }"
          :aria-pressed="currentFilter === option.value ? 'true' : 'false'"
          @click="setFilter(option.value)"
        >
          {{ option.label }}
        </button>
      </div>
      <div class="flex-1 h-px bg-neutral-200" aria-hidden="true" />
    </div>

    <!-- Date label divider -->
    <div class="w-full min-w-0 flex items-center gap-2">
      <div class="flex-1 h-px bg-neutral-200" aria-hidden="true" />
      <span class="text-sm font-medium text-neutral-600 leading-5 whitespace-nowrap">
        {{ periodLabel }}
      </span>
      <div class="flex-1 h-px bg-neutral-200" aria-hidden="true" />
    </div>

    <!-- Notification list -->
    <ul class="flex flex-col gap-2.5 min-w-0">
      <li
        v-for="item in visibleItems"
        :key="item.id"
        class="flex items-center justify-between gap-3 sm:gap-4 px-4 py-3 rounded-lg border border-neutral-200 min-w-0"
        :class="item.status === 'active' ? 'bg-white' : 'bg-neutral-50'"
      >
        <div class="flex flex-col gap-0.5 min-w-0">
          <span
            class="text-sm font-semibold break-words"
            :class="item.status === 'active' ? 'text-neutral-900' : 'text-neutral-700'"
          >
            {{ item.title }}
          </span>
          <span class="text-xs text-neutral-500 break-words">{{ item.meta }}</span>
        </div>
        <span
          class="badge badge-pill badge-sm shrink-0 whitespace-nowrap"
          :class="item.status === 'active' ? 'badge-success' : 'badge-gray'"
        >
          {{ item.status === "active" ? "Active" : "Inactive" }}
        </span>
      </li>
    </ul>

    <!-- Action button divider -->
    <div class="w-full min-w-0 flex items-center gap-2">
      <div class="flex-1 h-px bg-neutral-200" aria-hidden="true" />
      <button
        type="button"
        class="btn btn-sm btn-secondary whitespace-nowrap"
        @click="addNotification"
      >
        Add
      </button>
      <div class="flex-1 h-px bg-neutral-200" aria-hidden="true" />
    </div>

    <!-- Icon button group divider -->
    <div class="w-full min-w-0 flex items-center gap-2">
      <div class="flex-1 h-px bg-neutral-200" aria-hidden="true" />
      <div
        class="btn-group btn-group-sm btn-group-icon-only"
        role="group"
        aria-label="Pagination and quick add"
      >
        <button
          type="button"
          class="btn-group-item"
          aria-label="Previous page"
          @click="setPage(1)"
        >
          <Icon name="arrows/arrow-right" size="md" class="text-neutral-500 rotate-180" />
        </button>
        <button
          type="button"
          class="btn-group-item"
          aria-label="Quick add notification"
          @click="addNotification"
        >
          <Icon name="general/plus" size="md" class="text-neutral-500" />
        </button>
        <button
          type="button"
          class="btn-group-item"
          aria-label="Next page"
          @click="setPage(2)"
        >
          <Icon name="arrows/arrow-right" size="md" class="text-neutral-500" />
        </button>
      </div>
      <div class="flex-1 h-px bg-neutral-200" aria-hidden="true" />
    </div>

    <!-- Status bar -->
    <div
      class="bg-neutral-50 rounded-lg px-4 py-3 border border-neutral-200/80 flex flex-wrap items-center justify-between gap-3 sm:gap-4"
    >
      <p class="text-xs font-medium text-neutral-600" role="status" aria-live="polite">
        {{ statusText }}
      </p>
      <button
        type="button"
        class="btn btn-sm btn-link-gray whitespace-nowrap"
        @click="resetDemo"
      >
        Reset
      </button>
    </div>
  </div>
</template>
