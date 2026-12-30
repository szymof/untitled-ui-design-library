<script setup lang="ts">
import { computed, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export interface DemoStep {
  title: string;
  description: string;
}

export interface Props {
  steps?: DemoStep[];
  initialStep?: number;
  initialStyle?: "dot" | "lines";
}

const props = withDefaults(defineProps<Props>(), {
  steps: () => [
    { title: "Your details", description: "Name and email" },
    { title: "Company details", description: "Website and location" },
    { title: "Invite your team", description: "Start collaborating" },
    { title: "Add your socials", description: "Automatic sharing" },
  ],
  initialStep: 1,
  initialStyle: "dot",
});

function clampStep(index: number): number {
  const max = Math.max(0, props.steps.length - 1);
  return Math.max(0, Math.min(max, index));
}

const currentStep = ref<number>(clampStep(props.initialStep));
const styleMode = ref<"dot" | "lines">(props.initialStyle);

const desktopColsMap: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
  5: "sm:grid-cols-5",
  6: "sm:grid-cols-6",
};

const horizontalColsClass = computed(
  () =>
    desktopColsMap[props.steps.length] ??
    "sm:grid-cols-[repeat(var(--step-count),minmax(0,1fr))]"
);

const dynamicColsStyle = computed(() =>
  props.steps.length > 6 ? { "--step-count": String(props.steps.length) } : undefined
);

const isFirstStep = computed(() => currentStep.value <= 0);
const isLastStep = computed(() => currentStep.value >= props.steps.length - 1);

const statusText = computed(() => {
  const step = props.steps[currentStep.value];
  return `Step ${currentStep.value + 1} of ${props.steps.length} · ${step?.title ?? ""}`;
});

function setStyle(mode: "dot" | "lines") {
  styleMode.value = mode;
}

function goTo(index: number) {
  currentStep.value = clampStep(index);
}

function goPrev() {
  goTo(currentStep.value - 1);
}

function goNext() {
  goTo(currentStep.value + 1);
}

function reset() {
  currentStep.value = 0;
}
</script>

<template>
  <div class="p-4 sm:p-6 rounded-xl border border-neutral-200 bg-neutral-50 flex flex-col gap-6 min-w-0">
    <div class="flex items-center justify-between gap-4 flex-wrap">
      <div class="flex items-center gap-2 flex-wrap" role="group" aria-label="Progress steps style">
        <button
          type="button"
          :class="[
            'btn btn-sm whitespace-nowrap focus-visible:outline-none focus-visible:focus-ring',
            styleMode === 'dot' ? 'btn-primary' : 'btn-secondary',
          ]"
          :aria-pressed="styleMode === 'dot' ? 'true' : 'false'"
          @click="setStyle('dot')"
        >
          Icons · Dot
        </button>
        <button
          type="button"
          :class="[
            'btn btn-sm whitespace-nowrap focus-visible:outline-none focus-visible:focus-ring',
            styleMode === 'lines' ? 'btn-primary' : 'btn-secondary',
          ]"
          :aria-pressed="styleMode === 'lines' ? 'true' : 'false'"
          @click="setStyle('lines')"
        >
          Text with lines
        </button>
      </div>

      <div class="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          class="btn btn-sm btn-secondary whitespace-nowrap focus-visible:outline-none focus-visible:focus-ring"
          :disabled="isFirstStep"
          @click="goPrev"
        >
          Back
        </button>
        <button
          type="button"
          class="btn btn-sm btn-primary whitespace-nowrap focus-visible:outline-none focus-visible:focus-ring"
          :disabled="isLastStep"
          @click="goNext"
        >
          Next step
        </button>
        <button
          type="button"
          class="btn btn-sm btn-tertiary whitespace-nowrap focus-visible:outline-none focus-visible:focus-ring"
          @click="reset"
        >
          Reset
        </button>
      </div>
    </div>

    <div class="p-4 sm:p-6 rounded-xl border border-neutral-200 bg-white min-w-0">
      <nav aria-label="Interactive progress steps">
        <ol
          v-if="styleMode === 'lines'"
          :class="['grid grid-cols-1 gap-4', horizontalColsClass]"
          :style="dynamicColsStyle"
        >
          <li v-for="(step, i) in steps" :key="step.title" class="min-w-0">
            <button
              type="button"
              :aria-current="i === currentStep ? 'step' : undefined"
              :class="[
                'w-full text-left pt-3 border-t-4 flex flex-col gap-0.5 rounded-xs hover:opacity-80 focus-visible:outline-none focus-visible:focus-ring cursor-pointer transition',
                i <= currentStep ? 'border-brand-600' : 'border-neutral-200',
              ]"
              @click="goTo(i)"
            >
              <span
                :class="[
                  'text-sm font-semibold',
                  i === currentStep ? 'text-brand-700' : 'text-neutral-700',
                ]"
              >
                {{ step.title }}
              </span>
              <span
                :class="[
                  'text-sm',
                  i === currentStep ? 'text-brand-600' : 'text-neutral-600',
                ]"
              >
                {{ step.description }}
              </span>
            </button>
          </li>
        </ol>

        <ol
          v-else
          :class="['grid grid-cols-1 gap-6 sm:gap-0 items-start', horizontalColsClass]"
          :style="dynamicColsStyle"
        >
          <li v-for="(step, i) in steps" :key="step.title" class="min-w-0">
            <button
              type="button"
              :aria-current="i === currentStep ? 'step' : undefined"
              class="w-full flex flex-col items-center text-center gap-3 group rounded-lg py-1 focus-visible:outline-none focus-visible:focus-ring cursor-pointer"
              @click="goTo(i)"
            >
              <span class="w-full flex items-center justify-center">
                <span
                  v-if="i === 0"
                  class="hidden sm:block flex-1"
                  aria-hidden="true"
                />
                <span
                  v-else
                  :class="[
                    'hidden sm:block flex-1 h-0.5',
                    i <= currentStep ? 'bg-brand-600' : 'bg-neutral-200',
                  ]"
                  aria-hidden="true"
                />

                <span
                  v-if="i < currentStep"
                  class="size-8 rounded-full bg-brand-600 text-white inline-flex items-center justify-center shrink-0"
                >
                  <Icon name="general/check" size="sm" />
                </span>
                <span
                  v-else-if="i === currentStep"
                  class="size-8 rounded-full bg-brand-600 ring-4 ring-brand-100 inline-flex items-center justify-center shrink-0"
                >
                  <span class="size-2.5 rounded-full bg-white" aria-hidden="true" />
                </span>
                <span
                  v-else
                  class="size-8 rounded-full bg-white border-2 border-neutral-200 inline-flex items-center justify-center shrink-0"
                >
                  <span class="size-2.5 rounded-full bg-neutral-300" aria-hidden="true" />
                </span>

                <span
                  v-if="i === steps.length - 1"
                  class="hidden sm:block flex-1"
                  aria-hidden="true"
                />
                <span
                  v-else
                  :class="[
                    'hidden sm:block flex-1 h-0.5',
                    i < currentStep ? 'bg-brand-600' : 'bg-neutral-200',
                  ]"
                  aria-hidden="true"
                />
              </span>

              <span class="px-2 flex flex-col gap-0.5">
                <span
                  :class="[
                    'text-sm font-semibold group-hover:text-brand-700',
                    i === currentStep ? 'text-brand-700' : 'text-neutral-700',
                  ]"
                >
                  {{ step.title }}
                </span>
                <span
                  :class="[
                    'text-sm',
                    i === currentStep ? 'text-brand-600' : 'text-neutral-600',
                  ]"
                >
                  {{ step.description }}
                </span>
              </span>
            </button>
          </li>
        </ol>
      </nav>
    </div>

    <div class="flex items-center justify-between text-xs text-neutral-600">
      <span role="status" aria-live="polite">{{ statusText }}</span>
    </div>
  </div>
</template>
