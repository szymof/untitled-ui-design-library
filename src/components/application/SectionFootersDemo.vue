<script setup lang="ts">
import { ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

type TimeframePeriod = "12 months" | "30 days" | "7 days" | "Custom";

const periods: Array<{ id: TimeframePeriod; label: string; hasIcon?: boolean }> = [
  { id: "12 months", label: "12 months" },
  { id: "30 days", label: "30 days" },
  { id: "7 days", label: "7 days" },
  { id: "Custom", label: "Custom", hasIcon: true },
];

const showButtonGroup = ref(true);
const cardPadded = ref(true);
const selectedPeriod = ref<TimeframePeriod>("12 months");
const statusMessage = ref("Showing metrics for: 12 months");

function selectPeriod(period: TimeframePeriod) {
  selectedPeriod.value = period;
  statusMessage.value = `Showing metrics for: ${period}`;
}

function triggerAction(actionMessage: string) {
  const timestamp = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  statusMessage.value = `${actionMessage} at ${timestamp}`;
}
</script>

<template>
  <div class="bg-neutral-50 rounded-xl border border-neutral-200 p-4 sm:p-6 flex flex-col gap-6 min-w-0">
    <div class="flex flex-wrap items-center gap-6">
      <label
        class="inline-flex items-center gap-2 text-sm font-medium text-neutral-700 cursor-pointer select-none"
      >
        <input v-model="showButtonGroup" type="checkbox" class="checkbox-input checkbox-sm" />
        <span>Show button group</span>
      </label>
      <label
        class="inline-flex items-center gap-2 text-sm font-medium text-neutral-700 cursor-pointer select-none"
      >
        <input v-model="cardPadded" type="checkbox" class="checkbox-input checkbox-sm" />
        <span>Card-padded</span>
      </label>
    </div>

    <div
      class="bg-white overflow-hidden min-w-0"
      :class="cardPadded ? 'rounded-xl border border-neutral-200 shadow-xs' : ''"
    >
      <div class="px-6 py-5 flex items-center justify-between gap-4 min-w-0">
        <div class="flex flex-col gap-0.5 min-w-0">
          <h3 class="text-base font-semibold text-neutral-900">Usage &amp; billing summary</h3>
          <p class="text-sm text-neutral-600" role="status" aria-live="polite">
            {{ statusMessage }}
          </p>
        </div>
      </div>

      <footer class="flex flex-col gap-4 min-w-0" :class="cardPadded ? 'pb-4' : ''">
        <div class="h-px bg-neutral-200" aria-hidden="true" />
        <div
          class="flex flex-wrap items-center justify-between gap-4 min-w-0"
          :class="cardPadded ? 'px-6' : ''"
        >
          <div class="flex flex-wrap items-center gap-4 min-w-0">
            <div
              v-if="showButtonGroup"
              class="btn-group btn-group-sm flex-wrap max-w-full"
              role="group"
              aria-label="Timeframe"
            >
              <button
                v-for="period in periods"
                :key="period.id"
                type="button"
                class="btn-group-item"
                :class="{ 'is-active': selectedPeriod === period.id }"
                :aria-pressed="selectedPeriod === period.id ? 'true' : 'false'"
                @click="selectPeriod(period.id)"
              >
                <Icon
                  v-if="period.hasIcon"
                  name="general/plus"
                  size="sm"
                  class="text-neutral-400"
                />
                <span>{{ period.label }}</span>
              </button>
            </div>

            <button
              type="button"
              class="btn btn-link-sm btn-link-gray"
              @click="triggerAction('Opened documentation')"
            >
              Learn more
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <button
              type="button"
              class="btn btn-sm btn-secondary"
              @click="triggerAction('Changes discarded')"
            >
              Cancel
            </button>
            <button
              type="button"
              class="btn btn-sm btn-primary"
              @click="triggerAction('Settings saved')"
            >
              Save changes
            </button>
          </div>
        </div>
      </footer>
    </div>
  </div>
</template>
