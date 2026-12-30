<script setup lang="ts">
import { computed, ref, useId } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export type SlideoutTriggerVariant =
  | "primary"
  | "secondary"
  | "secondary-color"
  | "tertiary"
  | "destructive-primary"
  | "destructive-secondary";

export type SlideoutWidth = "desktop" | "mobile";
export type SlideoutCloseReason = "confirm" | "cancel" | "dismiss";

export interface SlideoutClosePayload {
  reason: SlideoutCloseReason;
}

export interface Props {
  title: string;
  subtitle?: string;
  triggerLabel?: string;
  triggerVariant?: SlideoutTriggerVariant;
  width?: SlideoutWidth;
  confirmLabel?: string;
  cancelLabel?: string;
  closeLabel?: string;
  showFooter?: boolean;
  hideTrigger?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  triggerLabel: "Open drawer",
  triggerVariant: "secondary",
  width: "desktop",
  confirmLabel: "Save changes",
  cancelLabel: "Cancel",
  closeLabel: "Close drawer",
  showFooter: true,
  hideTrigger: false,
});

const emit = defineEmits<{
  open: [];
  close: [payload: SlideoutClosePayload];
  confirm: [];
  cancel: [];
}>();

const dialogRef = ref<HTMLDialogElement | null>(null);
const panelRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLButtonElement | null>(null);
const isOpen = ref(false);

const uid = useId();
const dialogId = `slideout-dialog-${uid}`;
const titleId = `slideout-title-${uid}`;
const subtitleId = `slideout-subtitle-${uid}`;

let lastFocusedEl: HTMLElement | null = null;
let pressedOutside = false;
let pendingCloseReason: SlideoutCloseReason | null = null;

const widthClass = computed(() =>
  props.width === "mobile" ? "max-w-[343px]" : "max-w-[400px]"
);

function isPointOutsidePanel(e: PointerEvent): boolean {
  const panel = panelRef.value;
  if (!panel) return e.target === dialogRef.value;
  const r = panel.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
}

function openDrawer() {
  const dlg = dialogRef.value;
  if (!dlg || dlg.open) return;
  lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  pressedOutside = false;
  pendingCloseReason = null;
  dlg.showModal();
  isOpen.value = true;
  emit("open");
}

function closeDrawer(reason: SlideoutCloseReason = "dismiss") {
  const dlg = dialogRef.value;
  if (!dlg || !dlg.open) return;
  pendingCloseReason = reason;
  dlg.close();
}

function onConfirmClick() {
  emit("confirm");
  closeDrawer("confirm");
}

function onCancelClick() {
  emit("cancel");
  closeDrawer("cancel");
}

function onDismissClick() {
  closeDrawer("dismiss");
}

function onPointerDown(e: PointerEvent) {
  if (e.pointerType === "mouse" && e.button !== 0) {
    pressedOutside = false;
    return;
  }
  pressedOutside = Boolean(
    dialogRef.value?.open &&
      e.target === dialogRef.value &&
      isPointOutsidePanel(e)
  );
}

function onPointerUp(e: PointerEvent) {
  if (
    pressedOutside &&
    dialogRef.value?.open &&
    e.target === dialogRef.value &&
    isPointOutsidePanel(e)
  ) {
    closeDrawer("dismiss");
  }
  pressedOutside = false;
}

function onPointerCancel() {
  pressedOutside = false;
}

function onNativeClose() {
  const reason = pendingCloseReason ?? "dismiss";
  pendingCloseReason = null;
  pressedOutside = false;
  isOpen.value = false;
  emit("close", { reason });

  const focusTarget = lastFocusedEl ?? triggerRef.value;
  lastFocusedEl = null;
  if (focusTarget?.isConnected) {
    requestAnimationFrame(() => {
      if (focusTarget.isConnected) focusTarget.focus();
    });
  }
}

defineExpose({ openDrawer, closeDrawer });
</script>

<template>
  <div class="inline-flex">
    <slot name="trigger" :open="openDrawer" :is-open="isOpen" :controls="dialogId">
      <button
        v-if="!hideTrigger"
        ref="triggerRef"
        type="button"
        aria-haspopup="dialog"
        :aria-expanded="String(isOpen)"
        :aria-controls="dialogId"
        :class="['btn btn-md', `btn-${triggerVariant}`]"
        @click="openDrawer"
      >
        {{ triggerLabel }}
      </button>
    </slot>

    <dialog
      :id="dialogId"
      ref="dialogRef"
      closedby="any"
      :aria-labelledby="titleId"
      :aria-describedby="subtitle ? subtitleId : undefined"
      :class="['slideout-dialog', widthClass]"
      @pointerdown="onPointerDown"
      @pointerup="onPointerUp"
      @pointercancel="onPointerCancel"
      @close="onNativeClose"
    >
      <div ref="panelRef" class="flex h-full w-full flex-col bg-white">
        <slot name="header" :close="onDismissClick" :title-id="titleId" :subtitle-id="subtitleId">
          <header class="flex items-start justify-between gap-3 border-b border-neutral-100 p-6 pb-4">
            <div class="flex min-w-0 items-start gap-3">
              <slot name="icon" />
              <div class="min-w-0 flex-1">
                <h3 :id="titleId" class="text-lg font-semibold leading-7 text-neutral-900">
                  {{ title }}
                </h3>
                <p v-if="subtitle" :id="subtitleId" class="mt-0.5 body-sm leading-5 text-neutral-600">
                  {{ subtitle }}
                </p>
              </div>
            </div>
            <button
              type="button"
              class="btn-close-x btn-close-x-md shrink-0"
              :aria-label="closeLabel"
              @click="onDismissClick"
            >
              <Icon name="general/x-close" size="md" />
            </button>
          </header>
        </slot>

        <div class="flex-1 overflow-y-auto p-6">
          <slot />
        </div>

        <slot
          v-if="showFooter"
          name="footer"
          :confirm="onConfirmClick"
          :cancel="onCancelClick"
          :close="onDismissClick"
        >
          <footer class="flex items-center justify-end gap-3 border-t border-neutral-200 bg-white px-6 py-4">
            <button type="button" class="btn btn-md btn-secondary" @click="onCancelClick">
              {{ cancelLabel }}
            </button>
            <button type="button" class="btn btn-md btn-primary" @click="onConfirmClick">
              {{ confirmLabel }}
            </button>
          </footer>
        </slot>
      </div>
    </dialog>
  </div>
</template>
