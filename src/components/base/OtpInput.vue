<script setup lang="ts">
import { ref, watch } from "vue";

export interface Props {
  length?: 4 | 6;
  size?: "sm" | "md" | "lg";
  label?: string;
  modelValue?: string;
}

const props = withDefaults(defineProps<Props>(), {
  length: 4,
  size: "md",
  label: "Kod weryfikacyjny",
  modelValue: "",
});

const emit = defineEmits<{
  "update:modelValue": [value: string];
  complete: [value: string];
}>();

const digits = ref<string[]>(
  Array.from({ length: props.length }, (_, i) => props.modelValue[i] ?? "")
);
const inputs = ref<(HTMLInputElement | null)[]>([]);

function setInputRef(el: unknown, idx: number) {
  inputs.value[idx] = el as HTMLInputElement | null;
}

watch(
  () => props.modelValue,
  (val) => {
    digits.value = Array.from({ length: props.length }, (_, i) => val[i] ?? "");
  }
);

function syncAndEmit() {
  const code = digits.value.join("");
  emit("update:modelValue", code);
  if (code.length === props.length && !digits.value.includes("")) {
    emit("complete", code);
  }
}

function onInput(idx: number, e: Event) {
  const target = e.target as HTMLInputElement;
  const clean = target.value.replace(/[^0-9a-zA-Z]/g, "");
  if (!clean) {
    digits.value[idx] = "";
    syncAndEmit();
    return;
  }

  // Handle fast typing or multi-character input
  for (let i = 0; i < clean.length && idx + i < props.length; i++) {
    digits.value[idx + i] = clean[i];
  }
  target.value = digits.value[idx];
  syncAndEmit();

  const nextIdx = Math.min(idx + clean.length, props.length - 1);
  if (idx + clean.length <= props.length) {
    inputs.value[nextIdx]?.focus();
  }
}

function onKeydown(idx: number, e: KeyboardEvent) {
  if (e.key === "Backspace" && !digits.value[idx] && idx > 0) {
    inputs.value[idx - 1]?.focus();
  } else if (e.key === "ArrowLeft" && idx > 0) {
    e.preventDefault();
    inputs.value[idx - 1]?.focus();
  } else if (e.key === "ArrowRight" && idx < props.length - 1) {
    e.preventDefault();
    inputs.value[idx + 1]?.focus();
  }
}

function onPaste(e: ClipboardEvent) {
  const pasted = e.clipboardData?.getData("text")?.replace(/\s+/g, "") ?? "";
  if (!pasted) return;
  e.preventDefault();
  for (let i = 0; i < props.length; i++) {
    digits.value[i] = pasted[i] ?? "";
  }
  syncAndEmit();
  const focusIdx = Math.min(pasted.length, props.length - 1);
  inputs.value[focusIdx]?.focus();
}
</script>

<template>
  <fieldset class="inline-flex flex-col gap-2">
    <legend class="body-sm font-medium text-neutral-700 mb-1.5">{{ label }}</legend>
    <div class="flex flex-wrap items-center gap-2">
      <template v-for="(_, idx) in length" :key="idx">
        <input
          :ref="(el) => setInputRef(el, idx)"
          type="text"
          inputmode="numeric"
          placeholder="0"
          :value="digits[idx]"
          :aria-label="`Cyfra ${idx + 1} z ${length}`"
          :class="['otp-box', `otp-${size}`]"
          @input="onInput(idx, $event)"
          @keydown="onKeydown(idx, $event)"
          @paste="onPaste"
        />
        <span
          v-if="length === 6 && idx === 2"
          class="text-display-md font-medium text-neutral-300 px-1"
          aria-hidden="true"
        >-</span>
      </template>
    </div>
  </fieldset>
</template>
