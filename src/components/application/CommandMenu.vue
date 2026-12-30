<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export interface CommandItem {
  id: string;
  label: string;
  category: string;
  shortcut?: string;
  icon?: string;
  href?: string;
}

export interface Props {
  items?: CommandItem[];
  triggerVariant?: "button" | "sidebar" | "none";
  placeholder?: string;
  showStatus?: boolean;
  dialogTitle?: string;
  enableGlobalShortcut?: boolean;
  listenGlobalOpen?: boolean;
  primaryShortcut?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [
    { id: "new-project", label: "Create new project", category: "Actions", shortcut: "⌘N", icon: "general/plus" },
    { id: "team", label: "Invite team members", category: "Actions", shortcut: "⌘I", icon: "users/users-01" },
    { id: "docs", label: "Open documentation", category: "Navigation", shortcut: "⌘D", icon: "files/files-02" },
    { id: "settings", label: "Account settings", category: "Navigation", shortcut: "⌘,", icon: "general/settings-01" },
  ],
  triggerVariant: "button",
  placeholder: "Type a command or search...",
  showStatus: true,
  dialogTitle: "Command palette",
  enableGlobalShortcut: true,
  listenGlobalOpen: true,
  primaryShortcut: false,
});

const instanceId = useId();
const titleId = `${instanceId}-title`;
const listboxId = `${instanceId}-listbox`;

const dialogRef = ref<HTMLDialogElement | null>(null);
const searchInputRef = ref<HTMLInputElement | null>(null);
const listboxRef = ref<HTMLElement | null>(null);

const query = ref("");
const activeIdx = ref(0);
const isOpen = ref(false);
const lastSelected = ref<string | null>(null);
let pressedOutsideDialog = false;

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return props.items;
  return props.items.filter(
    (i) => i.label.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)
  );
});

const activeOptionId = computed(() => {
  const item = filtered.value[activeIdx.value];
  return item ? getOptionId(item) : undefined;
});

function getOptionId(item: CommandItem): string {
  return `${listboxId}-opt-${item.id}`;
}

watch([query, () => props.items], () => {
  activeIdx.value = 0;
});

function scrollActiveIntoView() {
  nextTick(() => {
    const id = activeOptionId.value;
    if (!id || !listboxRef.value) return;
    const el = listboxRef.value.querySelector<HTMLElement>(`[id="${CSS.escape(id)}"]`);
    el?.scrollIntoView({ block: "nearest" });
  });
}

function open() {
  query.value = "";
  activeIdx.value = 0;
  if (!dialogRef.value?.open) {
    dialogRef.value?.showModal();
  }
  isOpen.value = true;
  requestAnimationFrame(() => searchInputRef.value?.focus());
}

function close() {
  if (dialogRef.value?.open) {
    dialogRef.value.close();
  }
  isOpen.value = false;
}

function onDialogClose() {
  isOpen.value = false;
  pressedOutsideDialog = false;
}

function isOutsideDialog(e: PointerEvent, dialog: HTMLDialogElement): boolean {
  const r = dialog.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
}

function onDialogPointerDown(e: PointerEvent) {
  const dialog = dialogRef.value;
  pressedOutsideDialog = Boolean(dialog && dialog.open && isOutsideDialog(e, dialog));
}

function onDialogPointerUp(e: PointerEvent) {
  const dialog = dialogRef.value;
  if (pressedOutsideDialog && dialog && dialog.open && isOutsideDialog(e, dialog)) {
    close();
  }
  pressedOutsideDialog = false;
}

function clearSearch() {
  query.value = "";
  activeIdx.value = 0;
  nextTick(() => searchInputRef.value?.focus());
}

function selectItem(item: CommandItem) {
  lastSelected.value = item.label;
  close();
  if (item.href) {
    window.location.href = item.href;
  }
}

function onOpenCommandMenu() {
  if (!props.listenGlobalOpen) return;
  open();
}

function onKeydown(e: KeyboardEvent) {
  if (!props.enableGlobalShortcut) return;
  if (e.defaultPrevented) return;
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    if (dialogRef.value?.open) {
      e.preventDefault();
      close();
      return;
    }
    if (!props.primaryShortcut && document.querySelector("[data-command-menu-primary]")) {
      return;
    }
    e.preventDefault();
    open();
  }
}

function selectActive() {
  const item = filtered.value[activeIdx.value] ?? filtered.value[0];
  if (item) selectItem(item);
}

function onListKeydown(e: KeyboardEvent) {
  const len = filtered.value.length;
  if (!len) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    activeIdx.value = (activeIdx.value + 1) % len;
    scrollActiveIntoView();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    activeIdx.value = (activeIdx.value - 1 + len) % len;
    scrollActiveIntoView();
  } else if (e.key === "Home") {
    e.preventDefault();
    activeIdx.value = 0;
    scrollActiveIntoView();
  } else if (e.key === "End") {
    e.preventDefault();
    activeIdx.value = len - 1;
    scrollActiveIntoView();
  } else if (e.key === "Enter") {
    e.preventDefault();
    selectActive();
  }
}

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
  window.addEventListener("open-command-menu", onOpenCommandMenu);
});
onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeydown);
  window.removeEventListener("open-command-menu", onOpenCommandMenu);
});
</script>

<template>
  <div :class="triggerVariant === 'none' ? '' : 'space-y-3'">
    <div v-if="triggerVariant === 'button'" class="flex flex-wrap items-center gap-3">
      <button type="button" class="btn btn-md btn-secondary" @click="open">
        <Icon name="general/search-lg" size="sm" />
        <span>Open command menu</span>
        <kbd class="command-kbd">⌘K</kbd>
      </button>
      <span
        v-if="showStatus"
        role="status"
        aria-live="polite"
        class="body-sm text-neutral-600"
      >
        <template v-if="lastSelected">
          Selected: <strong class="font-medium text-neutral-900">{{ lastSelected }}</strong>
        </template>
      </span>
    </div>

    <button
      v-else-if="triggerVariant === 'sidebar'"
      type="button"
      class="flex w-full items-center justify-between gap-2 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-left text-sm text-neutral-500 shadow-xs transition-colors hover:border-neutral-400 hover:text-neutral-700 focus-visible:outline-none focus-visible:focus-ring"
      aria-label="Search documentation (⌘K)"
      @click="open"
    >
      <span class="flex items-center gap-2">
        <Icon name="general/search-lg" size="sm" class="text-neutral-500" />
        <span>Search</span>
      </span>
      <kbd class="command-kbd">⌘K</kbd>
    </button>

    <span
      v-if="showStatus && triggerVariant !== 'button'"
      role="status"
      aria-live="polite"
      class="sr-only"
    >
      <template v-if="lastSelected">Selected: {{ lastSelected }}</template>
    </span>

    <dialog
      ref="dialogRef"
      closedby="any"
      :aria-labelledby="titleId"
      :data-command-menu-primary="primaryShortcut ? '' : undefined"
      class="command-dialog"
      @close="onDialogClose"
      @pointerdown="onDialogPointerDown"
      @pointerup="onDialogPointerUp"
    >
      <h2 :id="titleId" class="sr-only">{{ dialogTitle.trim() || "Command menu" }}</h2>
      <div class="command-menu w-full overflow-x-hidden" @keydown="onListKeydown">
        <div class="command-search">
          <Icon name="general/search-lg" size="md" class="text-neutral-400 shrink-0" />
          <input
            ref="searchInputRef"
            v-model="query"
            type="search"
            role="combobox"
            :aria-expanded="isOpen && filtered.length > 0 ? 'true' : 'false'"
            :aria-controls="listboxId"
            aria-autocomplete="list"
            :aria-activedescendant="activeOptionId"
            :placeholder="placeholder"
            aria-label="Search commands"
            class="flex-1 min-w-0 bg-transparent text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
            @keydown.enter.stop.prevent="selectActive"
          />
          <button
            type="button"
            class="command-kbd cursor-pointer transition hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:focus-ring"
            aria-label="Close command menu"
            @click="close"
          >
            esc
          </button>
        </div>

        <div
          :id="listboxId"
          ref="listboxRef"
          role="listbox"
          aria-label="Command results"
          class="flex max-h-72 flex-col gap-0.5 overflow-y-auto overflow-x-hidden py-2"
        >
          <button
            v-for="(item, idx) in filtered"
            :id="getOptionId(item)"
            :key="item.id"
            type="button"
            role="option"
            tabindex="-1"
            :aria-selected="idx === activeIdx ? 'true' : 'false'"
            :class="['command-item justify-between', idx === activeIdx && 'is-active']"
            @click="selectItem(item)"
            @mouseenter="activeIdx = idx"
          >
            <span class="flex min-w-0 flex-1 items-center gap-2.5">
              <Icon v-if="item.icon" :name="item.icon" size="md" class="text-neutral-500 shrink-0" />
              <span class="min-w-0 flex-1 truncate text-sm font-medium text-neutral-900">{{ item.label }}</span>
              <span class="shrink-0 body-xs text-neutral-500">{{ item.category }}</span>
            </span>
            <kbd v-if="item.shortcut" class="command-kbd shrink-0">{{ item.shortcut }}</kbd>
          </button>

          <div
            v-if="filtered.length === 0"
            class="flex flex-col items-center gap-3 px-6 py-8 text-center"
          >
            <div class="banner-icon-modern">
              <Icon name="general/search-lg" size="md" class="text-neutral-700" />
            </div>
            <div class="flex flex-col gap-1 max-w-[300px]">
              <div class="text-sm font-semibold text-neutral-900">No results found</div>
              <p class="text-xs text-neutral-600">
                Try a different keyword or clear your search to see all available commands.
              </p>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" @click="clearSearch">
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
          </div>
          <span class="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500">
            <kbd class="command-kbd">esc</kbd> to close
          </span>
        </div>
      </div>
    </dialog>
  </div>
</template>
