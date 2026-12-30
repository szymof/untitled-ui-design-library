<script setup lang="ts">
import { computed, ref, useId } from "vue";
import Tabs, { type TabItem, type TabVariant } from "./Tabs.vue";

export interface Props {
  orientation?: "horizontal" | "vertical";
  mode?: "full" | "strip";
  variant?: TabVariant;
  ariaLabel?: string;
}

const props = withDefaults(defineProps<Props>(), {
  orientation: "horizontal",
  mode: "full",
  variant: "underline",
});

interface DemoTab extends TabItem {
  description: string;
  badgeLabel: string;
  badgeColorClass: string;
}

const fullTabs: DemoTab[] = [
  {
    id: "details",
    label: "My details",
    description: "Update your photo, personal information, and contact email.",
    badgeLabel: "Active tab",
    badgeColorClass: "badge-brand",
  },
  {
    id: "profile",
    label: "Profile",
    description: "Customize your public bio, job title, and social links.",
    badgeLabel: "Public",
    badgeColorClass: "badge-gray",
  },
  {
    id: "password",
    label: "Password",
    description: "Manage your password and two-factor authentication settings.",
    badgeLabel: "2FA enabled",
    badgeColorClass: "badge-success",
  },
  {
    id: "team",
    label: "Team",
    badge: 2,
    description: "Review 2 pending member invitations and manage workspace roles.",
    badgeLabel: "2 pending",
    badgeColorClass: "badge-indigo",
  },
  {
    id: "notifications",
    label: "Notifications",
    badge: 2,
    description: "You have 2 unread digest alerts. Configure email and push preferences.",
    badgeLabel: "2 unread",
    badgeColorClass: "badge-warning",
  },
];

const stripTabs = computed<TabItem[]>(() =>
  props.orientation === "vertical"
    ? [
        { id: "details", label: "My details" },
        { id: "profile", label: "Profile" },
        { id: "notifications", label: "Notifications", badge: 2 },
      ]
    : [
        { id: "details", label: "My details" },
        { id: "profile", label: "Profile" },
        { id: "password", label: "Password" },
        { id: "notifications", label: "Notifications", badge: 2 },
      ]
);

const variants = computed<{ id: TabVariant; label: string }[]>(() =>
  props.orientation === "vertical"
    ? [
        { id: "line", label: "Line" },
        { id: "button-gray", label: "Button gray" },
        { id: "button-white", label: "Button white" },
        { id: "button-minimal", label: "Button minimal" },
      ]
    : [
        { id: "underline", label: "Underline" },
        { id: "button-gray", label: "Button gray" },
        { id: "button-white", label: "Button white" },
        { id: "button-minimal", label: "Button minimal" },
      ]
);

const initialStyle = computed<TabVariant>(() => {
  if (props.mode === "full") {
    return props.orientation === "vertical" ? "line" : "underline";
  }
  return props.variant;
});

const activeTabId = ref("details");
const activeVariant = ref<TabVariant>(initialStyle.value);
const isFullWidth = ref(false);
const selectId = useId();
const checkboxId = useId();

const activeTabLabel = computed(() => {
  const source = props.mode === "strip" ? stripTabs.value : fullTabs;
  return source.find((t) => t.id === activeTabId.value)?.label ?? source[0]?.label ?? "";
});

const computedTablistLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel;
  return props.orientation === "vertical" ? "Vertical account settings" : "Account settings";
});

const styleGroupLabel = computed(() =>
  props.orientation === "vertical" ? "Vertical tab style" : "Tab style"
);

const mobileSelectLabel = computed(() =>
  props.orientation === "vertical" ? "Mobile vertical tab switcher" : "Mobile tab switcher"
);
</script>

<template>
  <!-- Compact inline working example strip for each variant section -->
  <div
    v-if="mode === 'strip'"
    class="bg-neutral-50 rounded-lg px-4 py-3.5 border border-neutral-200/80 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6 min-w-0"
  >
    <span class="text-xs font-semibold uppercase tracking-wider text-neutral-500 shrink-0">
      Working example
    </span>

    <Tabs
      v-model="activeTabId"
      :tabs="stripTabs"
      :variant="variant"
      :orientation="orientation"
      size="sm"
      track-tone="muted"
      :show-panels="false"
      :aria-label="computedTablistLabel"
      :tablist-class="
        orientation === 'horizontal' && variant === 'button-gray'
          ? 'bg-white p-1 rounded-md border border-neutral-200'
          : orientation === 'vertical' && variant === 'button-gray'
            ? 'bg-white p-1.5 rounded-lg border border-neutral-200'
            : ''
      "
    />

    <span
      role="status"
      aria-live="polite"
      class="text-xs font-medium text-neutral-500 whitespace-nowrap shrink-0"
    >
      Active: {{ activeTabLabel }}
    </span>
  </div>

  <!-- Full interactive working example with style switcher, mobile select, and searchable tabpanels -->
  <div
    v-else
    class="p-4 sm:p-6 rounded-xl border border-neutral-200 bg-neutral-50 flex flex-col gap-5 min-w-0"
  >
    <div class="flex flex-wrap items-center justify-between gap-4 min-w-0">
      <div class="flex flex-wrap items-center gap-4 min-w-0">
        <div class="max-w-full overflow-x-auto pb-0.5 -mb-0.5">
          <div class="btn-group btn-group-sm" role="group" :aria-label="styleGroupLabel">
            <button
              v-for="v in variants"
              :key="v.id"
              type="button"
              class="btn-group-item"
              :class="{ 'is-active': activeVariant === v.id }"
              :aria-pressed="activeVariant === v.id ? 'true' : 'false'"
              @click="activeVariant = v.id"
            >
              {{ v.label }}
            </button>
          </div>
        </div>

        <label
          v-if="orientation === 'horizontal'"
          :for="checkboxId"
          class="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 cursor-pointer whitespace-nowrap"
        >
          <input
            :id="checkboxId"
            v-model="isFullWidth"
            type="checkbox"
            class="size-4 rounded-xs border-neutral-300 text-brand-600 focus-visible:outline-none focus-visible:focus-ring"
          />
          Full width
        </label>
      </div>

      <div class="relative w-full sm:w-56 shrink-0">
        <label :for="selectId" class="sr-only">{{ mobileSelectLabel }}</label>
        <select
          :id="selectId"
          v-model="activeTabId"
          class="select-trigger min-h-9 py-1.5 pl-3 pr-9 text-sm font-medium appearance-none"
        >
          <option v-for="tab in fullTabs" :key="tab.id" :value="tab.id">
            {{ tab.badge !== undefined ? `${tab.label} (${tab.badge})` : tab.label }}
          </option>
        </select>
        <svg
          class="pointer-events-none size-4 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="currentColor"
            stroke-width="1.67"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </div>

    <div class="p-4 sm:p-6 rounded-xl border border-neutral-200 bg-white flex flex-col gap-5 min-w-0">
      <Tabs
        v-model="activeTabId"
        :tabs="fullTabs"
        :variant="activeVariant"
        :orientation="orientation"
        size="sm"
        :full-width="orientation === 'horizontal' && isFullWidth"
        track-tone="muted"
        :aria-label="computedTablistLabel"
        panel-class="rounded-lg"
      >
        <template v-for="tab in fullTabs" :key="tab.id" #[tab.id]>
          <div
            :class="[
              orientation === 'vertical' ? 'p-5' : 'p-4',
              'rounded-lg bg-neutral-50 border border-neutral-200 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4',
            ]"
          >
            <div class="min-w-0">
              <h3 class="text-sm font-semibold text-neutral-900">{{ tab.label }}</h3>
              <p class="text-sm text-neutral-600">{{ tab.description }}</p>
            </div>
            <span :class="['badge badge-pill badge-sm shrink-0 self-start sm:self-center', tab.badgeColorClass]">
              {{ tab.badgeLabel }}
            </span>
          </div>
        </template>
      </Tabs>

      <p role="status" aria-live="polite" class="text-xs font-medium text-neutral-500">
        Active: {{ activeTabLabel }} · Style: {{ activeVariant }}
      </p>
    </div>
  </div>
</template>
