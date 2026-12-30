<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

type HeaderMode = "actions" | "search" | "group";
type TimeframePeriod = "12 months" | "30 days" | "7 days";

interface TabItem {
  id: string;
  label: string;
  count?: number;
}

const modes: Array<{ id: HeaderMode; label: string }> = [
  { id: "actions", label: "Actions" },
  { id: "search", label: "Search" },
  { id: "group", label: "Button group" },
];

const periods: TimeframePeriod[] = ["12 months", "30 days", "7 days"];

const tabs: TabItem[] = [
  { id: "my-details", label: "My details" },
  { id: "profile", label: "Profile" },
  { id: "password", label: "Password" },
  { id: "team", label: "Team" },
  { id: "plan", label: "Plan" },
  { id: "billing", label: "Billing" },
  { id: "notifications", label: "Notifications", count: 2 },
  { id: "api", label: "API" },
];

const menuItems = ["Edit permissions", "Download audit log"];

const mode = ref<HeaderMode>("actions");
const showTabs = ref(true);
const activeTab = ref<string>("My details");
const selectedPeriod = ref<TimeframePeriod>("12 months");
const searchQuery = ref("");
const lastExtra = ref("");

const menuOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLButtonElement | null>(null);
const menuItemRefs = ref<Array<HTMLButtonElement | null>>([]);
const searchInputRef = ref<HTMLInputElement | null>(null);

const modeLabel = computed(() => {
  if (mode.value === "actions") return "Actions";
  if (mode.value === "search") return "Search";
  return "Button group";
});

const statusText = computed(() => {
  const base = `Active tab: ${activeTab.value} · Mode: ${modeLabel.value}`;
  return lastExtra.value ? `${base} · ${lastExtra.value}` : base;
});

function selectMode(nextMode: HeaderMode) {
  mode.value = nextMode;
  menuOpen.value = false;
  if (nextMode === "search") {
    const q = searchQuery.value.trim();
    lastExtra.value = q ? `Filter: "${q}"` : "";
  } else {
    lastExtra.value = "";
  }
}

function selectTab(tabLabel: string) {
  activeTab.value = tabLabel;
  lastExtra.value = "";
}

function selectPeriod(period: TimeframePeriod) {
  selectedPeriod.value = period;
  lastExtra.value = `Period: ${period}`;
}

function triggerAction(actionLabel: string) {
  const wasMenuOpen = menuOpen.value;
  lastExtra.value = `Action: ${actionLabel}`;
  menuOpen.value = false;
  if (wasMenuOpen) {
    nextTick(() => triggerRef.value?.focus());
  }
}

function onSearchInput() {
  const q = searchQuery.value.trim();
  lastExtra.value = q ? `Filter: "${q}"` : "";
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
  if (menuOpen.value) {
    nextTick(() => {
      menuItemRefs.value[0]?.focus();
    });
  }
}

function closeMenu(restoreFocus = false) {
  if (!menuOpen.value) return;
  menuOpen.value = false;
  if (restoreFocus) {
    nextTick(() => triggerRef.value?.focus());
  }
}

function onMenuKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    closeMenu(true);
    return;
  }

  const items = menuItemRefs.value.filter((el): el is HTMLButtonElement => el !== null);
  if (items.length === 0) return;
  const currentIndex = items.findIndex((el) => el === document.activeElement);

  if (event.key === "ArrowDown") {
    event.preventDefault();
    const nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % items.length;
    items[nextIndex].focus();
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    const prevIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
    items[prevIndex].focus();
  } else if (event.key === "Home") {
    event.preventDefault();
    items[0].focus();
  } else if (event.key === "End") {
    event.preventDefault();
    items[items.length - 1].focus();
  }
}

function onTriggerKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && menuOpen.value) {
    event.preventDefault();
    closeMenu(true);
  } else if (event.key === "ArrowDown" && !menuOpen.value) {
    event.preventDefault();
    toggleMenu();
  }
}

function handleOutsideClick(event: MouseEvent) {
  if (!menuOpen.value) return;
  const target = event.target as Node | null;
  if (dropdownRef.value && target && !dropdownRef.value.contains(target)) {
    menuOpen.value = false;
  }
}

function setMenuItemRef(el: unknown, index: number) {
  menuItemRefs.value[index] = el instanceof HTMLButtonElement ? el : null;
}

function focusSearch() {
  searchInputRef.value?.focus();
}

onMounted(() => {
  document.addEventListener("mousedown", handleOutsideClick);
});

onBeforeUnmount(() => {
  document.removeEventListener("mousedown", handleOutsideClick);
});
</script>

<template>
  <div class="bg-neutral-50 rounded-xl border border-neutral-200 p-4 sm:p-6 flex flex-col gap-6 min-w-0">
    <!-- Demo controls -->
    <div class="flex flex-wrap items-center justify-between gap-4 min-w-0">
      <div class="flex flex-wrap items-center gap-3 min-w-0">
        <span class="text-xs font-semibold uppercase tracking-wider text-neutral-500">
          Right control:
        </span>
        <div
          class="btn-group btn-group-sm flex-wrap max-w-full"
          role="group"
          aria-label="Section header mode"
        >
          <button
            v-for="item in modes"
            :key="item.id"
            type="button"
            class="btn-group-item"
            :class="{ 'is-active': mode === item.id }"
            :aria-pressed="mode === item.id ? 'true' : 'false'"
            @click="selectMode(item.id)"
          >
            {{ item.label }}
          </button>
        </div>
      </div>

      <label
        class="inline-flex items-center gap-2 text-sm font-medium text-neutral-700 cursor-pointer select-none"
      >
        <input v-model="showTabs" type="checkbox" class="checkbox-input checkbox-sm" />
        <span>Show tabs</span>
      </label>
    </div>

    <!-- Interactive section header card -->
    <div class="bg-white rounded-xl border border-neutral-200 p-4 sm:p-6 flex flex-col gap-5 shadow-xs min-w-0">
      <div class="flex flex-wrap items-start justify-between gap-4 min-w-0">
        <div class="flex-1 min-w-[200px] flex flex-col gap-0.5">
          <h3 class="text-base font-semibold text-neutral-900 leading-6">Team members</h3>
          <p class="text-sm font-normal text-neutral-600 leading-5">
            Manage your team members and their account permissions here.
          </p>
        </div>

        <!-- Actions slot -->
        <div
          v-if="mode === 'actions'"
          class="flex flex-wrap items-center gap-4 min-w-0 max-w-full shrink-0"
        >
          <div class="flex items-center gap-3 shrink-0">
            <button
              type="button"
              class="btn btn-sm btn-secondary"
              @click="triggerAction('Export CSV')"
            >
              Export CSV
            </button>
            <button
              type="button"
              class="btn btn-sm btn-primary"
              @click="triggerAction('Invite member')"
            >
              Invite member
            </button>
          </div>

          <div ref="dropdownRef" class="relative shrink-0">
            <button
              ref="triggerRef"
              type="button"
              class="p-1 rounded-md text-neutral-400 hover:text-neutral-600 hover:bg-neutral-50 focus-visible:outline-none focus-visible:focus-ring transition cursor-pointer"
              aria-haspopup="menu"
              :aria-expanded="menuOpen ? 'true' : 'false'"
              aria-label="Section options"
              @click="toggleMenu"
              @keydown="onTriggerKeydown"
            >
              <Icon name="general/dots-vertical" size="md" />
            </button>

            <div
              v-if="menuOpen"
              role="menu"
              aria-label="Section options"
              class="dropdown-menu dropdown-section absolute right-0 top-full mt-1.5 w-48 z-20"
              @keydown="onMenuKeydown"
            >
              <button
                v-for="(label, idx) in menuItems"
                :key="label"
                :ref="(el) => setMenuItemRef(el, idx)"
                type="button"
                role="menuitem"
                class="dropdown-item"
                @click="triggerAction(label)"
              >
                {{ label }}
              </button>
            </div>
          </div>
        </div>

        <!-- Search slot (no dots-vertical in Search mode) -->
        <div v-else-if="mode === 'search'" class="w-full sm:w-72 shrink-0 min-w-0">
          <div class="input-control input-sm px-3 gap-2" @click="focusSearch">
            <Icon name="general/search-sm" size="sm" class="text-neutral-400 shrink-0" />
            <input
              ref="searchInputRef"
              v-model="searchQuery"
              type="search"
              class="input-native"
              placeholder="Search team members..."
              aria-label="Search team members"
              @input="onSearchInput"
            />
            <kbd
              class="px-1 py-px rounded-sm border border-neutral-200 text-xs font-medium text-neutral-500 leading-4 shrink-0"
            >
              ⌘K
            </kbd>
          </div>
        </div>

        <!-- Button group slot -->
        <div
          v-else
          class="flex flex-wrap items-center gap-4 min-w-0 max-w-full shrink-0"
        >
          <div
            class="btn-group btn-group-sm shrink-0 max-w-full"
            role="group"
            aria-label="Timeframe"
          >
            <button
              v-for="period in periods"
              :key="period"
              type="button"
              class="btn-group-item"
              :class="{ 'is-active': selectedPeriod === period }"
              :aria-pressed="selectedPeriod === period ? 'true' : 'false'"
              @click="selectPeriod(period)"
            >
              {{ period }}
            </button>
          </div>

          <div ref="dropdownRef" class="relative shrink-0">
            <button
              ref="triggerRef"
              type="button"
              class="p-1 rounded-md text-neutral-400 hover:text-neutral-600 hover:bg-neutral-50 focus-visible:outline-none focus-visible:focus-ring transition cursor-pointer"
              aria-haspopup="menu"
              :aria-expanded="menuOpen ? 'true' : 'false'"
              aria-label="Section options"
              @click="toggleMenu"
              @keydown="onTriggerKeydown"
            >
              <Icon name="general/dots-vertical" size="md" />
            </button>

            <div
              v-if="menuOpen"
              role="menu"
              aria-label="Section options"
              class="dropdown-menu dropdown-section absolute right-0 top-full mt-1.5 w-48 z-20"
              @keydown="onMenuKeydown"
            >
              <button
                v-for="(label, idx) in menuItems"
                :key="label"
                :ref="(el) => setMenuItemRef(el, idx)"
                type="button"
                role="menuitem"
                class="dropdown-item"
                @click="triggerAction(label)"
              >
                {{ label }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Interactive 8-tab bar -->
      <nav
        v-if="showTabs"
        aria-label="Interactive section tabs"
        class="p-1 bg-neutral-50 rounded-[10px] border border-neutral-200 flex flex-nowrap items-center gap-1 overflow-x-auto max-w-full min-w-0"
      >
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          :aria-current="activeTab === tab.label ? 'page' : undefined"
          class="cursor-pointer shrink-0 whitespace-nowrap h-9 px-3 py-2 rounded-md text-sm font-semibold leading-5 focus-visible:outline-none focus-visible:focus-ring transition"
          :class="[
            tab.count !== undefined ? 'inline-flex items-center gap-1.5' : '',
            activeTab === tab.label
              ? 'bg-white shadow-xs text-neutral-700'
              : 'text-neutral-500 hover:bg-white/70 hover:text-neutral-700 hover:shadow-xs',
          ]"
          @click="selectTab(tab.label)"
        >
          <span>{{ tab.label }}</span>
          <span v-if="tab.count !== undefined" class="badge badge-square badge-sm badge-modern">
            {{ tab.count }}
          </span>
        </button>
      </nav>

      <div class="h-px bg-neutral-200" aria-hidden="true" />
      <p class="text-xs font-medium text-neutral-500" role="status" aria-live="polite">
        {{ statusText }}
      </p>
    </div>
  </div>
</template>
