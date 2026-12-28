<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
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
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [
    { id: "new-project", label: "Create new project", category: "Actions", shortcut: "⌘N", icon: "general/plus" },
    { id: "team", label: "Invite team members", category: "Actions", shortcut: "⌘I", icon: "users/users-01" },
    { id: "docs", label: "Open documentation", category: "Navigation", shortcut: "⌘D", icon: "files/files-02" },
    { id: "settings", label: "Account settings", category: "Navigation", shortcut: "⌘,", icon: "general/settings-01" },
  ],
  triggerVariant: "button",
  placeholder: "Wpisz polecenie lub wyszukaj...",
  showStatus: true,
});

const dialogRef = ref<HTMLDialogElement | null>(null);
const searchInputRef = ref<HTMLInputElement | null>(null);
const query = ref("");
const activeIdx = ref(0);
const lastSelected = ref<string | null>(null);

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return props.items;
  return props.items.filter(
    (i) => i.label.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)
  );
});

function open() {
  query.value = "";
  activeIdx.value = 0;
  dialogRef.value?.showModal();
  requestAnimationFrame(() => searchInputRef.value?.focus());
}

function close() {
  dialogRef.value?.close();
}

function selectItem(item: CommandItem) {
  lastSelected.value = item.label;
  close();
  if (item.href) {
    window.location.href = item.href;
  }
}

function onOpenCommandMenu() {
  open();
}

function onKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (dialogRef.value?.open) close();
    else open();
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
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    activeIdx.value = (activeIdx.value - 1 + len) % len;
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
        <span>Otwórz Command Menu</span>
        <kbd class="command-kbd">⌘K</kbd>
      </button>
      <span v-if="showStatus && lastSelected" role="status" class="body-sm text-neutral-600">
        Wybrano: <strong>{{ lastSelected }}</strong>
      </span>
    </div>

    <button
      v-else-if="triggerVariant === 'sidebar'"
      type="button"
      class="flex w-full items-center justify-between gap-2 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-left text-sm text-neutral-500 shadow-xs transition-colors hover:border-neutral-400 hover:text-neutral-700 focus-visible:outline-none focus-visible:focus-ring"
      aria-label="Szukaj w dokumentacji (⌘K)"
      @click="open"
    >
      <span class="flex items-center gap-2">
        <Icon name="general/search-lg" size="sm" class="text-neutral-500" />
        <span>Search</span>
      </span>
      <kbd class="command-kbd">⌘K</kbd>
    </button>

    <dialog
      ref="dialogRef"
      closedby="any"
      aria-label="Paleta poleceń"
      class="command-dialog"
      @click="(e) => { if (e.target === dialogRef) close(); }"
    >
      <div class="command-menu w-full overflow-x-hidden" @keydown="onListKeydown">
        <div class="command-search">
          <Icon name="general/search-lg" size="sm" class="text-neutral-500" />
          <input
            ref="searchInputRef"
            v-model="query"
            type="search"
            :placeholder="placeholder"
            aria-label="Wyszukaj polecenie"
            class="flex-1 bg-transparent text-base text-neutral-900 outline-none"
            @keydown.enter.stop.prevent="selectActive"
          />
          <button type="button" class="command-kbd" aria-label="Zamknij" @click="close">esc</button>
        </div>

        <div role="listbox" aria-label="Wyniki poleceń" class="max-h-72 overflow-y-auto overflow-x-hidden p-2">
          <button
            v-for="(item, idx) in filtered"
            :key="item.id"
            type="button"
            role="option"
            :aria-selected="idx === activeIdx"
            :class="['command-item justify-between', idx === activeIdx && 'is-active']"
            @click="selectItem(item)"
            @mouseenter="activeIdx = idx"
          >
            <span class="flex items-center gap-2.5">
              <Icon v-if="item.icon" :name="item.icon" size="sm" class="text-neutral-500" />
              <span>{{ item.label }}</span>
              <span class="body-xs text-neutral-400">{{ item.category }}</span>
            </span>
            <kbd v-if="item.shortcut" class="command-kbd">{{ item.shortcut }}</kbd>
          </button>

          <div v-if="filtered.length === 0" class="py-8 text-center body-sm text-neutral-500">
            Brak pasujących poleceń
          </div>
        </div>

        <div class="command-footer flex items-center justify-between gap-4 border-t border-neutral-200 bg-neutral-50 px-4 py-2.5 text-xs text-neutral-500">
          <div class="flex items-center gap-3">
            <span class="inline-flex items-center gap-1"><kbd class="command-kbd">↑↓</kbd> to navigate</span>
            <span class="inline-flex items-center gap-1"><kbd class="command-kbd">↵</kbd> to select</span>
          </div>
          <span class="inline-flex items-center gap-1"><kbd class="command-kbd">esc</kbd> to close</span>
        </div>
      </div>
    </dialog>
  </div>
</template>
