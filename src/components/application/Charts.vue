<script setup lang="ts">
import LineBarChartDemo from "./LineBarChartDemo.vue";
import ActivityGaugeDemo from "./ActivityGaugeDemo.vue";
import PieChartDemo from "./PieChartDemo.vue";

export interface Props {
  type?: "line-bar" | "gauge" | "pie";
}

withDefaults(defineProps<Props>(), {
  type: "line-bar",
});
</script>

<template>
  <ActivityGaugeDemo v-if="type === 'gauge'" />
  <PieChartDemo v-else-if="type === 'pie'" />
  <LineBarChartDemo v-else />
</template>
