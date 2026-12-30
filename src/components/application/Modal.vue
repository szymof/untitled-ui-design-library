<script setup lang="ts">
import { computed, ref, useId, useSlots } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export type ModalVariant = "success" | "modern" | "destructive" | "default";
export type ModalLayout = "stacked" | "horizontal";
export type ModalTriggerVariant =
  | "primary"
  | "secondary"
  | "secondary-color"
  | "tertiary"
  | "destructive-primary"
  | "destructive-secondary";

export interface ModalActionPayload {
  dontShowAgain: boolean;
}

export interface ModalClosePayload {
  reason: "confirm" | "cancel" | "dismiss";
  dontShowAgain: boolean;
}

export interface Props {
  title: string;
  description?: string;
  triggerLabel?: string;
  triggerVariant?: ModalTriggerVariant;
  variant?: ModalVariant;
  layout?: ModalLayout;
  icon?: string;
  showCheckbox?: boolean;
  checkboxLabel?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  headerAlign?: "left" | "center";
  hideFooter?: boolean;
  hideTrigger?: boolean;
  closeLabel?: string;
}

const props = withDefaults(defineProps<Props>(), {
  triggerLabel: "Open modal",
  variant: "default",
  layout: "stacked",
  showCheckbox: false,
  checkboxLabel: "Don’t show again",
  confirmLabel: "Confirm",
  cancelLabel: "Cancel",
  headerAlign: "left",
  hideFooter: false,
  hideTrigger: false,
  closeLabel: "Close modal",
});

const emit = defineEmits<{
  confirm: [payload: ModalActionPayload];
  cancel: [payload: ModalActionPayload];
  close: [payload: ModalClosePayload];
}>();

const slots = useSlots();
const dialogRef = ref<HTMLDialogElement | null>(null);
const cardRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLButtonElement | null>(null);
const dontShowAgain = ref(false);

const uid = useId();
const titleId = `modal-title-${uid}`;
const descId = `modal-desc-${uid}`;
const checkboxId = `modal-checkbox-${uid}`;

let lastFocusedEl: HTMLElement | null = null;
let pressedOutside = false;
let pendingCloseReason: "confirm" | "cancel" | "dismiss" | null = null;

const resolvedIcon = computed(() => {
  if (props.icon) return props.icon;
  if (props.variant === "destructive") return "general/trash-01";
  if (props.variant === "modern") return "general/save-01";
  return "general/check-circle";
});

const resolvedTriggerVariant = computed<ModalTriggerVariant>(() => {
  if (props.triggerVariant) return props.triggerVariant;
  if (props.variant === "destructive") return "destructive-primary";
  if (props.variant === "modern") return "secondary";
  return "primary";
});

const iconContainerClasses = computed(() => {
  if (props.layout === "horizontal") {
    const colorClass =
      props.variant === "destructive"
        ? "text-error-600"
        : props.variant === "modern"
          ? "text-neutral-700"
          : "text-success-600";
    return [
      "size-10 rounded-lg bg-white border border-neutral-300 shadow-xs-skeuomorphic inline-flex items-center justify-center shrink-0",
      colorClass,
    ];
  }

  if (props.variant === "modern") {
    return "size-12 rounded-xl bg-white border border-neutral-300 shadow-xs-skeuomorphic inline-flex items-center justify-center text-neutral-700 shrink-0";
  }
  if (props.variant === "destructive") {
    return "size-12 rounded-full bg-error-100 border-8 border-error-50 inline-flex items-center justify-center text-error-600 shrink-0";
  }
  return "size-12 rounded-full bg-success-100 border-8 border-success-50 inline-flex items-center justify-center text-success-600 shrink-0";
});

const headerClasses = computed(() => {
  if (props.layout === "horizontal") {
    return ["relative px-6 pt-6 flex items-start gap-4", props.hideFooter && !slots.default ? "pb-6" : ""];
  }
  return [
    "relative px-6 pt-6 flex flex-col gap-4",
    props.headerAlign === "center" ? "items-center text-center" : "items-start text-left",
    props.hideFooter && !slots.default ? "pb-6" : props.hideFooter ? "pb-5" : "",
  ];
});

const bodyClasses = computed(() => {
  if (props.layout === "horizontal") {
    return ["mt-4 px-6 sm:pl-20", props.hideFooter ? "pb-6" : ""];
  }
  return props.hideFooter ? ["px-6 pb-6"] : ["mt-4 px-6"];
});

function isPointOutsideCard(e: PointerEvent): boolean {
  const card = cardRef.value;
  if (!card) return e.target === dialogRef.value;
  const r = card.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
}

function openModal() {
  const dlg = dialogRef.value;
  if (!dlg || dlg.open) return;
  lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  pressedOutside = false;
  pendingCloseReason = null;
  dlg.showModal();
}

function closeModal(reason: "confirm" | "cancel" | "dismiss" = "dismiss") {
  const dlg = dialogRef.value;
  if (!dlg || !dlg.open) return;
  pendingCloseReason = reason;
  dlg.close();
}

function onConfirmClick() {
  emit("confirm", { dontShowAgain: dontShowAgain.value });
  closeModal("confirm");
}

function onCancelClick() {
  emit("cancel", { dontShowAgain: dontShowAgain.value });
  closeModal("cancel");
}

function onDismissClick() {
  closeModal("dismiss");
}

function onPointerDown(e: PointerEvent) {
  if (e.pointerType === "mouse" && e.button !== 0) {
    pressedOutside = false;
    return;
  }
  pressedOutside = Boolean(dialogRef.value?.open && isPointOutsideCard(e));
}

function onPointerUp(e: PointerEvent) {
  if (pressedOutside && dialogRef.value?.open && isPointOutsideCard(e)) {
    closeModal("dismiss");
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
  emit("close", { reason, dontShowAgain: dontShowAgain.value });

  const focusTarget = lastFocusedEl ?? triggerRef.value;
  lastFocusedEl = null;
  if (focusTarget?.isConnected) {
    requestAnimationFrame(() => {
      if (focusTarget.isConnected) focusTarget.focus();
    });
  }
}

defineExpose({ openModal, closeModal });
</script>

<template>
  <div class="inline-flex">
    <slot name="trigger" :open="openModal">
      <button
        v-if="!hideTrigger"
        ref="triggerRef"
        type="button"
        :class="['btn btn-md', `btn-${resolvedTriggerVariant}`]"
        @click="openModal"
      >
        {{ triggerLabel }}
      </button>
    </slot>

    <dialog
      ref="dialogRef"
      closedby="any"
      :aria-labelledby="titleId"
      :aria-describedby="description ? descId : undefined"
      class="command-dialog"
      @pointerdown="onPointerDown"
      @pointerup="onPointerUp"
      @pointercancel="onPointerCancel"
      @close="onNativeClose"
    >
      <div
        ref="cardRef"
        :class="[
          'w-full mx-auto bg-white border-0 rounded-2xl shadow-xl overflow-hidden flex flex-col',
          layout === 'horizontal' ? 'max-w-[544px]' : 'max-w-[400px]',
        ]"
      >
        <!-- Header -->
        <div :class="headerClasses">
          <slot name="icon">
            <div :class="iconContainerClasses">
              <Icon :name="resolvedIcon" :size="layout === 'horizontal' ? 'md' : 'lg'" />
            </div>
          </slot>

          <button
            type="button"
            :aria-label="closeLabel"
            class="absolute right-4 top-4 size-9 inline-flex items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-50 hover:text-neutral-600 focus-visible:outline-none focus-visible:focus-ring transition"
            @click="onDismissClick"
          >
            <Icon name="general/x-close" size="md" />
          </button>

          <div :class="layout === 'horizontal' ? 'flex-1 min-w-0 pr-8 flex flex-col gap-0.5' : 'flex flex-col gap-0.5'">
            <h3 :id="titleId" class="text-base font-semibold text-neutral-900 leading-6">{{ title }}</h3>
            <p v-if="description" :id="descId" class="text-sm font-normal text-neutral-600 leading-5">
              {{ description }}
            </p>
          </div>
        </div>

        <!-- Optional Body -->
        <div v-if="$slots.default" :class="bodyClasses">
          <slot />
        </div>

        <!-- Footer -->
        <slot v-if="!hideFooter" name="footer" :confirm="onConfirmClick" :cancel="onCancelClick">
          <div
            v-if="layout === 'horizontal'"
            :class="[
              'px-6 sm:pl-20 pt-8 pb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-3',
              showCheckbox ? 'sm:justify-between' : 'sm:justify-end',
            ]"
          >
            <label v-if="showCheckbox" :for="checkboxId" class="inline-flex items-center gap-2 cursor-pointer shrink-0">
              <input
                :id="checkboxId"
                v-model="dontShowAgain"
                type="checkbox"
                class="checkbox-input checkbox-sm"
              />
              <span class="text-sm font-medium text-neutral-700 leading-5">{{ checkboxLabel }}</span>
            </label>

            <div class="flex flex-col-reverse sm:flex-row sm:items-center gap-3 w-full sm:w-auto">
              <button type="button" class="btn btn-lg btn-secondary w-full sm:w-auto" @click="onCancelClick">
                {{ cancelLabel }}
              </button>
              <button
                type="button"
                :class="[
                  'btn btn-lg w-full sm:w-auto',
                  variant === 'destructive' ? 'btn-destructive-primary' : 'btn-primary',
                ]"
                @click="onConfirmClick"
              >
                {{ confirmLabel }}
              </button>
            </div>
          </div>

          <div v-else class="px-6 pt-8 pb-6 flex flex-col gap-4">
            <label v-if="showCheckbox" :for="checkboxId" class="inline-flex items-center gap-2 cursor-pointer">
              <input
                :id="checkboxId"
                v-model="dontShowAgain"
                type="checkbox"
                class="checkbox-input checkbox-sm"
              />
              <span class="text-sm font-medium text-neutral-700 leading-5">{{ checkboxLabel }}</span>
            </label>

            <div class="flex flex-col-reverse sm:grid sm:grid-cols-2 gap-3">
              <button type="button" class="btn btn-lg btn-secondary w-full" @click="onCancelClick">
                {{ cancelLabel }}
              </button>
              <button
                type="button"
                :class="['btn btn-lg w-full', variant === 'destructive' ? 'btn-destructive-primary' : 'btn-primary']"
                @click="onConfirmClick"
              >
                {{ confirmLabel }}
              </button>
            </div>
          </div>
        </slot>
      </div>
    </dialog>
  </div>
</template>
