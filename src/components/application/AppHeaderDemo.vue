<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const primaryItems = ["Home", "Dashboard", "Tasks", "Reporting", "Users"] as const;
const projectItems = [
  { id: "Projects / All", label: "All projects" },
  { id: "Projects / Marketing site", label: "Marketing site" },
  { id: "Projects / Design system", label: "Design system" },
] as const;
const subItems = ["Overview", "Notifications", "Analytics", "Saved reports"] as const;
const accountItems = ["View profile", "Settings", "Log out"] as const;

const activePrimary = ref<string>("Dashboard");
const activeSub = ref<string>("Overview");
const openDropdown = ref<"projects" | "account" | null>(null);
const lastAction = ref<string>("");
const rootRef = ref<HTMLElement | null>(null);

const activeRouteLabel = computed(() =>
  activeSub.value ? `${activePrimary.value} / ${activeSub.value}` : activePrimary.value
);

const isProjectsActive = computed(() => activePrimary.value.startsWith("Projects"));

function selectPrimary(name: string) {
  activePrimary.value = name;
  openDropdown.value = null;
  lastAction.value = "";
}

function selectSub(name: string) {
  activeSub.value = name;
  lastAction.value = "";
}

function toggleDropdown(name: "projects" | "account") {
  openDropdown.value = openDropdown.value === name ? null : name;
}

function selectAccountAction(action: string) {
  lastAction.value = `${action} clicked`;
  openDropdown.value = null;
}

function handleDocumentClick(e: MouseEvent) {
  if (rootRef.value && !rootRef.value.contains(e.target as Node)) {
    openDropdown.value = null;
  }
}

function handleDocumentKeydown(e: KeyboardEvent) {
  if (e.key === "Escape" && openDropdown.value !== null) {
    openDropdown.value = null;
  }
}

onMounted(() => {
  document.addEventListener("click", handleDocumentClick);
  document.addEventListener("keydown", handleDocumentKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleDocumentClick);
  document.removeEventListener("keydown", handleDocumentKeydown);
});
</script>

<template>
  <div
    ref="rootRef"
    class="p-4 sm:p-6 rounded-xl border border-neutral-200 bg-neutral-50/70 flex flex-col gap-4"
  >
    <div class="flex flex-wrap items-center justify-between gap-2">
      <span class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Working example</span>
      <span class="text-xs text-neutral-500">
        Active route:
        <strong class="text-neutral-800">{{ activeRouteLabel }}</strong>
      </span>
    </div>

    <div class="w-full bg-white rounded-xl border border-neutral-200 shadow-xs">
      <nav
        aria-label="Interactive header navigation"
        class="px-4 lg:px-5 py-3 md:py-0 md:h-16 border-b border-neutral-200 flex flex-wrap md:flex-nowrap items-center justify-between gap-3"
      >
        <div class="flex flex-wrap items-center gap-3 md:gap-4 min-w-0">
          <a
            href="#demo-home"
            class="inline-flex items-center gap-2 shrink-0 focus-visible:outline-none focus-visible:focus-ring rounded-md"
            @click.prevent="selectPrimary('Home')"
          >
            <svg class="size-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="#7F56D9" />
              <circle cx="16" cy="16" r="7" fill="#FFFFFF" fill-opacity="0.9" />
              <path d="M4 16h24v8a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8v-8Z" fill="#FFFFFF" fill-opacity="0.22" />
            </svg>
            <span class="text-base font-semibold text-neutral-900 whitespace-nowrap">Untitled UI</span>
          </a>

          <div class="flex flex-wrap items-center gap-1">
            <button
              type="button"
              :aria-current="activePrimary === 'Home' ? 'page' : undefined"
              :class="[
                'px-2.5 py-2 rounded-md text-sm font-semibold whitespace-nowrap transition focus-visible:outline-none focus-visible:focus-ring',
                activePrimary === 'Home'
                  ? 'bg-neutral-50 text-neutral-900'
                  : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900',
              ]"
              @click="selectPrimary('Home')"
            >
              Home
            </button>

            <button
              type="button"
              :aria-current="activePrimary === 'Dashboard' ? 'page' : undefined"
              :class="[
                'px-2.5 py-2 rounded-md text-sm font-semibold whitespace-nowrap transition focus-visible:outline-none focus-visible:focus-ring',
                activePrimary === 'Dashboard'
                  ? 'bg-neutral-50 text-neutral-900'
                  : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900',
              ]"
              @click="selectPrimary('Dashboard')"
            >
              Dashboard
            </button>

            <div class="relative">
              <button
                type="button"
                aria-haspopup="menu"
                :aria-expanded="openDropdown === 'projects'"
                :aria-current="isProjectsActive ? 'page' : undefined"
                :class="[
                  'px-2.5 py-2 rounded-md inline-flex items-center gap-1 text-sm font-semibold whitespace-nowrap transition focus-visible:outline-none focus-visible:focus-ring',
                  isProjectsActive
                    ? 'bg-neutral-50 text-neutral-900'
                    : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900',
                ]"
                @click.stop="toggleDropdown('projects')"
              >
                <span>Projects</span>
                <svg
                  :class="['size-4 text-neutral-500 transition-transform', openDropdown === 'projects' && 'rotate-180']"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.67"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 7.5 5 5 5-5" />
                </svg>
              </button>

              <div
                v-if="openDropdown === 'projects'"
                role="menu"
                aria-label="Projects submenu"
                class="dropdown-menu absolute z-30 left-0 top-full mt-2 w-52"
              >
                <div class="py-1">
                  <button
                    v-for="project in projectItems"
                    :key="project.id"
                    type="button"
                    role="menuitem"
                    :class="[
                      'dropdown-item w-full text-left',
                      activePrimary === project.id && 'bg-neutral-50 text-neutral-900 font-semibold',
                    ]"
                    @click="selectPrimary(project.id)"
                  >
                    {{ project.label }}
                  </button>
                </div>
              </div>
            </div>

            <button
              v-for="item in primaryItems.slice(2)"
              :key="item"
              type="button"
              :aria-current="activePrimary === item ? 'page' : undefined"
              :class="[
                'px-2.5 py-2 rounded-md text-sm font-semibold whitespace-nowrap transition focus-visible:outline-none focus-visible:focus-ring',
                activePrimary === item
                  ? 'bg-neutral-50 text-neutral-900'
                  : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900',
              ]"
              @click="selectPrimary(item)"
            >
              {{ item }}
            </button>
          </div>
        </div>

        <div class="relative shrink-0">
          <button
            type="button"
            class="btn btn-sm btn-secondary whitespace-nowrap"
            aria-haspopup="menu"
            :aria-expanded="openDropdown === 'account'"
            @click.stop="toggleDropdown('account')"
          >
            <span>Account</span>
            <svg
              :class="['size-4 text-neutral-500 transition-transform', openDropdown === 'account' && 'rotate-180']"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.67"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 7.5 5 5 5-5" />
            </svg>
          </button>

          <div
            v-if="openDropdown === 'account'"
            role="menu"
            aria-label="Account menu"
            class="dropdown-menu absolute z-30 right-0 top-full mt-2 w-56"
          >
            <div class="px-3.5 py-2.5 border-b border-neutral-100">
              <p class="text-sm font-semibold text-neutral-900">Olivia Rhye</p>
              <p class="text-xs text-neutral-500">olivia@untitledui.com</p>
            </div>
            <div class="py-1">
              <button
                v-for="action in accountItems"
                :key="action"
                type="button"
                role="menuitem"
                class="dropdown-item w-full text-left"
                @click="selectAccountAction(action)"
              >
                {{ action }}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <nav
        aria-label="Interactive sub-navigation"
        class="px-4 lg:px-5 py-2 md:py-0 md:h-12 flex flex-wrap items-center justify-between gap-2"
      >
        <div class="flex flex-wrap items-center gap-1">
          <button
            v-for="sub in subItems"
            :key="sub"
            type="button"
            :aria-current="activeSub === sub ? 'page' : undefined"
            :class="[
              'px-2.5 py-1.5 rounded-md text-sm font-semibold whitespace-nowrap transition focus-visible:outline-none focus-visible:focus-ring',
              activeSub === sub
                ? 'bg-neutral-50 text-neutral-900'
                : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900',
            ]"
            @click="selectSub(sub)"
          >
            {{ sub }}
          </button>
        </div>

        <span v-if="lastAction" role="status" class="text-xs text-neutral-500">
          {{ lastAction }}
        </span>
      </nav>
    </div>
  </div>
</template>
