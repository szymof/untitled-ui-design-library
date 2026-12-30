<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export interface Props {
  totalItems?: number;
  initialPerPage?: number;
  perPageOptions?: number[];
  initialPage?: number;
  initialShape?: "square" | "circle";
}

const props = withDefaults(defineProps<Props>(), {
  totalItems: 100,
  initialPerPage: 10,
  perPageOptions: () => [5, 10, 20],
  initialPage: 1,
  initialShape: "square",
});

const dropdownId = useId();
const shape = ref<"square" | "circle">(props.initialShape);
const perPage = ref<number>(Math.max(5, props.initialPerPage));
const page = ref<number>(Math.max(1, props.initialPage));
const dropdownOpen = ref(false);
const dropdownRoot = ref<HTMLElement | null>(null);
const triggerBtn = ref<HTMLButtonElement | null>(null);
const menuItems = ref<HTMLButtonElement[]>([]);

const totalPages = computed(() => Math.max(1, Math.ceil(props.totalItems / perPage.value)));
const clampedPage = computed(() => Math.min(totalPages.value, Math.max(1, page.value)));

const pageEntries = computed<(number | "ellipsis")[]>(() => {
  const items: (number | "ellipsis")[] = [];
  const total = totalPages.value;
  const current = clampedPage.value;
  for (let i = 1; i <= total; i += 1) {
    const show = i === 1 || i === total || Math.abs(i - current) <= 1;
    if (show) {
      items.push(i);
    } else if (items[items.length - 1] !== "ellipsis") {
      items.push("ellipsis");
    }
  }
  return items;
});

const startItem = computed(() =>
  props.totalItems === 0 ? 0 : (clampedPage.value - 1) * perPage.value + 1
);
const endItem = computed(() => Math.min(props.totalItems, clampedPage.value * perPage.value));

const statusText = computed(
  () =>
    `Showing ${startItem.value}–${endItem.value} of ${props.totalItems} items · Page ${clampedPage.value} of ${totalPages.value}`
);

const shapeClass = computed(() => (shape.value === "circle" ? "rounded-full" : "rounded-lg"));

function setShape(nextShape: "square" | "circle") {
  shape.value = nextShape;
}

function goTo(target: number) {
  page.value = Math.min(totalPages.value, Math.max(1, target));
}

function toggleDropdown() {
  dropdownOpen.value = !dropdownOpen.value;
  if (dropdownOpen.value) {
    nextTick(() => {
      const idx = Math.max(0, props.perPageOptions.indexOf(perPage.value));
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
  perPage.value = value;
  page.value = 1;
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
  <div class="p-4 sm:p-6 rounded-xl border border-neutral-200 bg-neutral-50 flex flex-col gap-5 min-w-0">
    <div class="flex items-center justify-between gap-4 flex-wrap">
      <div class="flex items-center gap-2">
        <button
          type="button"
          :class="['btn btn-sm whitespace-nowrap', shape === 'square' ? 'btn-primary' : 'btn-secondary']"
          :aria-pressed="shape === 'square' ? 'true' : 'false'"
          @click="setShape('square')"
        >
          Square
        </button>
        <button
          type="button"
          :class="['btn btn-sm whitespace-nowrap', shape === 'circle' ? 'btn-primary' : 'btn-secondary']"
          :aria-pressed="shape === 'circle' ? 'true' : 'false'"
          @click="setShape('circle')"
        >
          Circle
        </button>
      </div>

      <div class="flex items-center gap-3 shrink-0">
        <span class="text-sm font-medium text-neutral-700 whitespace-nowrap shrink-0">
          Items per page
        </span>
        <div ref="dropdownRoot" class="relative shrink-0" @keydown="onDropdownKeydown">
          <button
            :id="`${dropdownId}-trigger`"
            ref="triggerBtn"
            type="button"
            :aria-expanded="dropdownOpen ? 'true' : 'false'"
            aria-haspopup="menu"
            :aria-controls="dropdownOpen ? `${dropdownId}-menu` : undefined"
            aria-label="Items per page"
            class="btn btn-sm btn-secondary whitespace-nowrap"
            @click="toggleDropdown"
          >
            <span>{{ perPage }} per page</span>
            <Icon name="arrows/arrows-50" size="sm" class="text-neutral-500" />
          </button>

          <div
            v-if="dropdownOpen"
            :id="`${dropdownId}-menu`"
            role="menu"
            :aria-labelledby="`${dropdownId}-trigger`"
            class="dropdown-menu absolute right-0 top-full mt-1.5 w-36 z-30"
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
                  option === perPage && 'bg-neutral-50 text-neutral-900 font-semibold',
                ]"
                @click="selectPerPage(option)"
              >
                {{ option }} per page
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <nav
      aria-label="Interactive pagination"
      class="px-4 sm:px-6 py-4 rounded-xl border border-neutral-200 bg-white flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4 min-w-0"
    >
      <button
        type="button"
        class="btn btn-secondary btn-sm whitespace-nowrap"
        :disabled="clampedPage <= 1"
        @click="goTo(clampedPage - 1)"
      >
        <Icon name="arrows/arrows-24" size="sm" />
        <span>Previous</span>
      </button>

      <div class="flex items-center gap-1 flex-wrap justify-center">
        <template v-for="(entry, idx) in pageEntries" :key="`${entry}-${idx}`">
          <span
            v-if="entry === 'ellipsis'"
            aria-hidden="true"
            class="size-9 text-sm font-medium text-neutral-400 inline-flex items-center justify-center"
          >...</span>
          <button
            v-else
            type="button"
            :aria-current="entry === clampedPage ? 'page' : undefined"
            :class="[
              'size-9 text-sm inline-flex items-center justify-center transition focus-visible:outline-none focus-visible:focus-ring cursor-pointer',
              shapeClass,
              entry === clampedPage
                ? 'bg-brand-50 text-brand-700 font-semibold'
                : 'font-medium text-neutral-600 hover:bg-neutral-50',
            ]"
            @click="goTo(entry)"
          >
            {{ entry }}
          </button>
        </template>
      </div>

      <button
        type="button"
        class="btn btn-secondary btn-sm whitespace-nowrap"
        :disabled="clampedPage >= totalPages"
        @click="goTo(clampedPage + 1)"
      >
        <span>Next</span>
        <Icon name="arrows/arrow-right" size="sm" />
      </button>
    </nav>

    <div class="flex items-center justify-between text-xs text-neutral-600">
      <span role="status" aria-live="polite">{{ statusText }}</span>
    </div>
  </div>
</template>
