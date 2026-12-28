<script setup lang="ts">
import { ref, useId } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export interface Props {
  title: string;
  description?: string;
  triggerLabel?: string;
  variant?: "default" | "destructive";
  confirmLabel?: string;
  cancelLabel?: string;
}

const props = withDefaults(defineProps<Props>(), {
  triggerLabel: "Otwórz okno modalne",
  variant: "default",
  confirmLabel: "Confirm",
  cancelLabel: "Cancel",
});

const dialogRef = ref<HTMLDialogElement | null>(null);
const titleId = `modal-title-${useId()}`;
const descId = `modal-desc-${useId()}`;

function openModal() {
  dialogRef.value?.showModal();
}

function closeModal() {
  dialogRef.value?.close();
}

function onBackdropClick(e: MouseEvent) {
  if (e.target === dialogRef.value) closeModal();
}
</script>

<template>
  <div>
    <button type="button" class="btn btn-sm btn-primary" @click="openModal">
      {{ triggerLabel }}
    </button>

    <dialog
      ref="dialogRef"
      closedby="any"
      :aria-labelledby="titleId"
      :aria-describedby="description ? descId : undefined"
      class="m-auto w-full max-w-[400px] rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl backdrop:bg-neutral-950/60 backdrop:backdrop-blur-xs"
      @click="onBackdropClick"
    >
      <div class="flex items-start justify-between gap-4">
        <div
          :class="[
            'flex size-12 shrink-0 items-center justify-center rounded-full border-8',
            variant === 'destructive'
              ? 'bg-error-100 border-error-50 text-error-600'
              : 'bg-success-100 border-success-50 text-success-600',
          ]"
        >
          <Icon
            :name="variant === 'destructive' ? 'alerts-feedback/alerts-feedback-02' : 'general/check-circle'"
            size="md"
          />
        </div>
        <button type="button" class="btn-close-x btn-close-x-sm" aria-label="Zamknij" @click="closeModal">
          <Icon name="general/x-close" size="sm" />
        </button>
      </div>

      <div class="mt-4 space-y-1">
        <h3 :id="titleId" class="text-base font-semibold text-neutral-900">{{ title }}</h3>
        <p v-if="description" :id="descId" class="body-sm text-neutral-600">{{ description }}</p>
      </div>

      <div class="mt-4">
        <slot />
      </div>

      <div class="mt-6 grid grid-cols-2 gap-3">
        <button type="button" class="btn btn-md btn-secondary w-full" @click="closeModal">
          {{ cancelLabel }}
        </button>
        <button
          type="button"
          :class="['btn btn-md w-full', variant === 'destructive' ? 'btn-destructive-primary' : 'btn-primary']"
          @click="closeModal"
        >
          {{ confirmLabel }}
        </button>
      </div>
    </dialog>
  </div>
</template>
