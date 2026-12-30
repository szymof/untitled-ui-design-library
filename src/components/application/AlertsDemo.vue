<script setup lang="ts">
import { computed, nextTick, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

type AlertVariant = "default" | "brand" | "gray" | "error" | "warning" | "success";
type AlertLayout = "floating" | "full-width";

interface VariantConfig {
  label: string;
  icon: string;
  iconColor: string;
  ringOuter?: string;
  ringInner?: string;
  title: string;
  description: string;
  actionStatus: string;
  fullWidthLinks: boolean;
}

const variantConfigs: Record<AlertVariant, VariantConfig> = {
  success: {
    label: "Success",
    icon: "general/check-circle",
    iconColor: "text-success-600",
    ringInner: "border-success-600/30",
    ringOuter: "border-success-600/10",
    title: "Successfully updated profile",
    description: "Your changes have been saved and published to the workspace.",
    actionStatus: "Opened profile changes",
    fullWidthLinks: true,
  },
  default: {
    label: "Default",
    icon: "general/info-circle",
    iconColor: "text-neutral-700",
    title: "We’ve just released a new feature",
    description: "Check out the latest dashboard updates and performance improvements.",
    actionStatus: "Opened release changes",
    fullWidthLinks: false,
  },
  brand: {
    label: "Brand",
    icon: "general/info-circle",
    iconColor: "text-brand-600",
    ringInner: "border-brand-500/30",
    ringOuter: "border-brand-500/10",
    title: "We’ve just released a new feature",
    description: "Check out the latest dashboard updates and performance improvements.",
    actionStatus: "Opened release changes",
    fullWidthLinks: false,
  },
  gray: {
    label: "Gray",
    icon: "general/info-circle",
    iconColor: "text-neutral-600",
    ringInner: "border-neutral-600/30",
    ringOuter: "border-neutral-600/10",
    title: "We’ve just released a new feature",
    description: "Check out the latest dashboard updates and performance improvements.",
    actionStatus: "Opened release changes",
    fullWidthLinks: false,
  },
  warning: {
    label: "Warning",
    icon: "alerts-feedback/alerts-feedback-01",
    iconColor: "text-warning-600",
    ringInner: "border-warning-600/30",
    ringOuter: "border-warning-600/10",
    title: "Just to let you know this might be a problem",
    description: "Your workspace is approaching 90% of its monthly API quota.",
    actionStatus: "Opened usage details",
    fullWidthLinks: true,
  },
  error: {
    label: "Error",
    icon: "alerts-feedback/alerts-feedback-01",
    iconColor: "text-error-600",
    ringInner: "border-error-600/30",
    ringOuter: "border-error-600/10",
    title: "There was a problem with that action",
    description: "We couldn’t save your changes. Please review your connection and try again.",
    actionStatus: "Opened error details",
    fullWidthLinks: true,
  },
};

const variantOrder: AlertVariant[] = ["success", "default", "brand", "gray", "warning", "error"];

const selectedVariant = ref<AlertVariant>("success");
const selectedLayout = ref<AlertLayout>("floating");
const isVisible = ref(true);
const statusMessage = ref("");

const restoreBtnRef = ref<HTMLButtonElement | null>(null);
const closeBtnRef = ref<HTMLButtonElement | null>(null);

const activeConfig = computed(() => variantConfigs[selectedVariant.value]);
const usesFullWidthButtons = computed(
  () => selectedLayout.value === "full-width" && !activeConfig.value.fullWidthLinks
);
const primaryActionLabel = computed(() =>
  selectedLayout.value === "full-width" && activeConfig.value.fullWidthLinks
    ? "Learn more"
    : "View changes"
);

async function dismissAlert() {
  if (!isVisible.value) return;
  isVisible.value = false;
  statusMessage.value = "Alert dismissed";
  await nextTick();
  restoreBtnRef.value?.focus();
}

async function restoreAlert() {
  isVisible.value = true;
  statusMessage.value = "Alert restored";
  await nextTick();
  closeBtnRef.value?.focus();
}

function handlePrimaryAction() {
  statusMessage.value = activeConfig.value.actionStatus;
}

function selectVariant(variant: AlertVariant) {
  selectedVariant.value = variant;
  isVisible.value = true;
  statusMessage.value = `Previewing ${variantConfigs[variant].label.toLowerCase()} alert`;
}

function selectLayout(layout: AlertLayout) {
  selectedLayout.value = layout;
  isVisible.value = true;
  statusMessage.value = `Switched to ${layout === "full-width" ? "full-width" : "floating"} layout`;
}
</script>

<template>
  <div class="w-full min-w-0 p-4 sm:p-6 rounded-xl border border-neutral-200 bg-neutral-50/70 flex flex-col gap-4">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2 min-w-0">
        <span class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Working example</span>
        <span class="text-xs text-neutral-500">Interactive dismiss &amp; restore</span>
      </div>

      <div class="flex flex-wrap items-center gap-3 min-w-0">
        <p
          role="status"
          aria-live="polite"
          :class="[
            'text-xs font-medium text-brand-700',
            !statusMessage && 'sr-only',
          ]"
        >
          {{ statusMessage || "Alert visible" }}
        </p>

        <button
          v-show="!isVisible"
          ref="restoreBtnRef"
          type="button"
          class="btn btn-sm btn-secondary focus-visible:outline-none focus-visible:focus-ring"
          @click="restoreAlert"
        >
          Restore alert
        </button>
      </div>
    </div>

    <!-- Interactive Variant & Layout Controls -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-y border-neutral-200/80 py-3">
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Alert variant">
        <button
          v-for="variant in variantOrder"
          :key="variant"
          type="button"
          :aria-pressed="selectedVariant === variant"
          :class="[
            'px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer focus-visible:outline-none focus-visible:focus-ring',
            selectedVariant === variant
              ? 'bg-neutral-900 text-white'
              : 'bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-100',
          ]"
          @click="selectVariant(variant)"
        >
          {{ variantConfigs[variant].label }}
        </button>
      </div>

      <div class="flex items-center gap-1.5" role="group" aria-label="Alert layout">
        <button
          type="button"
          :aria-pressed="selectedLayout === 'floating'"
          :class="[
            'px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer focus-visible:outline-none focus-visible:focus-ring',
            selectedLayout === 'floating'
              ? 'bg-neutral-900 text-white'
              : 'bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-100',
          ]"
          @click="selectLayout('floating')"
        >
          Floating
        </button>
        <button
          type="button"
          :aria-pressed="selectedLayout === 'full-width'"
          :class="[
            'px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer focus-visible:outline-none focus-visible:focus-ring',
            selectedLayout === 'full-width'
              ? 'bg-neutral-900 text-white'
              : 'bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-100',
          ]"
          @click="selectLayout('full-width')"
        >
          Full-width
        </button>
      </div>
    </div>

    <!-- Alert Surface -->
    <div
      v-show="isVisible"
      data-demo-banner
      :class="
        selectedLayout === 'full-width'
          ? 'w-full min-w-0 px-4 sm:px-6 bg-white border-y border-neutral-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 ' +
            (usesFullWidthButtons ? 'py-3' : 'py-3.5')
          : 'relative w-full min-w-0 p-4 bg-white rounded-xl border border-neutral-300 shadow-xs flex items-start gap-4'
      "
    >
      <template v-if="selectedLayout === 'full-width'">
        <div class="flex items-start sm:items-center gap-3 min-w-0 flex-1">
          <span
            v-if="selectedVariant === 'default'"
            class="size-10 rounded-lg border border-neutral-300 bg-white shadow-xs-skeuomorphic inline-flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <Icon :name="activeConfig.icon" size="md" :class="activeConfig.iconColor" />
          </span>
          <span
            v-else
            class="relative inline-flex size-5 items-center justify-center shrink-0 mt-0.5 sm:mt-0 ml-1"
            aria-hidden="true"
          >
            <span
              v-if="activeConfig.ringInner"
              :class="['pointer-events-none absolute -inset-1 rounded-full border-2', activeConfig.ringInner]"
            />
            <span
              v-if="activeConfig.ringOuter"
              :class="['pointer-events-none absolute -inset-2 rounded-full border-2', activeConfig.ringOuter]"
            />
            <Icon :name="activeConfig.icon" size="md" :class="activeConfig.iconColor" />
          </span>

          <p class="min-w-0 text-sm text-neutral-600 leading-5">
            <span class="font-semibold text-neutral-700">{{ activeConfig.title }}</span>
            {{ " " }}{{ activeConfig.description }}
          </p>
        </div>

        <div :class="['flex flex-wrap items-center shrink-0', usesFullWidthButtons ? 'gap-3' : 'gap-4']">
          <template v-if="usesFullWidthButtons">
            <button
              type="button"
              class="btn btn-sm btn-secondary focus-visible:outline-none focus-visible:focus-ring"
              @click="dismissAlert"
            >
              Dismiss
            </button>
            <button
              type="button"
              class="btn btn-sm btn-primary focus-visible:outline-none focus-visible:focus-ring"
              @click="handlePrimaryAction"
            >
              {{ primaryActionLabel }}
            </button>
          </template>
          <template v-else>
            <button
              type="button"
              class="btn btn-link-sm btn-link-gray focus-visible:outline-none focus-visible:focus-ring"
              @click="dismissAlert"
            >
              Dismiss
            </button>
            <button
              type="button"
              class="btn btn-link-sm btn-link-color focus-visible:outline-none focus-visible:focus-ring"
              @click="handlePrimaryAction"
            >
              {{ primaryActionLabel }}
            </button>
          </template>
          <button
            ref="closeBtnRef"
            type="button"
            class="btn-close-x btn-close-x-sm shrink-0 focus-visible:outline-none focus-visible:focus-ring"
            aria-label="Close alert"
            @click="dismissAlert"
          >
            <Icon name="general/x-close" size="md" />
          </button>
        </div>
      </template>

      <template v-else>
        <span
          v-if="selectedVariant === 'default'"
          class="size-10 rounded-lg border border-neutral-300 bg-white shadow-xs-skeuomorphic inline-flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <Icon :name="activeConfig.icon" size="md" :class="activeConfig.iconColor" />
        </span>
        <span
          v-else
          class="relative inline-flex size-5 items-center justify-center shrink-0 mt-0.5 ml-1"
          aria-hidden="true"
        >
          <span
            v-if="activeConfig.ringInner"
            :class="['pointer-events-none absolute -inset-1 rounded-full border-2', activeConfig.ringInner]"
          />
          <span
            v-if="activeConfig.ringOuter"
            :class="['pointer-events-none absolute -inset-2 rounded-full border-2', activeConfig.ringOuter]"
          />
          <Icon :name="activeConfig.icon" size="md" :class="activeConfig.iconColor" />
        </span>

        <div class="flex-1 min-w-0 flex flex-col gap-3">
          <div class="flex flex-col gap-1">
            <p class="text-sm font-semibold text-neutral-700 leading-5">{{ activeConfig.title }}</p>
            <p class="text-sm font-normal text-neutral-600 leading-5">{{ activeConfig.description }}</p>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <button
              type="button"
              class="btn btn-link-sm btn-link-gray focus-visible:outline-none focus-visible:focus-ring"
              @click="dismissAlert"
            >
              Dismiss
            </button>
            <button
              type="button"
              class="btn btn-link-sm btn-link-color focus-visible:outline-none focus-visible:focus-ring"
              @click="handlePrimaryAction"
            >
              {{ primaryActionLabel }}
            </button>
          </div>
        </div>

        <button
          ref="closeBtnRef"
          type="button"
          class="btn-close-x btn-close-x-sm shrink-0 focus-visible:outline-none focus-visible:focus-ring"
          aria-label="Close alert"
          @click="dismissAlert"
        >
          <Icon name="general/x-close" size="md" />
        </button>
      </template>
    </div>

    <!-- Dismissed Empty Placeholder -->
    <div
      v-show="!isVisible"
      class="w-full min-w-0 rounded-xl border border-dashed border-neutral-300 bg-white/80 px-4 py-6 text-center text-sm text-neutral-600"
    >
      Alert is dismissed. Click <strong class="font-semibold text-neutral-800">Restore alert</strong> above to show it again.
    </div>
  </div>
</template>
