<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export interface SelectOption {
  value: string;
  label: string;
  subtitle?: string;
  avatarSrc?: string;
  dotColor?: string;
  dotClass?: string;
  icon?: string;
  tagLabel?: string;
}

export interface Props {
  id?: string;
  label?: string;
  ariaLabel?: string;
  placeholder?: string;
  options: SelectOption[];
  modelValue?: string | string[];
  multiple?: boolean;
  searchable?: boolean;
  disabled?: boolean;
  hint?: string;
  error?: string;
  required?: boolean;
  leadingIcon?: string;
  shortcut?: string;
  helpText?: string;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: "Select option...",
  multiple: false,
  searchable: false,
  disabled: false,
  required: false,
});

const emit = defineEmits<{
  "update:modelValue": [value: string | string[]];
}>();

const open = ref(false);
const query = ref("");
const activeIdx = ref(-1);
const rootRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLButtonElement | null>(null);
const searchInputRef = ref<HTMLInputElement | null>(null);
const optionRefs = ref<(HTMLButtonElement | null)[]>([]);

const generatedId = useId();
const inputId = computed(() => props.id ?? `sel-trigger-${generatedId}`);
const labelId = computed(() => `sel-label-${generatedId}`);
const listboxId = `sel-list-${generatedId}`;
const hintId = computed(() => `sel-hint-${generatedId}`);
const errorId = computed(() => `sel-error-${generatedId}`);

function optionId(idx: number) {
  return `${listboxId}-opt-${idx}`;
}

function setOptionRef(el: unknown, idx: number) {
  optionRefs.value[idx] = el as HTMLButtonElement | null;
}

const internalValue = ref<string | string[]>(
  props.modelValue ?? (props.multiple ? [] : "")
);

watch(
  () => props.modelValue,
  (val) => {
    if (val !== undefined) internalValue.value = val;
  }
);

const selectedValues = computed<string[]>(() => {
  if (Array.isArray(internalValue.value)) return internalValue.value;
  return internalValue.value ? [internalValue.value] : [];
});

const selectedOptions = computed(() =>
  props.options.filter((o) => selectedValues.value.includes(o.value))
);

const filteredOptions = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return props.options;
  return props.options.filter(
    (o) =>
      o.label.toLowerCase().includes(q) ||
      o.subtitle?.toLowerCase().includes(q) ||
      o.tagLabel?.toLowerCase().includes(q)
  );
});

watch(filteredOptions, (list) => {
  optionRefs.value = optionRefs.value.slice(0, list.length);
  if (open.value && query.value.trim().length > 0) {
    activeIdx.value = list.length > 0 ? 0 : -1;
  } else if (activeIdx.value >= list.length) {
    activeIdx.value = list.length - 1;
  }
});

const activeDescendant = computed(() => {
  if (!open.value || activeIdx.value < 0 || !filteredOptions.value[activeIdx.value]) {
    return undefined;
  }
  return optionId(activeIdx.value);
});

const describedBy = computed(() => {
  if (props.error) return errorId.value;
  if (props.hint) return hintId.value;
  return undefined;
});

function isSelected(val: string) {
  return selectedValues.value.includes(val);
}

function getInitialActiveIndex() {
  const list = filteredOptions.value;
  if (list.length === 0) return -1;
  const selectedIdx = list.findIndex((o) => isSelected(o.value));
  return selectedIdx >= 0 ? selectedIdx : 0;
}

function openMenu() {
  if (props.disabled) return;
  open.value = true;
  activeIdx.value = getInitialActiveIndex();
  if (props.searchable) {
    nextTick(() => {
      searchInputRef.value?.focus();
    });
  }
}

function closeMenu(restoreFocus = false) {
  open.value = false;
  activeIdx.value = -1;
  query.value = "";
  optionRefs.value = [];
  if (restoreFocus) {
    nextTick(() => {
      triggerRef.value?.focus();
    });
  }
}

function toggleOpen() {
  if (props.disabled) return;
  if (open.value) {
    closeMenu(false);
  } else {
    openMenu();
  }
}

function selectOption(opt: SelectOption) {
  if (props.multiple) {
    const next = isSelected(opt.value)
      ? selectedValues.value.filter((v) => v !== opt.value)
      : [...selectedValues.value, opt.value];
    internalValue.value = next;
    emit("update:modelValue", next);
  } else {
    internalValue.value = opt.value;
    emit("update:modelValue", opt.value);
    closeMenu(true);
  }
}

function removeTag(val: string) {
  const next = selectedValues.value.filter((v) => v !== val);
  internalValue.value = next;
  emit("update:modelValue", next);
  nextTick(() => {
    triggerRef.value?.focus();
  });
}

function handleClickOutside(e: MouseEvent) {
  if (open.value && rootRef.value && !rootRef.value.contains(e.target as Node)) {
    closeMenu(false);
  }
}

function onRootFocusOut(e: FocusEvent) {
  const related = e.relatedTarget as Node | null;
  if (open.value && related && rootRef.value && !rootRef.value.contains(related)) {
    closeMenu(false);
  }
}

function moveActive(delta: number) {
  const len = filteredOptions.value.length;
  if (len === 0) return;
  activeIdx.value = activeIdx.value < 0 ? (delta > 0 ? 0 : len - 1) : (activeIdx.value + delta + len) % len;
  optionRefs.value[activeIdx.value]?.scrollIntoView({ block: "nearest" });
}

function onTriggerKeydown(e: KeyboardEvent) {
  if (props.disabled) return;

  if (!open.value) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      openMenu();
    }
    return;
  }

  if (e.key === "Escape") {
    e.preventDefault();
    closeMenu(true);
    return;
  }

  const len = filteredOptions.value.length;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    moveActive(1);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    moveActive(-1);
  } else if (e.key === "Home" && len > 0) {
    e.preventDefault();
    activeIdx.value = 0;
    optionRefs.value[0]?.scrollIntoView({ block: "nearest" });
  } else if (e.key === "End" && len > 0) {
    e.preventDefault();
    activeIdx.value = len - 1;
    optionRefs.value[len - 1]?.scrollIntoView({ block: "nearest" });
  } else if (e.key === "Enter" && activeIdx.value >= 0 && filteredOptions.value[activeIdx.value]) {
    e.preventDefault();
    selectOption(filteredOptions.value[activeIdx.value]);
  }
}

function onSearchKeydown(e: KeyboardEvent) {
  if (e.key === "Escape") {
    e.preventDefault();
    closeMenu(true);
    return;
  }

  const len = filteredOptions.value.length;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    moveActive(1);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    moveActive(-1);
  } else if (e.key === "Home" && len > 0) {
    e.preventDefault();
    activeIdx.value = 0;
    optionRefs.value[0]?.scrollIntoView({ block: "nearest" });
  } else if (e.key === "End" && len > 0) {
    e.preventDefault();
    activeIdx.value = len - 1;
    optionRefs.value[len - 1]?.scrollIntoView({ block: "nearest" });
  } else if (e.key === "Enter") {
    e.preventDefault();
    if (activeIdx.value >= 0 && filteredOptions.value[activeIdx.value]) {
      selectOption(filteredOptions.value[activeIdx.value]);
    }
  }
}

function onMenuKeydown(e: KeyboardEvent) {
  if (e.key === "Escape") {
    e.preventDefault();
    closeMenu(true);
  }
}

function hasDot(opt: SelectOption) {
  return Boolean(opt.dotColor || opt.dotClass);
}

function optionLeadingIcon(opt: SelectOption) {
  if (opt.icon) return opt.icon;
  if (props.leadingIcon && !props.shortcut && !props.multiple) return props.leadingIcon;
  return undefined;
}

onMounted(() => document.addEventListener("click", handleClickOutside));
onBeforeUnmount(() => document.removeEventListener("click", handleClickOutside));
</script>

<template>
  <div ref="rootRef" class="input-field relative w-full" @focusout="onRootFocusOut">
    <div v-if="label" class="inline-flex items-center gap-1">
      <label :id="labelId" :for="inputId" class="input-label">
        {{ label }}<span v-if="required" aria-hidden="true"> *</span>
      </label>
      <span v-if="helpText" class="tooltip-wrap">
        <button
          type="button"
          :aria-label="helpText"
          class="tooltip-trigger-btn size-5!"
        >
          <Icon name="general/help-circle" size="sm" />
        </button>
        <span
          class="tooltip-box tooltip-popup bottom-full left-1/2 mb-2 -translate-x-1/2"
          role="tooltip"
        >
          <span>{{ helpText }}</span>
          <span class="tooltip-arrow tooltip-arrow-bottom" aria-hidden="true"></span>
        </span>
      </span>
    </div>

    <div class="relative w-full">
    <button
      :id="inputId"
      ref="triggerRef"
      type="button"
      role="combobox"
      aria-haspopup="listbox"
      :aria-labelledby="label ? labelId : undefined"
      :aria-label="!label ? (ariaLabel ?? placeholder) : undefined"
      :aria-describedby="describedBy"
      :aria-invalid="error ? 'true' : undefined"
      :aria-expanded="open"
      :aria-controls="open ? listboxId : undefined"
      :aria-activedescendant="activeDescendant"
      :aria-required="required ? 'true' : undefined"
      :disabled="disabled"
      :class="[
        'select-trigger w-full justify-between',
        open && !error && 'is-focused',
        error && 'border-error-300 focus-visible:border-error-300 focus-visible:focus-ring-error-shadow-xs',
        error && open && 'border-error-300 focus-ring-error-shadow-xs',
      ]"
      @click="toggleOpen"
      @keydown="onTriggerKeydown"
    >
      <span class="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
        <template v-if="multiple && selectedOptions.length > 0">
          <span
            v-for="opt in selectedOptions"
            :key="opt.value"
            class="tag-chip tag-sm"
          >
            <span v-if="opt.avatarSrc" class="avatar avatar-2xs shrink-0">
              <img :src="opt.avatarSrc" alt="" class="avatar-img" />
            </span>
            <span
              v-else-if="hasDot(opt)"
              :class="['status-dot shrink-0', opt.dotClass]"
              :style="opt.dotColor ? { backgroundColor: opt.dotColor } : undefined"
              aria-hidden="true"
            />
            <span>{{ opt.tagLabel ?? opt.label }}</span>
            <span
              v-if="!disabled"
              role="button"
              tabindex="0"
              class="tag-close"
              :aria-label="`Remove ${opt.tagLabel ?? opt.label}`"
              @click.stop="removeTag(opt.value)"
              @keydown.enter.prevent.stop="removeTag(opt.value)"
              @keydown.space.prevent.stop="removeTag(opt.value)"
            >
              <Icon name="general/x-close" :size="12" />
            </span>
          </span>
        </template>

        <template v-else-if="!multiple && selectedOptions[0]">
          <span v-if="selectedOptions[0].avatarSrc" class="avatar avatar-xs shrink-0">
            <img :src="selectedOptions[0].avatarSrc" alt="" class="avatar-img" />
          </span>
          <span
            v-else-if="hasDot(selectedOptions[0])"
            :class="['status-dot shrink-0', selectedOptions[0].dotClass]"
            :style="selectedOptions[0].dotColor ? { backgroundColor: selectedOptions[0].dotColor } : undefined"
            aria-hidden="true"
          />
          <Icon
            v-else-if="selectedOptions[0].icon || leadingIcon"
            :name="(selectedOptions[0].icon ?? leadingIcon)!"
            size="md"
            class="text-neutral-500"
          />
          <span class="truncate">
            <span class="font-medium text-neutral-900">{{ selectedOptions[0].label }}</span>
            <span v-if="selectedOptions[0].subtitle" class="ml-1 text-neutral-500">
              {{ selectedOptions[0].subtitle }}
            </span>
          </span>
        </template>

        <template v-else>
          <span
            v-if="leadingIcon"
            class="inline-flex shrink-0 items-center text-neutral-500"
            aria-hidden="true"
          >
            <Icon :name="leadingIcon" size="md" />
          </span>
          <span class="truncate text-neutral-500">{{ placeholder }}</span>
        </template>
      </span>

      <kbd v-if="shortcut" class="tag-chip tag-sm shrink-0 text-neutral-500">{{ shortcut }}</kbd>
      <Icon v-else name="arrows/arrows-50" size="md" class="shrink-0 text-neutral-500" />
    </button>

    <div
      v-if="open"
      class="select-menu absolute left-0 right-0 top-full z-30 mt-1.5"
      @keydown="onMenuKeydown"
    >
      <div v-if="searchable" class="border-b border-neutral-200 p-1.5 pb-2">
        <div class="relative flex items-center">
          <Icon
            name="general/search-lg"
            size="sm"
            class="pointer-events-none absolute left-2.5 text-neutral-400"
          />
          <input
            ref="searchInputRef"
            v-model="query"
            type="search"
            placeholder="Search..."
            aria-label="Filter options"
            :aria-controls="listboxId"
            :aria-activedescendant="activeDescendant"
            class="select-search pl-8!"
            @keydown="onSearchKeydown"
          />
        </div>
      </div>

      <div
        :id="listboxId"
        role="listbox"
        :aria-labelledby="label ? labelId : undefined"
        :aria-label="!label ? (ariaLabel ?? placeholder) : undefined"
        :aria-multiselectable="multiple ? 'true' : undefined"
        class="flex max-h-60 flex-col gap-0.5 overflow-y-auto"
      >
        <button
          v-for="(opt, idx) in filteredOptions"
          :id="optionId(idx)"
          :key="opt.value"
          :ref="(el) => setOptionRef(el, idx)"
          type="button"
          role="option"
          :aria-selected="isSelected(opt.value)"
          :class="[
            'select-option w-full justify-between',
            isSelected(opt.value) && 'is-selected',
            activeIdx === idx && 'bg-neutral-50',
          ]"
          @mouseenter="activeIdx = idx"
          @click="selectOption(opt)"
        >
          <span class="flex min-w-0 items-center gap-2">
            <span v-if="opt.avatarSrc" class="avatar avatar-xs shrink-0">
              <img :src="opt.avatarSrc" alt="" class="avatar-img" />
            </span>
            <span
              v-else-if="hasDot(opt)"
              :class="['status-dot shrink-0', opt.dotClass]"
              :style="opt.dotColor ? { backgroundColor: opt.dotColor } : undefined"
              aria-hidden="true"
            />
            <Icon
              v-else-if="optionLeadingIcon(opt)"
              :name="optionLeadingIcon(opt)!"
              size="md"
              class="text-neutral-500"
            />
            <span class="truncate font-medium text-neutral-900">{{ opt.label }}</span>
            <span v-if="opt.subtitle" class="truncate text-neutral-500">{{ opt.subtitle }}</span>
          </span>
          <Icon name="general/check" size="sm" class="select-check shrink-0" />
        </button>

        <div
          v-if="filteredOptions.length === 0"
          role="status"
          class="px-3 py-4 text-center body-sm text-neutral-500"
        >
          No matching options
        </div>
      </div>
    </div>
    </div>

    <span v-if="error" :id="errorId" role="alert" class="input-hint-error">{{ error }}</span>
    <span v-else-if="hint" :id="hintId" class="input-hint">{{ hint }}</span>
  </div>
</template>
