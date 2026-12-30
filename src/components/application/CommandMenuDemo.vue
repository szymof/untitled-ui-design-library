<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import Icon from "@/components/foundations/Icon.vue";
import {
  COMMAND_DEMO_CATEGORIES,
  COMMAND_DEMO_ITEMS,
  COMMAND_MODAL_ITEMS,
  type CommandDemoCategory,
  type CommandDemoItem,
  type CommandModalItem,
} from "@/data/commandMenus";

const instanceId = useId();
const inlineListboxId = `${instanceId}-inline-listbox`;
const modalTitleId = `${instanceId}-modal-title`;
const modalListboxId = `${instanceId}-modal-listbox`;

// Inline split-preview state
const inlineInputRef = ref<HTMLInputElement | null>(null);
const inlineListboxRef = ref<HTMLElement | null>(null);
const inlineQuery = ref("");
const activeCategory = ref<CommandDemoCategory>("all");
const inlineActiveIdx = ref(0);

// Live status state
const statusKind = ref<"Selected" | "Executed" | "Action triggered">("Selected");
const statusValue = ref("Olivia Rhye (@olivia)");

// Modal dialog state
const modalRef = ref<HTMLDialogElement | null>(null);
const modalInputRef = ref<HTMLInputElement | null>(null);
const modalListboxRef = ref<HTMLElement | null>(null);
const modalQuery = ref("");
const modalActiveIdx = ref(0);
const isModalOpen = ref(false);
let pressedOutsideModal = false;

const filteredInlineItems = computed(() => {
  const q = inlineQuery.value.trim().toLowerCase();
  return COMMAND_DEMO_ITEMS.filter((item) => {
    const matchesCat = activeCategory.value === "all" || item.category === activeCategory.value;
    const haystack = `${item.title} ${item.subtitle} ${item.handle ?? ""} ${item.description}`.toLowerCase();
    const matchesQuery = !q || haystack.includes(q);
    return matchesCat && matchesQuery;
  });
});

const activeInlineItem = computed<CommandDemoItem | null>(
  () => filteredInlineItems.value[inlineActiveIdx.value] ?? null
);

const activeInlineOptionId = computed(() => {
  const item = activeInlineItem.value;
  return item ? getInlineOptionId(item) : undefined;
});

const filteredModalItems = computed(() => {
  const q = modalQuery.value.trim().toLowerCase();
  if (!q) return COMMAND_MODAL_ITEMS;
  return COMMAND_MODAL_ITEMS.filter((item) =>
    `${item.title} ${item.subtitle}`.toLowerCase().includes(q)
  );
});

const activeModalOptionId = computed(() => {
  const item = filteredModalItems.value[modalActiveIdx.value];
  return item ? getModalOptionId(item) : undefined;
});

function getInlineOptionId(item: CommandDemoItem): string {
  return `${inlineListboxId}-opt-${item.id}`;
}

function getModalOptionId(item: CommandModalItem): string {
  return `${modalListboxId}-opt-${item.id}`;
}

function setStatus(kind: "Selected" | "Executed" | "Action triggered", value: string) {
  statusKind.value = kind;
  statusValue.value = value;
}

watch([inlineQuery, activeCategory], () => {
  inlineActiveIdx.value = 0;
  const first = filteredInlineItems.value[0];
  if (first) {
    setStatus("Selected", first.title);
  }
});

watch(modalQuery, () => {
  modalActiveIdx.value = 0;
});

function scrollOptionIntoView(container: HTMLElement | null, id: string | undefined) {
  if (!container || !id) return;
  nextTick(() => {
    const el = container.querySelector<HTMLElement>(`[id="${CSS.escape(id)}"]`);
    el?.scrollIntoView({ block: "nearest" });
  });
}

function selectCategory(cat: CommandDemoCategory) {
  activeCategory.value = cat;
}

function setInlineActive(idx: number) {
  inlineActiveIdx.value = idx;
  const item = filteredInlineItems.value[idx];
  if (item) {
    setStatus("Selected", item.title);
  }
}

function triggerInlineAction() {
  const item = activeInlineItem.value;
  if (!item) return;
  setStatus("Action triggered", `${item.cta} — ${item.title}`);
}

function clearInlineFilter() {
  inlineQuery.value = "";
  activeCategory.value = "all";
  inlineActiveIdx.value = 0;
  const first = filteredInlineItems.value[0];
  if (first) {
    setStatus("Selected", first.title);
  }
  nextTick(() => inlineInputRef.value?.focus());
}

function onInlineKeydown(e: KeyboardEvent) {
  const len = filteredInlineItems.value.length;
  if (!len) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    setInlineActive((inlineActiveIdx.value + 1) % len);
    scrollOptionIntoView(inlineListboxRef.value, activeInlineOptionId.value);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    setInlineActive((inlineActiveIdx.value - 1 + len) % len);
    scrollOptionIntoView(inlineListboxRef.value, activeInlineOptionId.value);
  } else if (e.key === "Home") {
    e.preventDefault();
    setInlineActive(0);
    scrollOptionIntoView(inlineListboxRef.value, activeInlineOptionId.value);
  } else if (e.key === "End") {
    e.preventDefault();
    setInlineActive(len - 1);
    scrollOptionIntoView(inlineListboxRef.value, activeInlineOptionId.value);
  } else if (e.key === "Enter" && e.target === inlineInputRef.value) {
    e.preventDefault();
    triggerInlineAction();
  }
}

// Modal controls
function openModal() {
  modalQuery.value = "";
  modalActiveIdx.value = 0;
  if (!modalRef.value?.open) {
    modalRef.value?.showModal();
  }
  isModalOpen.value = true;
  requestAnimationFrame(() => modalInputRef.value?.focus());
}

function closeModal() {
  if (modalRef.value?.open) {
    modalRef.value.close();
  }
  isModalOpen.value = false;
}

function onModalClose() {
  isModalOpen.value = false;
  pressedOutsideModal = false;
}

function isOutsideDialog(e: PointerEvent, dialog: HTMLDialogElement): boolean {
  const r = dialog.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
}

function onModalPointerDown(e: PointerEvent) {
  const dialog = modalRef.value;
  pressedOutsideModal = Boolean(dialog && dialog.open && isOutsideDialog(e, dialog));
}

function onModalPointerUp(e: PointerEvent) {
  const dialog = modalRef.value;
  if (pressedOutsideModal && dialog && dialog.open && isOutsideDialog(e, dialog)) {
    closeModal();
  }
  pressedOutsideModal = false;
}

function clearModalSearch() {
  modalQuery.value = "";
  modalActiveIdx.value = 0;
  nextTick(() => modalInputRef.value?.focus());
}

function executeModalItem(item: CommandModalItem) {
  setStatus("Executed", item.title);
  closeModal();
}

function onModalKeydown(e: KeyboardEvent) {
  const len = filteredModalItems.value.length;
  if (!len) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    modalActiveIdx.value = (modalActiveIdx.value + 1) % len;
    scrollOptionIntoView(modalListboxRef.value, activeModalOptionId.value);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    modalActiveIdx.value = (modalActiveIdx.value - 1 + len) % len;
    scrollOptionIntoView(modalListboxRef.value, activeModalOptionId.value);
  } else if (e.key === "Home") {
    e.preventDefault();
    modalActiveIdx.value = 0;
    scrollOptionIntoView(modalListboxRef.value, activeModalOptionId.value);
  } else if (e.key === "End") {
    e.preventDefault();
    modalActiveIdx.value = len - 1;
    scrollOptionIntoView(modalListboxRef.value, activeModalOptionId.value);
  } else if (e.key === "Enter" && e.target === modalInputRef.value) {
    e.preventDefault();
    const item = filteredModalItems.value[modalActiveIdx.value] ?? filteredModalItems.value[0];
    if (item) executeModalItem(item);
  }
}

function onGlobalShortcut(e: KeyboardEvent) {
  if (e.defaultPrevented) return;
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (modalRef.value?.open) closeModal();
    else openModal();
  }
}

onMounted(() => {
  window.addEventListener("keydown", onGlobalShortcut);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onGlobalShortcut);
});
</script>

<template>
  <div class="flex flex-col gap-6 rounded-xl border border-neutral-200 bg-neutral-50 p-4 sm:p-6 min-w-0">
    <!-- Toolbar -->
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="flex min-w-0 max-w-full flex-wrap items-center gap-3">
        <button type="button" class="btn btn-md btn-primary" @click="openModal">
          <Icon name="general/search-lg" size="sm" />
          <span>Open command menu (⌘K)</span>
        </button>
        <div
          class="btn-group btn-group-md max-w-full overflow-x-auto"
          role="group"
          aria-label="Filter command palette category"
        >
          <button
            v-for="cat in COMMAND_DEMO_CATEGORIES"
            :key="cat.id"
            type="button"
            :class="['btn-group-item', activeCategory === cat.id && 'is-active']"
            :aria-pressed="activeCategory === cat.id ? 'true' : 'false'"
            @click="selectCategory(cat.id)"
          >
            {{ cat.label }}
          </button>
        </div>
      </div>

      <div class="text-sm text-neutral-600" role="status" aria-live="polite">
        {{ statusKind }}: <span class="font-medium text-neutral-900">{{ statusValue }}</span>
      </div>
    </div>

    <!-- Inline interactive split-preview command menu -->
    <div
      class="command-menu @container w-full max-w-[760px] min-w-0"
      @keydown="onInlineKeydown"
    >
      <div class="command-search">
        <Icon name="general/search-lg" size="md" class="shrink-0 text-neutral-400" />
        <input
          ref="inlineInputRef"
          v-model="inlineQuery"
          type="search"
          role="combobox"
          :aria-expanded="filteredInlineItems.length > 0 ? 'true' : 'false'"
          :aria-controls="inlineListboxId"
          aria-autocomplete="list"
          :aria-activedescendant="activeInlineOptionId"
          class="min-w-0 flex-1 bg-transparent text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
          placeholder="Search people, commands, or integrations..."
          aria-label="Search commands"
        />
        <kbd class="command-kbd shrink-0">⌘K</kbd>
      </div>

      <div class="grid min-h-[320px] grid-cols-1 @lg:grid-cols-[minmax(0,1fr)_260px]">
        <div
          :id="inlineListboxId"
          ref="inlineListboxRef"
          role="listbox"
          aria-label="Command results"
          class="flex max-h-[340px] flex-col gap-0.5 overflow-y-auto border-b border-neutral-200 py-2 @lg:border-r @lg:border-b-0"
        >
          <button
            v-for="(item, idx) in filteredInlineItems"
            :id="getInlineOptionId(item)"
            :key="item.id"
            type="button"
            role="option"
            tabindex="-1"
            :aria-selected="idx === inlineActiveIdx ? 'true' : 'false'"
            :class="['command-item', idx === inlineActiveIdx && 'is-active']"
            @click="setInlineActive(idx)"
            @mouseenter="setInlineActive(idx)"
          >
            <span v-if="item.avatar" class="avatar avatar-xs shrink-0">
              <img :src="item.avatar" :alt="item.title" class="avatar-img" />
            </span>
            <img
              v-else-if="item.image"
              :src="item.image"
              alt=""
              class="size-5 shrink-0"
              aria-hidden="true"
            />
            <Icon
              v-else-if="item.icon"
              :name="item.icon"
              size="md"
              class="shrink-0 text-neutral-500"
            />

            <span v-if="item.handle" class="flex min-w-0 flex-1 items-baseline gap-1.5">
              <span class="truncate text-sm font-medium text-neutral-900">{{ item.title }}</span>
              <span class="truncate text-xs text-neutral-500">{{ item.handle }}</span>
            </span>
            <span v-else class="min-w-0 flex-1 truncate text-sm font-medium text-neutral-900">
              {{ item.title }}
            </span>

            <span
              v-if="item.badgeLabel"
              :class="[
                'badge badge-pill badge-sm shrink-0',
                item.badgeColor === 'brand' ? 'badge-brand' : 'badge-gray',
              ]"
            >
              {{ item.badgeLabel }}
            </span>
            <kbd v-else-if="item.shortcut" class="command-kbd shrink-0">{{ item.shortcut }}</kbd>
          </button>

          <!-- Empty state when search has no matches -->
          <div
            v-if="filteredInlineItems.length === 0"
            class="flex flex-col items-center gap-3 px-4 py-8 text-center"
          >
            <div class="banner-icon-modern">
              <Icon name="general/search-lg" size="md" class="text-neutral-700" />
            </div>
            <div class="flex flex-col gap-0.5">
              <div class="text-sm font-semibold text-neutral-900">No results found</div>
              <p class="text-xs text-neutral-600">Try a different keyword or clear your search.</p>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" @click="clearInlineFilter">
              Clear search
            </button>
          </div>
        </div>

        <!-- Live detail preview pane -->
        <div class="flex flex-col items-center justify-between gap-4 bg-neutral-50/50 p-5 text-center">
          <template v-if="activeInlineItem">
            <div class="flex flex-col items-center gap-3 pt-2">
              <img
                v-if="activeInlineItem.image && activeInlineItem.category === 'users'"
                :src="activeInlineItem.image"
                alt=""
                class="size-14 rounded-full border border-neutral-200 object-cover shadow-xs"
                aria-hidden="true"
              />
              <div
                v-else-if="activeInlineItem.image && activeInlineItem.category === 'integrations'"
                class="flex size-12 items-center justify-center rounded-xl border border-neutral-200 bg-white shadow-xs"
              >
                <img :src="activeInlineItem.image" alt="" class="size-8" aria-hidden="true" />
              </div>
              <div class="flex flex-col gap-1">
                <div class="text-base font-semibold text-neutral-900">{{ activeInlineItem.title }}</div>
                <div class="text-xs font-medium text-brand-700">{{ activeInlineItem.subtitle }}</div>
                <p class="mt-1 text-xs text-neutral-600">{{ activeInlineItem.description }}</p>
              </div>
            </div>
            <button
              type="button"
              class="btn btn-sm btn-primary w-full justify-center"
              @click="triggerInlineAction"
            >
              {{ activeInlineItem.cta }}
            </button>
          </template>
          <div v-else class="flex flex-1 flex-col items-center justify-center gap-1 py-6">
            <div class="text-sm font-medium text-neutral-700">No item selected</div>
            <p class="text-xs text-neutral-500">Adjust your search or filter to preview details.</p>
          </div>
        </div>
      </div>

      <div class="command-footer">
        <div class="flex flex-wrap items-center gap-4 text-xs font-medium text-neutral-500">
          <span class="inline-flex items-center gap-1.5">
            <kbd class="command-kbd">↑</kbd><kbd class="command-kbd">↓</kbd> to navigate
          </span>
          <span class="inline-flex items-center gap-1.5">
            <kbd class="command-kbd">↵</kbd> to select
          </span>
        </div>
        <button
          type="button"
          class="cursor-pointer rounded text-xs font-medium text-neutral-500 transition hover:text-neutral-900 focus-visible:outline-none focus-visible:focus-ring"
          @click="clearInlineFilter"
        >
          Reset filter
        </button>
      </div>
    </div>

    <!-- Primary page-level modal <dialog> for ⌘K / button trigger -->
    <dialog
      ref="modalRef"
      class="command-dialog"
      closedby="any"
      data-command-menu-primary
      :aria-labelledby="modalTitleId"
      @close="onModalClose"
      @pointerdown="onModalPointerDown"
      @pointerup="onModalPointerUp"
    >
      <h2 :id="modalTitleId" class="sr-only">Quick command menu</h2>
      <div class="command-menu w-full" @keydown="onModalKeydown">
        <div class="command-search">
          <Icon name="general/search-lg" size="md" class="shrink-0 text-neutral-400" />
          <input
            ref="modalInputRef"
            v-model="modalQuery"
            type="search"
            role="combobox"
            :aria-expanded="isModalOpen && filteredModalItems.length > 0 ? 'true' : 'false'"
            :aria-controls="modalListboxId"
            aria-autocomplete="list"
            :aria-activedescendant="activeModalOptionId"
            class="min-w-0 flex-1 bg-transparent text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
            placeholder="Type a command or search..."
            aria-label="Search modal commands"
          />
          <button
            type="button"
            class="command-kbd cursor-pointer transition hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:focus-ring"
            aria-label="Close command menu"
            @click="closeModal"
          >
            esc
          </button>
        </div>

        <div
          :id="modalListboxId"
          ref="modalListboxRef"
          role="listbox"
          aria-label="Modal command results"
          class="flex max-h-72 flex-col gap-0.5 overflow-y-auto py-2"
        >
          <button
            v-for="(item, idx) in filteredModalItems"
            :id="getModalOptionId(item)"
            :key="item.id"
            type="button"
            role="option"
            tabindex="-1"
            :aria-selected="idx === modalActiveIdx ? 'true' : 'false'"
            :class="['command-item', idx === modalActiveIdx && 'is-active']"
            @click="executeModalItem(item)"
            @mouseenter="modalActiveIdx = idx"
          >
            <span v-if="item.avatar" class="avatar avatar-xs shrink-0">
              <img :src="item.avatar" :alt="item.title" class="avatar-img" />
            </span>
            <img
              v-else-if="item.image"
              :src="item.image"
              alt=""
              class="size-5 shrink-0"
              aria-hidden="true"
            />
            <Icon
              v-else-if="item.icon"
              :name="item.icon"
              size="md"
              class="shrink-0 text-neutral-500"
            />

            <span v-if="item.avatar || item.image" class="flex min-w-0 flex-1 items-baseline gap-1.5">
              <span class="truncate text-sm font-medium text-neutral-900">{{ item.title }}</span>
              <span class="truncate text-xs text-neutral-500">{{ item.subtitle }}</span>
            </span>
            <span v-else class="min-w-0 flex-1 truncate text-sm font-medium text-neutral-900">
              {{ item.title }}
            </span>

            <kbd v-if="item.shortcut" class="command-kbd shrink-0">{{ item.shortcut }}</kbd>
          </button>

          <div
            v-if="filteredModalItems.length === 0"
            class="flex flex-col items-center gap-3 px-4 py-8 text-center"
          >
            <div class="banner-icon-modern">
              <Icon name="general/search-lg" size="md" class="text-neutral-700" />
            </div>
            <div class="text-sm font-semibold text-neutral-900">No commands found</div>
            <button type="button" class="btn btn-sm btn-secondary" @click="clearModalSearch">
              Clear search
            </button>
          </div>
        </div>

        <div class="command-footer">
          <div class="flex flex-wrap items-center gap-4 text-xs font-medium text-neutral-500">
            <span class="inline-flex items-center gap-1.5">
              <kbd class="command-kbd">↑</kbd><kbd class="command-kbd">↓</kbd> to navigate
            </span>
            <span class="inline-flex items-center gap-1.5">
              <kbd class="command-kbd">↵</kbd> to select
            </span>
            <span class="inline-flex items-center gap-1.5">
              <kbd class="command-kbd">esc</kbd> to close
            </span>
          </div>
        </div>
      </div>
    </dialog>
  </div>
</template>
