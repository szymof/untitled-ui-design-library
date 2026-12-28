<script setup lang="ts">
import { ref, useId } from "vue";

export interface TabItem {
  id: string;
  label: string;
  badge?: string | number;
  content?: string;
}

export interface Props {
  tabs: TabItem[];
  variant?: "button-gray" | "underline" | "button-white" | "button-minimal";
  orientation?: "horizontal" | "vertical";
  size?: "sm" | "md";
  fullWidth?: boolean;
  initialTab?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "underline",
  orientation: "horizontal",
  size: "sm",
  fullWidth: false,
});

const activeId = ref(props.initialTab ?? props.tabs[0]?.id ?? "");
const baseId = useId();
const tabRefs = ref<(HTMLButtonElement | null)[]>([]);

function setTabRef(el: unknown, idx: number) {
  tabRefs.value[idx] = el as HTMLButtonElement | null;
}

function selectTab(id: string) {
  activeId.value = id;
}

function onKeydown(idx: number, e: KeyboardEvent) {
  const count = props.tabs.length;
  let nextIdx: number | null = null;
  if (props.orientation === "horizontal") {
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % count;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + count) % count;
  } else {
    if (e.key === "ArrowDown") nextIdx = (idx + 1) % count;
    else if (e.key === "ArrowUp") nextIdx = (idx - 1 + count) % count;
  }
  if (e.key === "Home") nextIdx = 0;
  else if (e.key === "End") nextIdx = count - 1;

  if (nextIdx !== null) {
    e.preventDefault();
    activeId.value = props.tabs[nextIdx].id;
    tabRefs.value[nextIdx]?.focus();
  }
}
</script>

<template>
  <div :class="[orientation === 'vertical' ? 'flex flex-col gap-6 sm:flex-row' : 'space-y-4']">
    <div
      role="tablist"
      :aria-orientation="orientation"
      :class="[
        'tabs-tablist',
        fullWidth && orientation === 'horizontal' && 'w-full',
        orientation === 'vertical' && 'tabs-tablist-vertical sm:w-52',
        variant === 'underline' && orientation === 'horizontal' && 'tabs-tablist-underline',
        variant === 'underline' && orientation === 'vertical' && 'tabs-tablist-underline-vertical',
        variant === 'button-white' && 'tabs-tablist-button-white',
        variant === 'button-minimal' && 'tabs-tablist-button-minimal',
      ]"
    >
      <button
        v-for="(tab, idx) in tabs"
        :key="tab.id"
        :id="`${baseId}-tab-${tab.id}`"
        :ref="(el) => setTabRef(el, idx)"
        type="button"
        role="tab"
        :aria-selected="activeId === tab.id"
        :aria-controls="`${baseId}-panel-${tab.id}`"
        :tabindex="activeId === tab.id ? 0 : -1"
        :class="[
          'tab-item',
          size === 'md' ? 'h-11 text-base' : 'h-9 text-sm',
          fullWidth && orientation === 'horizontal' && 'flex-1',
          orientation === 'vertical' && 'justify-start',
          variant === 'underline'
            ? orientation === 'vertical'
              ? 'tab-item-underline-vertical'
              : 'tab-item-underline'
            : `tab-item-${variant}`,
        ]"
        @click="selectTab(tab.id)"
        @keydown="onKeydown(idx, $event)"
      >
        <span>{{ tab.label }}</span>
        <span v-if="tab.badge !== undefined" class="badge badge-sm badge-pill badge-gray">
          {{ tab.badge }}
        </span>
      </button>
    </div>

    <div class="min-w-0 flex-1">
      <div
        v-for="tab in tabs"
        :key="tab.id"
        :id="`${baseId}-panel-${tab.id}`"
        role="tabpanel"
        :aria-labelledby="`${baseId}-tab-${tab.id}`"
        :hidden="activeId !== tab.id"
        class="rounded-xl border border-neutral-200 bg-neutral-50 p-4 body-sm text-neutral-700"
      >
        <slot :name="tab.id">
          {{ tab.content ?? `Zawartość zakładki ${tab.label}` }}
        </slot>
      </div>
    </div>
  </div>
</template>
