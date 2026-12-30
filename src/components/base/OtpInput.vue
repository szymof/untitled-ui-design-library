<script setup lang="ts">
import { computed, ref, useId, watch } from "vue";

export interface Props {
  length?: 4 | 6;
  size?: "sm" | "md" | "lg";
  label?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  modelValue?: string;
}

const props = withDefaults(defineProps<Props>(), {
  length: 4,
  size: "md",
  label: "Secure code",
  hint: undefined,
  error: undefined,
  disabled: false,
  modelValue: "",
});

const emit = defineEmits<{
  "update:modelValue": [value: string];
  complete: [value: string];
}>();

const msgId = useId();
const hasMessage = computed(() => Boolean(props.error || props.hint));

const digits = ref<string[]>(
  Array.from({ length: props.length }, (_, i) => props.modelValue[i] ?? "")
);
const inputs = ref<(HTMLInputElement | null)[]>([]);

function setInputRef(el: unknown, idx: number) {
  inputs.value[idx] = el as HTMLInputElement | null;
}

watch(
  () => [props.modelValue, props.length] as const,
  ([val, len]) => {
    digits.value = Array.from({ length: len }, (_, i) => val[i] ?? "");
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
    target.value = "";
    syncAndEmit();
    return;
  }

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
  } else if (e.key === "Home") {
    e.preventDefault();
    inputs.value[0]?.focus();
  } else if (e.key === "End") {
    e.preventDefault();
    inputs.value[props.length - 1]?.focus();
  }
}

function onPaste(e: ClipboardEvent) {
  const pasted = e.clipboardData?.getData("text")?.replace(/[^0-9a-zA-Z]/g, "") ?? "";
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
  <fieldset class="inline-flex min-w-0 max-w-full flex-col border-0 p-0 m-0">
    <legend v-if="label" class="input-label mb-1.5">{{ label }}</legend>
    <div class="flex flex-wrap items-center gap-2">
      <template v-for="(_, idx) in length" :key="idx">
        <input
          :ref="(el) => setInputRef(el, idx)"
          type="text"
          inputmode="numeric"
          :autocomplete="idx === 0 ? 'one-time-code' : 'off'"
          placeholder="0"
          :value="digits[idx]"
          :disabled="disabled"
          :aria-label="`Digit ${idx + 1} of ${length}`"
          :aria-invalid="error ? 'true' : undefined"
          :aria-describedby="hasMessage ? msgId : undefined"
          :class="['otp-box', `otp-${size}`, error && 'is-error']"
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
    <p v-if="error" :id="msgId" role="alert" class="input-hint-error mt-1.5">
      {{ error }}
    </p>
    <p v-else-if="hint" :id="msgId" class="input-hint mt-1.5">
      {{ hint }}
    </p>
  </fieldset>
</template>
