<script setup lang="ts">
import { ref, useId } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export interface Props {
  title: string;
  subtitle?: string;
  triggerLabel?: string;
}

withDefaults(defineProps<Props>(), {
  triggerLabel: "Otwórz szufladę",
});

const dialogRef = ref<HTMLDialogElement | null>(null);
const titleId = `slideout-title-${useId()}`;

function openDrawer() {
  dialogRef.value?.showModal();
}

function closeDrawer() {
  dialogRef.value?.close();
}

function onBackdropClick(e: MouseEvent) {
  if (e.target === dialogRef.value) closeDrawer();
}
</script>

<template>
  <div>
    <button type="button" class="btn btn-md btn-secondary" @click="openDrawer">
      {{ triggerLabel }}
    </button>

    <dialog
      ref="dialogRef"
      closedby="any"
      :aria-labelledby="titleId"
      class="slideout-dialog"
      @click="onBackdropClick"
    >
      <div class="flex h-full flex-col bg-white">
        <header class="flex items-start justify-between gap-4 border-b border-neutral-100 p-6 pb-4">
          <div>
            <h3 :id="titleId" class="text-lg font-semibold text-neutral-900">{{ title }}</h3>
            <p v-if="subtitle" class="mt-0.5 body-sm text-neutral-600">{{ subtitle }}</p>
          </div>
          <button type="button" class="btn-close-x btn-close-x-md" aria-label="Zamknij szufladę" @click="closeDrawer">
            <Icon name="general/x-close" size="md" />
          </button>
        </header>

        <div class="flex-1 overflow-y-auto p-6">
          <slot />
        </div>

        <footer class="flex items-center justify-end gap-3 border-t border-neutral-200 px-6 py-4">
          <button type="button" class="btn btn-md btn-secondary" @click="closeDrawer">Cancel</button>
          <button type="button" class="btn btn-md btn-primary" @click="closeDrawer">Save changes</button>
        </footer>
      </div>
    </dialog>
  </div>
</template>
