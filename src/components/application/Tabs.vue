<script setup lang="ts">
import { computed, ref, useId, watch } from "vue";

export type TabVariant =
  | "button-gray"
  | "underline"
  | "line"
  | "button-white"
  | "button-minimal";

export interface TabItem {
  id: string;
  label: string;
  badge?: string | number;
  content?: string;
}

export interface Props {
  tabs: TabItem[];
  variant?: TabVariant;
  orientation?: "horizontal" | "vertical";
  size?: "sm" | "md";
  fullWidth?: boolean;
  initialTab?: string;
  modelValue?: string;
  ariaLabel?: string;
  trackTone?: "subtle" | "muted";
  showPanels?: boolean;
  tablistClass?: string;
  panelClass?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "underline",
  orientation: "horizontal",
  size: "sm",
  fullWidth: false,
  trackTone: "subtle",
  showPanels: true,
});

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
}>();

const internalActiveId = ref(props.modelValue ?? props.initialTab ?? props.tabs[0]?.id ?? "");

watch(
  () => props.modelValue,
  (val) => {
    if (val !== undefined && val !== internalActiveId.value) {
      internalActiveId.value = val;
    }
  }
);

const activeId = computed(() => props.modelValue ?? internalActiveId.value);
const baseId = useId();
const tabRefs = ref<(HTMLButtonElement | null)[]>([]);

const resolvedVariant = computed<TabVariant>(() => {
  if (props.variant === "line" && props.orientation === "horizontal") {
    return "underline";
  }
  if (props.variant === "underline" && props.orientation === "vertical") {
    return "line";
  }
  return props.variant;
});

const computedAriaLabel = computed(
  () => props.ariaLabel ?? (props.orientation === "vertical" ? "Vertical tabs" : "Horizontal tabs")
);

const trackBgClass = computed(() =>
  props.trackTone === "muted" ? "bg-neutral-100" : "bg-neutral-50"
);

const tablistClasses = computed(() => {
  const isVertical = props.orientation === "vertical";
  const v = resolvedVariant.value;
  const classes: string[] = ["min-w-0"];

  if (isVertical) {
    classes.push("flex flex-col w-full sm:w-52 shrink-0");
    if (v === "line") {
      classes.push("gap-2");
    } else if (v === "button-gray") {
      classes.push("gap-1");
    } else if (v === "button-white") {
      classes.push(
        trackBgClass.value,
        "border border-neutral-200 gap-1",
        props.size === "md" ? "p-1.5 rounded-xl" : "p-1 rounded-lg"
      );
    } else if (v === "button-minimal") {
      classes.push(trackBgClass.value, "rounded-md border border-neutral-200 gap-0.5");
    }
  } else {
    classes.push("flex items-center flex-nowrap overflow-x-auto max-w-full");
    if (props.fullWidth) {
      classes.push("w-full");
    }
    if (v === "underline") {
      classes.push("border-b border-neutral-200 gap-3");
    } else if (v === "button-gray") {
      classes.push("gap-1");
    } else if (v === "button-white") {
      classes.push(
        trackBgClass.value,
        "border border-neutral-200 gap-1",
        props.size === "md" ? "p-1.5 rounded-xl" : "p-1 rounded-lg",
        props.fullWidth ? "w-full" : "w-fit"
      );
    } else if (v === "button-minimal") {
      classes.push(
        trackBgClass.value,
        "rounded-md border border-neutral-200 gap-0.5",
        props.fullWidth ? "w-full" : "w-fit"
      );
    }
  }

  if (props.tablistClass) {
    classes.push(props.tablistClass);
  }

  return classes;
});

function getTabClasses(isActive: boolean): string[] {
  const isVertical = props.orientation === "vertical";
  const isMd = props.size === "md";
  const v = resolvedVariant.value;
  const classes: string[] = [
    "cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 font-semibold focus-visible:outline-none focus-visible:focus-ring transition",
  ];

  if (isVertical) {
    classes.push("w-full justify-start");
  } else if (props.fullWidth) {
    classes.push("flex-1 justify-center");
  } else {
    classes.push("shrink-0 justify-center");
  }

  if (v === "underline") {
    classes.push(
      "relative rounded-none after:content-[''] after:absolute after:inset-x-0 after:bottom-0",
      isMd ? "h-9 px-1 pb-3 text-base leading-6" : "h-8 px-1 pb-3 text-sm leading-5",
      isActive
        ? "text-brand-700 after:border-b-2 after:border-brand-600"
        : "text-neutral-500 hover:text-brand-700 hover:after:border-b-2 hover:after:border-brand-300"
    );
  } else if (v === "line") {
    classes.push(
      "relative rounded-none after:content-[''] after:absolute after:inset-y-0 after:left-0",
      isMd ? "h-8 px-3.5 py-1 text-base leading-6" : "h-6 px-3 py-0.5 text-sm leading-5",
      isActive
        ? "text-brand-700 after:border-l-2 after:border-brand-600"
        : "text-neutral-500 hover:text-brand-700 hover:after:border-l-2 hover:after:border-brand-300"
    );
  } else if (v === "button-gray") {
    const activeColors =
      props.trackTone === "muted"
        ? "bg-neutral-100 text-neutral-900"
        : "bg-neutral-50 text-neutral-700";
    const inactiveColors =
      props.trackTone === "muted"
        ? "text-neutral-500 hover:bg-neutral-100/70 hover:text-neutral-900"
        : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700";
    classes.push(
      "rounded-sm border border-transparent",
      isMd ? "h-11 px-3 py-2 text-base leading-6" : "h-9 px-3 py-2 text-sm leading-5",
      isActive ? activeColors : inactiveColors
    );
  } else if (v === "button-white") {
    const activeText = props.trackTone === "muted" ? "text-neutral-900" : "text-neutral-700";
    const hoverText = props.trackTone === "muted" ? "hover:text-neutral-900" : "hover:text-neutral-700";
    classes.push(
      "rounded-sm border border-transparent",
      isMd ? "h-11 px-3 py-2 text-base leading-6" : "h-9 px-3 py-2 text-sm leading-5",
      isActive
        ? `bg-white shadow-sm ${activeText}`
        : `text-neutral-500 hover:bg-white/70 ${hoverText} hover:shadow-xs`
    );
  } else if (v === "button-minimal") {
    const activeText = props.trackTone === "muted" ? "text-neutral-900" : "text-neutral-700";
    const hoverText = props.trackTone === "muted" ? "hover:text-neutral-900" : "hover:text-neutral-700";
    classes.push(
      "rounded-md border",
      isMd ? "h-11 px-3 py-2 text-base leading-6" : "h-9 px-3 py-2 text-sm leading-5",
      isActive
        ? `bg-white border-neutral-300 shadow-xs ${activeText}`
        : `border-transparent text-neutral-500 hover:bg-white/70 hover:border-neutral-200 ${hoverText}`
    );
  }

  return classes;
}

function setTabRef(el: unknown, idx: number) {
  tabRefs.value[idx] = el as HTMLButtonElement | null;
}

function selectTab(id: string) {
  internalActiveId.value = id;
  emit("update:modelValue", id);
}

function onKeydown(idx: number, e: KeyboardEvent) {
  const count = props.tabs.length;
  if (count === 0) return;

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
    const targetTab = props.tabs[nextIdx];
    if (!targetTab) return;
    selectTab(targetTab.id);
    tabRefs.value[nextIdx]?.focus();
  }
}
</script>

<template>
  <div
    :class="[
      showPanels
        ? orientation === 'vertical'
          ? 'flex flex-col gap-6 sm:flex-row sm:items-start min-w-0'
          : 'flex flex-col gap-5 min-w-0'
        : 'min-w-0',
    ]"
  >
    <div
      role="tablist"
      :aria-orientation="orientation"
      :aria-label="computedAriaLabel"
      :class="tablistClasses"
    >
      <button
        v-for="(tab, idx) in tabs"
        :key="tab.id"
        :id="`${baseId}-tab-${tab.id}`"
        :ref="(el) => setTabRef(el, idx)"
        type="button"
        role="tab"
        :aria-selected="activeId === tab.id ? 'true' : 'false'"
        :aria-controls="showPanels ? `${baseId}-panel-${tab.id}` : undefined"
        :tabindex="activeId === tab.id ? 0 : -1"
        :class="getTabClasses(activeId === tab.id)"
        @click="selectTab(tab.id)"
        @keydown="onKeydown(idx, $event)"
      >
        <span>{{ tab.label }}</span>
        <span v-if="tab.badge !== undefined" class="badge badge-sm badge-pill badge-gray">
          {{ tab.badge }}
        </span>
      </button>
    </div>

    <div v-if="showPanels" class="min-w-0 flex-1">
      <div
        v-for="tab in tabs"
        :key="tab.id"
        :id="`${baseId}-panel-${tab.id}`"
        role="tabpanel"
        :aria-labelledby="`${baseId}-tab-${tab.id}`"
        :hidden="activeId !== tab.id ? 'until-found' : undefined"
        :tabindex="activeId === tab.id ? 0 : undefined"
        :class="[
          panelClass ??
            'rounded-xl border border-neutral-200 bg-neutral-50 p-4 body-sm text-neutral-700',
          'focus-visible:outline-none focus-visible:focus-ring',
        ]"
        @beforematch="selectTab(tab.id)"
      >
        <slot :name="tab.id" :tab="tab">
          {{ tab.content ?? `${tab.label} tab content` }}
        </slot>
      </div>
    </div>
  </div>
</template>
