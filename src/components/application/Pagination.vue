<script setup lang="ts">
import { computed, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export interface Props {
  totalPages?: number;
  initialPage?: number;
  variant?: "card" | "minimal" | "button-group";
  shape?: "square" | "circle";
}

const props = withDefaults(defineProps<Props>(), {
  totalPages: 10,
  initialPage: 1,
  variant: "card",
  shape: "square",
});

const emit = defineEmits<{
  change: [page: number];
}>();

const currentPage = ref(props.initialPage);

const visiblePages = computed<(number | "...")[]>(() => {
  if (props.totalPages <= 7) {
    return Array.from({ length: props.totalPages }, (_, i) => i + 1);
  }
  const p = currentPage.value;
  if (p <= 3) return [1, 2, 3, "...", props.totalPages - 1, props.totalPages];
  if (p >= props.totalPages - 2) {
    return [1, 2, "...", props.totalPages - 2, props.totalPages - 1, props.totalPages];
  }
  return [1, "...", p - 1, p, p + 1, "...", props.totalPages];
});

function goTo(page: number) {
  if (page < 1 || page > props.totalPages) return;
  currentPage.value = page;
  emit("change", page);
}
</script>

<template>
  <nav aria-label="Paginacja" class="w-full">
    <div
      v-if="variant === 'minimal'"
      class="flex items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-white px-6 py-3"
    >
      <span class="body-sm font-medium text-neutral-700">
        Page {{ currentPage }} of {{ totalPages }}
      </span>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="btn btn-sm btn-secondary"
          :disabled="currentPage <= 1"
          @click="goTo(currentPage - 1)"
        >
          Previous
        </button>
        <button
          type="button"
          class="btn btn-sm btn-secondary"
          :disabled="currentPage >= totalPages"
          @click="goTo(currentPage + 1)"
        >
          Next
        </button>
      </div>
    </div>

    <div
      v-else-if="variant === 'button-group'"
      class="flex items-center justify-center"
    >
      <div class="btn-group btn-group-sm" role="group" aria-label="Paginacja">
        <button
          type="button"
          class="btn-group-item"
          :disabled="currentPage <= 1"
          @click="goTo(currentPage - 1)"
        >
          <Icon name="arrows/arrows-24" size="sm" />
          <span>Previous</span>
        </button>
        <template v-for="(item, idx) in visiblePages" :key="idx">
          <span v-if="item === '...'" class="btn-group-item pointer-events-none">…</span>
          <button
            v-else
            type="button"
            :aria-current="item === currentPage ? 'page' : undefined"
            :class="['btn-group-item', item === currentPage && 'is-active']"
            @click="goTo(item)"
          >
            {{ item }}
          </button>
        </template>
        <button
          type="button"
          class="btn-group-item"
          :disabled="currentPage >= totalPages"
          @click="goTo(currentPage + 1)"
        >
          <span>Next</span>
          <Icon name="arrows/arrow-right" size="sm" />
        </button>
      </div>
    </div>

    <div
      v-else
      class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white px-6 py-3"
    >
      <button
        type="button"
        class="btn btn-sm btn-secondary"
        :disabled="currentPage <= 1"
        @click="goTo(currentPage - 1)"
      >
        <Icon name="arrows/arrows-24" size="sm" />
        <span>Previous</span>
      </button>

      <div class="flex items-center gap-1">
        <template v-for="(item, idx) in visiblePages" :key="idx">
          <span v-if="item === '...'" class="px-2 body-sm text-neutral-500">…</span>
          <button
            v-else
            type="button"
            :aria-current="item === currentPage ? 'page' : undefined"
            :class="[
              'pagination-item',
              shape === 'circle' && 'pagination-item-circle',
              item === currentPage && 'is-active',
            ]"
            @click="goTo(item)"
          >
            {{ item }}
          </button>
        </template>
      </div>

      <button
        type="button"
        class="btn btn-sm btn-secondary"
        :disabled="currentPage >= totalPages"
        @click="goTo(currentPage + 1)"
      >
        <span>Next</span>
        <Icon name="arrows/arrow-right" size="sm" />
      </button>
    </div>
  </nav>
</template>
