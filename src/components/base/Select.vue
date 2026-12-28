<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export interface SelectOption {
  value: string;
  label: string;
  subtitle?: string;
  avatarSrc?: string;
  dotColor?: string;
}

export interface Props {
  label?: string;
  placeholder?: string;
  options: SelectOption[];
  modelValue?: string | string[];
  multiple?: boolean;
  searchable?: boolean;
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: "Wybierz opcję...",
  multiple: false,
  searchable: false,
  disabled: false,
});

const emit = defineEmits<{
  "update:modelValue": [value: string | string[]];
}>();

const open = ref(false);
const query = ref("");
const activeIdx = ref(-1);
const rootRef = ref<HTMLElement | null>(null);
const optionRefs = ref<(HTMLButtonElement | null)[]>([]);
const listboxId = `sel-list-${useId()}`;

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
    (o) => o.label.toLowerCase().includes(q) || o.subtitle?.toLowerCase().includes(q)
  );
});

function isSelected(val: string) {
  return selectedValues.value.includes(val);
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
    open.value = false;
  }
}

function removeTag(val: string) {
  const next = selectedValues.value.filter((v) => v !== val);
  internalValue.value = next;
  emit("update:modelValue", next);
}

function handleClickOutside(e: MouseEvent) {
  if (rootRef.value && !rootRef.value.contains(e.target as Node)) {
    open.value = false;
  }
}

function onListboxKeydown(e: KeyboardEvent) {
  const len = filteredOptions.value.length;
  if (!open.value) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open.value = true;
      activeIdx.value = 0;
    }
    return;
  }
  if (e.key === "Escape") {
    e.preventDefault();
    open.value = false;
    return;
  }
  if (len === 0) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    activeIdx.value = (activeIdx.value + 1) % len;
    optionRefs.value[activeIdx.value]?.scrollIntoView({ block: "nearest" });
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    activeIdx.value = (activeIdx.value - 1 + len) % len;
    optionRefs.value[activeIdx.value]?.scrollIntoView({ block: "nearest" });
  } else if (e.key === "Home") {
    e.preventDefault();
    activeIdx.value = 0;
  } else if (e.key === "End") {
    e.preventDefault();
    activeIdx.value = len - 1;
  } else if (e.key === "Enter" && activeIdx.value >= 0 && filteredOptions.value[activeIdx.value]) {
    e.preventDefault();
    selectOption(filteredOptions.value[activeIdx.value]);
  }
}

onMounted(() => document.addEventListener("click", handleClickOutside));
onBeforeUnmount(() => document.removeEventListener("click", handleClickOutside));
</script>

<template>
  <div ref="rootRef" class="relative w-full">
    <label v-if="label" class="input-label mb-1.5 block">{{ label }}</label>
    <button
      type="button"
      role="combobox"
      :aria-expanded="open"
      :aria-controls="listboxId"
      :disabled="disabled"
      class="select-trigger w-full justify-between"
      @click="open = !open"
      @keydown="onListboxKeydown"
    >
      <span class="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
        <template v-if="multiple && selectedOptions.length > 0">
          <span
            v-for="opt in selectedOptions"
            :key="opt.value"
            class="tag-chip tag-sm"
            @click.stop
          >
            <img
              v-if="opt.avatarSrc"
              :src="opt.avatarSrc"
              alt=""
              class="size-4 rounded-full object-cover shrink-0"
            />
            <span
              v-else-if="opt.dotColor"
              class="size-2 rounded-full shrink-0"
              :style="{ backgroundColor: opt.dotColor }"
            />
            <span>{{ opt.label }}</span>
            <span
              role="button"
              tabindex="0"
              class="tag-close"
              :aria-label="`Usuń ${opt.label}`"
              @click.stop="removeTag(opt.value)"
              @keydown.enter.stop.prevent="removeTag(opt.value)"
            >
              <Icon name="general/x-close" size="xs" />
            </span>
          </span>
        </template>
        <template v-else-if="!multiple && selectedOptions[0]">
          <img
            v-if="selectedOptions[0].avatarSrc"
            :src="selectedOptions[0].avatarSrc"
            alt=""
            class="size-5 rounded-full object-cover"
          />
          <span
            v-else-if="selectedOptions[0].dotColor"
            class="size-2 rounded-full"
            :style="{ backgroundColor: selectedOptions[0].dotColor }"
          />
          <span class="truncate text-neutral-900">{{ selectedOptions[0].label }}</span>
        </template>
        <span v-else class="truncate text-neutral-500">{{ placeholder }}</span>
      </span>
      <Icon name="arrows/arrows-50" size="sm" class="shrink-0 text-neutral-500" />
    </button>

    <div
      v-show="open"
      :id="listboxId"
      role="listbox"
      :aria-multiselectable="multiple ? 'true' : undefined"
      class="select-menu absolute left-0 right-0 z-30 mt-1.5 max-h-64 overflow-y-auto"
    >
      <div v-if="searchable" class="border-b border-neutral-200 p-2">
        <input
          v-model="query"
          type="search"
          placeholder="Szukaj..."
          aria-label="Filtruj opcje"
          class="select-search"
          @keydown="onListboxKeydown"
        />
      </div>
      <button
        v-for="(opt, idx) in filteredOptions"
        :key="opt.value"
        :ref="(el) => setOptionRef(el, idx)"
        type="button"
        role="option"
        :aria-selected="isSelected(opt.value)"
        :class="['select-option w-full justify-between', isSelected(opt.value) && 'is-selected', activeIdx === idx && 'bg-neutral-50']"
        @click="selectOption(opt)"
      >
        <span class="flex min-w-0 items-center gap-2">
          <img v-if="opt.avatarSrc" :src="opt.avatarSrc" alt="" class="size-5 rounded-full object-cover" />
          <span
            v-else-if="opt.dotColor"
            class="size-2 rounded-full shrink-0"
            :style="{ backgroundColor: opt.dotColor }"
          />
          <span class="truncate">{{ opt.label }}</span>
          <span v-if="opt.subtitle" class="truncate body-xs text-neutral-500">{{ opt.subtitle }}</span>
        </span>
        <Icon v-if="isSelected(opt.value)" name="general/check" size="sm" class="text-brand-600 shrink-0" />
      </button>
      <div v-if="filteredOptions.length === 0" class="px-3 py-4 text-center body-sm text-neutral-500">
        Brak pasujących opcji
      </div>
    </div>
  </div>
</template>
