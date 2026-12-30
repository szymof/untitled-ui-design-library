<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

const intermediatePages = ["Account", "Billing", "Permissions"] as const;

const activePage = ref<string>("Team");
const dropdownOpen = ref<boolean>(false);
const dropdownRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLButtonElement | null>(null);
const menuItemRefs = ref<(HTMLButtonElement | null)[]>([]);
const menuId = "breadcrumbs-intermediate-menu";

const isIntermediateActive = computed(() =>
  (intermediatePages as readonly string[]).includes(activePage.value)
);

function setMenuItemRef(el: unknown, index: number) {
  menuItemRefs.value[index] = el instanceof HTMLButtonElement ? el : null;
}

function selectPage(page: string, fromDropdown = false) {
  activePage.value = page;
  if (dropdownOpen.value) {
    dropdownOpen.value = false;
    if (fromDropdown) {
      triggerRef.value?.focus();
    }
  }
}

function toggleDropdown() {
  dropdownOpen.value = !dropdownOpen.value;
}

function closeDropdown(returnFocus = false) {
  if (!dropdownOpen.value) return;
  dropdownOpen.value = false;
  if (returnFocus) {
    triggerRef.value?.focus();
  }
}

function focusMenuItem(index: number) {
  const total = intermediatePages.length;
  const normalized = ((index % total) + total) % total;
  menuItemRefs.value[normalized]?.focus();
}

async function handleTriggerKeydown(event: KeyboardEvent) {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    if (!dropdownOpen.value) {
      dropdownOpen.value = true;
      await nextTick();
    }
    focusMenuItem(event.key === "ArrowDown" ? 0 : intermediatePages.length - 1);
  } else if (event.key === "Escape") {
    event.preventDefault();
    closeDropdown(true);
  }
}

function handleMenuKeydown(event: KeyboardEvent, index: number) {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    focusMenuItem(index + 1);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    focusMenuItem(index - 1);
  } else if (event.key === "Home") {
    event.preventDefault();
    focusMenuItem(0);
  } else if (event.key === "End") {
    event.preventDefault();
    focusMenuItem(intermediatePages.length - 1);
  } else if (event.key === "Escape") {
    event.preventDefault();
    closeDropdown(true);
  } else if (event.key === "Tab") {
    dropdownOpen.value = false;
  }
}

function handleDocumentClick(event: MouseEvent) {
  if (!dropdownOpen.value) return;
  const target = event.target;
  if (dropdownRef.value && target instanceof Node && !dropdownRef.value.contains(target)) {
    dropdownOpen.value = false;
  }
}

function handleDocumentKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && dropdownOpen.value) {
    event.preventDefault();
    closeDropdown(true);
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
    class="p-6 rounded-xl border border-neutral-200 bg-neutral-50/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6"
  >
    <nav aria-label="Interactive breadcrumb">
      <ol class="inline-flex flex-wrap items-center gap-1">
        <!-- Home -->
        <li class="inline-flex items-center">
          <button
            type="button"
            aria-label="Home"
            :aria-current="activePage === 'Home' ? 'page' : undefined"
            class="p-1.5 rounded-md inline-flex items-center cursor-pointer transition focus-visible:outline-none focus-visible:focus-ring"
            :class="
              activePage === 'Home'
                ? 'bg-neutral-50 text-neutral-900'
                : 'text-neutral-500 hover:bg-white hover:text-neutral-700'
            "
            @click="selectPage('Home')"
          >
            <Icon name="general/home-line" size="md" />
          </button>
        </li>

        <li class="inline-flex items-center" aria-hidden="true">
          <Icon name="arrows/chevron-right" size="sm" class="text-neutral-300" />
        </li>

        <!-- Settings -->
        <li class="inline-flex items-center">
          <button
            type="button"
            :aria-current="activePage === 'Settings' ? 'page' : undefined"
            class="inline-flex items-center px-2.5 py-1 rounded-md text-sm font-semibold leading-5 whitespace-nowrap cursor-pointer transition focus-visible:outline-none focus-visible:focus-ring"
            :class="
              activePage === 'Settings'
                ? 'bg-neutral-50 text-neutral-900'
                : 'text-neutral-700 hover:bg-white'
            "
            @click="selectPage('Settings')"
          >
            Settings
          </button>
        </li>

        <li class="inline-flex items-center" aria-hidden="true">
          <Icon name="arrows/chevron-right" size="sm" class="text-neutral-300" />
        </li>

        <!-- Ellipsis Dropdown -->
        <li ref="dropdownRef" class="relative inline-flex items-center">
          <button
            ref="triggerRef"
            type="button"
            aria-label="Intermediate pages"
            aria-haspopup="menu"
            :aria-expanded="dropdownOpen"
            :aria-controls="menuId"
            class="inline-flex items-center px-2.5 py-1 rounded-md text-sm font-semibold leading-5 whitespace-nowrap cursor-pointer transition focus-visible:outline-none focus-visible:focus-ring"
            :class="
              dropdownOpen || isIntermediateActive
                ? 'bg-white text-neutral-900'
                : 'text-neutral-700 hover:bg-white'
            "
            @click="toggleDropdown"
            @keydown="handleTriggerKeydown"
          >
            ...
          </button>

          <div
            v-if="dropdownOpen"
            :id="menuId"
            role="menu"
            aria-label="Intermediate pages"
            class="dropdown-menu absolute z-20 left-0 top-full mt-2 w-44"
          >
            <div class="dropdown-section">
              <button
                v-for="(page, index) in intermediatePages"
                :key="page"
                :ref="(el) => setMenuItemRef(el, index)"
                type="button"
                role="menuitem"
                :aria-current="activePage === page ? 'page' : undefined"
                class="dropdown-item w-full text-left focus-visible:outline-none focus-visible:focus-ring"
                :class="
                  activePage === page
                    ? 'bg-neutral-50 text-neutral-900 font-semibold'
                    : 'text-neutral-700'
                "
                @click="selectPage(page, true)"
                @keydown="handleMenuKeydown($event, index)"
              >
                <span>{{ page }}</span>
              </button>
            </div>
          </div>
        </li>

        <li class="inline-flex items-center" aria-hidden="true">
          <Icon name="arrows/chevron-right" size="sm" class="text-neutral-300" />
        </li>

        <!-- Team -->
        <li class="inline-flex items-center">
          <button
            type="button"
            :aria-current="activePage === 'Team' ? 'page' : undefined"
            class="inline-flex items-center px-2.5 py-1 rounded-md text-sm font-semibold leading-5 whitespace-nowrap cursor-pointer transition focus-visible:outline-none focus-visible:focus-ring"
            :class="
              activePage === 'Team'
                ? 'bg-neutral-50 text-neutral-900'
                : 'text-neutral-700 hover:bg-white'
            "
            @click="selectPage('Team')"
          >
            Team
          </button>
        </li>
      </ol>
    </nav>

    <span class="text-xs text-neutral-500 whitespace-nowrap" aria-live="polite">
      Current page: <strong class="text-neutral-800">{{ activePage }}</strong>
    </span>
  </div>
</template>
