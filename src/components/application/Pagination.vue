<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export interface Props {
  totalPages?: number;
  initialPage?: number;
  variant?: "page" | "card" | "minimal" | "button-group";
  shape?: "square" | "circle";
  align?: "left" | "right" | "center";
  ariaLabel?: string;
  showPerPage?: boolean;
  perPageOptions?: number[];
  initialPerPage?: number;
  mobile?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  totalPages: 10,
  initialPage: 1,
  variant: "card",
  shape: "square",
  align: "center",
  ariaLabel: "Pagination",
  showPerPage: false,
  perPageOptions: () => [10, 20, 50],
  initialPerPage: 10,
  mobile: false,
});

const emit = defineEmits<{
  change: [page: number];
  "update:perPage": [perPage: number];
}>();

const dropdownId = useId();
const safeTotalPages = computed(() => Math.max(1, Math.floor(props.totalPages || 1)));

function clampPage(page: number): number {
  return Math.min(safeTotalPages.value, Math.max(1, Math.floor(page || 1)));
}

const currentPage = ref(clampPage(props.initialPage));
const selectedPerPage = ref(props.initialPerPage);
const dropdownOpen = ref(false);
const dropdownRoot = ref<HTMLElement | null>(null);
const triggerBtn = ref<HTMLButtonElement | null>(null);
const menuItems = ref<HTMLButtonElement[]>([]);

watch(
  () => props.initialPage,
  (val) => {
    currentPage.value = clampPage(val);
  }
);

watch(
  () => props.totalPages,
  () => {
    currentPage.value = clampPage(currentPage.value);
  }
);

watch(
  () => props.initialPerPage,
  (val) => {
    selectedPerPage.value = val;
  }
);

const visiblePages = computed<(number | "...")[]>(() => {
  const total = safeTotalPages.value;
  const p = currentPage.value;

  if (props.mobile && props.variant === "button-group") {
    if (total <= 5) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    if (p <= 2 || p >= total - 1) {
      return [1, 2, "...", total - 1, total];
    }
    return [1, "...", p, "...", total];
  }

  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  if (p <= 3 || p >= total - 2) {
    return [1, 2, 3, "...", total - 2, total - 1, total];
  }
  return [1, "...", p - 1, p, p + 1, "...", total];
});

const buttonGroupAlignClass = computed(() => {
  if (props.align === "left") return "justify-start";
  if (props.align === "right") return "justify-end";
  return "justify-center";
});

const shapeButtonClass = computed(() =>
  props.shape === "circle" ? "pagination-item-circle rounded-full" : "rounded-lg"
);

const mobileIconShapeClass = computed(() =>
  props.shape === "circle" ? "rounded-full" : ""
);

function goTo(page: number) {
  const next = clampPage(page);
  if (next === currentPage.value && page >= 1 && page <= safeTotalPages.value) return;
  if (page < 1 || page > safeTotalPages.value) return;
  currentPage.value = next;
  emit("change", next);
}

function toggleDropdown() {
  dropdownOpen.value = !dropdownOpen.value;
  if (dropdownOpen.value) {
    nextTick(() => {
      const idx = Math.max(0, props.perPageOptions.indexOf(selectedPerPage.value));
      menuItems.value[idx]?.focus();
    });
  }
}

function closeDropdown(returnFocus = false) {
  if (!dropdownOpen.value) return;
  dropdownOpen.value = false;
  if (returnFocus) {
    nextTick(() => triggerBtn.value?.focus());
  }
}

function selectPerPage(value: number) {
  selectedPerPage.value = value;
  emit("update:perPage", value);
  closeDropdown(true);
}

function onDropdownKeydown(e: KeyboardEvent) {
  if (!dropdownOpen.value) return;
  const count = menuItems.value.length;
  if (e.key === "Escape") {
    e.preventDefault();
    closeDropdown(true);
    return;
  }
  if (count === 0) return;
  const currentIdx = menuItems.value.indexOf(document.activeElement as HTMLButtonElement);
  if (e.key === "ArrowDown") {
    e.preventDefault();
    menuItems.value[(currentIdx + 1 + count) % count]?.focus();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    menuItems.value[(currentIdx - 1 + count) % count]?.focus();
  } else if (e.key === "Home") {
    e.preventDefault();
    menuItems.value[0]?.focus();
  } else if (e.key === "End") {
    e.preventDefault();
    menuItems.value[count - 1]?.focus();
  }
}

function onDocumentClick(e: MouseEvent) {
  if (!dropdownOpen.value || !dropdownRoot.value) return;
  if (!dropdownRoot.value.contains(e.target as Node)) {
    closeDropdown(false);
  }
}

function setMenuItemRef(el: unknown, idx: number) {
  if (el instanceof HTMLButtonElement) {
    menuItems.value[idx] = el;
  }
}

onMounted(() => {
  document.addEventListener("click", onDocumentClick);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", onDocumentClick);
});
</script>

<template>
  <nav :aria-label="ariaLabel" class="w-full min-w-0">
    <!-- Mobile compact layout for Page, Card, and Minimal -->
    <div
      v-if="mobile && variant !== 'button-group'"
      :class="[
        'flex items-center justify-between gap-3',
        variant === 'page'
          ? 'pt-4 border-t border-neutral-200'
          : 'px-4 py-3 rounded-xl border border-neutral-200 bg-white',
      ]"
    >
      <button
        type="button"
        aria-label="Previous page"
        :class="['btn btn-secondary btn-icon-sm shrink-0', mobileIconShapeClass]"
        :disabled="currentPage <= 1"
        @click="goTo(currentPage - 1)"
      >
        <Icon name="arrows/arrows-24" size="sm" />
      </button>
      <span class="text-sm font-medium text-neutral-700 whitespace-nowrap">
        Page {{ currentPage }} of {{ safeTotalPages }}
      </span>
      <button
        type="button"
        aria-label="Next page"
        :class="['btn btn-secondary btn-icon-sm shrink-0', mobileIconShapeClass]"
        :disabled="currentPage >= safeTotalPages"
        @click="goTo(currentPage + 1)"
      >
        <Icon name="arrows/arrow-right" size="sm" />
      </button>
    </div>

    <!-- Minimal -->
    <div
      v-else-if="variant === 'minimal'"
      class="px-4 sm:px-6 py-3 rounded-xl border border-neutral-200 bg-white flex flex-wrap items-center justify-between gap-3 min-w-0"
    >
      <template v-if="align === 'center'">
        <button
          type="button"
          class="btn btn-secondary btn-sm whitespace-nowrap"
          :disabled="currentPage <= 1"
          @click="goTo(currentPage - 1)"
        >
          Previous
        </button>

        <div class="flex items-center gap-3 shrink-0 flex-wrap justify-center">
          <span class="text-sm font-medium text-neutral-700 whitespace-nowrap shrink-0">
            Page {{ currentPage }} of {{ safeTotalPages }}
          </span>
          <div
            v-if="showPerPage"
            ref="dropdownRoot"
            class="relative shrink-0"
            @keydown="onDropdownKeydown"
          >
            <button
              :id="`${dropdownId}-trigger`"
              ref="triggerBtn"
              type="button"
              :aria-expanded="dropdownOpen ? 'true' : 'false'"
              aria-haspopup="menu"
              :aria-controls="dropdownOpen ? `${dropdownId}-menu` : undefined"
              :aria-label="`Rows per page, ${ariaLabel}`"
              class="btn btn-sm btn-secondary whitespace-nowrap"
              @click="toggleDropdown"
            >
              <span>{{ selectedPerPage }} per page</span>
              <Icon name="arrows/arrows-50" size="sm" class="text-neutral-500" />
            </button>
            <div
              v-if="dropdownOpen"
              :id="`${dropdownId}-menu`"
              role="menu"
              :aria-labelledby="`${dropdownId}-trigger`"
              class="dropdown-menu absolute left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 top-full mt-1.5 w-36 z-30"
            >
              <div class="dropdown-section">
                <button
                  v-for="(option, idx) in perPageOptions"
                  :key="option"
                  :ref="(el) => setMenuItemRef(el, idx)"
                  type="button"
                  role="menuitem"
                  :class="[
                    'dropdown-item',
                    option === selectedPerPage && 'bg-neutral-50 text-neutral-900 font-semibold',
                  ]"
                  @click="selectPerPage(option)"
                >
                  {{ option }} per page
                </button>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          class="btn btn-secondary btn-sm whitespace-nowrap"
          :disabled="currentPage >= safeTotalPages"
          @click="goTo(currentPage + 1)"
        >
          Next
        </button>
      </template>

      <template v-else>
        <div class="flex items-center gap-3 shrink-0 flex-wrap">
          <span class="text-sm font-medium text-neutral-700 whitespace-nowrap shrink-0">
            Page {{ currentPage }} of {{ safeTotalPages }}
          </span>
          <div
            v-if="showPerPage"
            ref="dropdownRoot"
            class="relative shrink-0"
            @keydown="onDropdownKeydown"
          >
            <button
              :id="`${dropdownId}-trigger`"
              ref="triggerBtn"
              type="button"
              :aria-expanded="dropdownOpen ? 'true' : 'false'"
              aria-haspopup="menu"
              :aria-controls="dropdownOpen ? `${dropdownId}-menu` : undefined"
              :aria-label="`Rows per page, ${ariaLabel}`"
              class="btn btn-sm btn-secondary whitespace-nowrap"
              @click="toggleDropdown"
            >
              <span>{{ selectedPerPage }} per page</span>
              <Icon name="arrows/arrows-50" size="sm" class="text-neutral-500" />
            </button>
            <div
              v-if="dropdownOpen"
              :id="`${dropdownId}-menu`"
              role="menu"
              :aria-labelledby="`${dropdownId}-trigger`"
              class="dropdown-menu absolute left-0 top-full mt-1.5 w-36 z-30"
            >
              <div class="dropdown-section">
                <button
                  v-for="(option, idx) in perPageOptions"
                  :key="option"
                  :ref="(el) => setMenuItemRef(el, idx)"
                  type="button"
                  role="menuitem"
                  :class="[
                    'dropdown-item',
                    option === selectedPerPage && 'bg-neutral-50 text-neutral-900 font-semibold',
                  ]"
                  @click="selectPerPage(option)"
                >
                  {{ option }} per page
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button
            type="button"
            class="btn btn-secondary btn-sm whitespace-nowrap"
            :disabled="currentPage <= 1"
            @click="goTo(currentPage - 1)"
          >
            Previous
          </button>
          <button
            type="button"
            class="btn btn-secondary btn-sm whitespace-nowrap"
            :disabled="currentPage >= safeTotalPages"
            @click="goTo(currentPage + 1)"
          >
            Next
          </button>
        </div>
      </template>
    </div>

    <!-- Button Group -->
    <div
      v-else-if="variant === 'button-group'"
      :class="['flex w-full min-w-0', buttonGroupAlignClass]"
    >
      <div class="btn-group btn-group-sm max-w-full overflow-x-auto">
        <button
          type="button"
          class="btn-group-item inline-flex items-center gap-1.5"
          :aria-label="mobile ? 'Previous' : undefined"
          :disabled="currentPage <= 1"
          @click="goTo(currentPage - 1)"
        >
          <Icon name="arrows/arrows-24" size="sm" />
          <span v-if="!mobile">Previous</span>
        </button>

        <template v-for="(item, idx) in visiblePages" :key="`${item}-${idx}`">
          <span
            v-if="item === '...'"
            aria-hidden="true"
            class="btn-group-item pointer-events-none"
          >...</span>
          <button
            v-else
            type="button"
            :aria-current="item === currentPage ? 'page' : undefined"
            :class="['btn-group-item', item === currentPage && 'is-active']"
            @click="goTo(item)"
          >
            {{ item }}
          </button>
        </template>

        <button
          type="button"
          class="btn-group-item inline-flex items-center gap-1.5"
          :aria-label="mobile ? 'Next' : undefined"
          :disabled="currentPage >= safeTotalPages"
          @click="goTo(currentPage + 1)"
        >
          <span v-if="!mobile">Next</span>
          <Icon name="arrows/arrow-right" size="sm" />
        </button>
      </div>
    </div>

    <!-- Page default -->
    <div
      v-else-if="variant === 'page'"
      class="pt-4 border-t border-neutral-200 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 min-w-0"
    >
      <button
        type="button"
        class="btn btn-link-gray btn-link-sm whitespace-nowrap"
        :disabled="currentPage <= 1"
        @click="goTo(currentPage - 1)"
      >
        <Icon name="arrows/arrows-24" size="md" />
        <span>Previous</span>
      </button>

      <div class="flex items-center gap-0.5 flex-wrap justify-center">
        <template v-for="(item, idx) in visiblePages" :key="`${item}-${idx}`">
          <span
            v-if="item === '...'"
            aria-hidden="true"
            class="size-9 text-sm font-medium text-neutral-500 inline-flex items-center justify-center"
          >...</span>
          <button
            v-else
            type="button"
            :aria-current="item === currentPage ? 'page' : undefined"
            :class="[
              'pagination-item size-9 text-sm font-medium inline-flex items-center justify-center',
              shapeButtonClass,
              item === currentPage
                ? 'is-active bg-neutral-50 text-neutral-700 font-medium'
                : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700',
            ]"
            @click="goTo(item)"
          >
            {{ item }}
          </button>
        </template>
      </div>

      <button
        type="button"
        class="btn btn-link-gray btn-link-sm whitespace-nowrap"
        :disabled="currentPage >= safeTotalPages"
        @click="goTo(currentPage + 1)"
      >
        <span>Next</span>
        <Icon name="arrows/arrow-right" size="md" />
      </button>
    </div>

    <!-- Card default -->
    <div
      v-else
      class="px-4 sm:px-6 py-3 rounded-xl border border-neutral-200 bg-white flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 min-w-0"
    >
      <button
        type="button"
        class="btn btn-secondary btn-sm whitespace-nowrap"
        :disabled="currentPage <= 1"
        @click="goTo(currentPage - 1)"
      >
        <Icon name="arrows/arrows-24" size="sm" />
        <span>Previous</span>
      </button>

      <div class="flex items-center gap-0.5 flex-wrap justify-center">
        <template v-for="(item, idx) in visiblePages" :key="`${item}-${idx}`">
          <span
            v-if="item === '...'"
            aria-hidden="true"
            class="size-9 text-sm font-medium text-neutral-500 inline-flex items-center justify-center"
          >...</span>
          <button
            v-else
            type="button"
            :aria-current="item === currentPage ? 'page' : undefined"
            :class="[
              'pagination-item size-9 text-sm font-medium inline-flex items-center justify-center',
              shapeButtonClass,
              item === currentPage
                ? 'is-active bg-neutral-50 text-neutral-700 font-medium'
                : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700',
            ]"
            @click="goTo(item)"
          >
            {{ item }}
          </button>
        </template>
      </div>

      <button
        type="button"
        class="btn btn-secondary btn-sm whitespace-nowrap"
        :disabled="currentPage >= safeTotalPages"
        @click="goTo(currentPage + 1)"
      >
        <span>Next</span>
        <Icon name="arrows/arrow-right" size="sm" />
      </button>
    </div>
  </nav>
</template>
