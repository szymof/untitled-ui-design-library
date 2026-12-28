<script setup lang="ts">
import { computed, ref, watchEffect } from "vue";

export interface Props {
  name: string;
  source?: "foundations" | "misc";
  size?: "xs" | "sm" | "md" | "lg" | "xl" | number;
  label?: string;
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  source: "foundations",
  size: "md",
  class: "",
});

const iconLoaders = import.meta.glob("/foundations/icons/**/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const miscLoaders = import.meta.glob("/foundations/misc-icons/**/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const sizeClasses: Record<string, string> = {
  xs: "size-3.5",
  sm: "size-4",
  md: "size-5",
  lg: "size-6",
  xl: "size-8",
};

const resolvedSizeClass = computed(() =>
  typeof props.size === "number" ? "" : (sizeClasses[props.size] ?? "size-5")
);

const inlineStyle = computed(() =>
  typeof props.size === "number" ? { width: `${props.size}px`, height: `${props.size}px` } : undefined
);

const svgContent = ref<string>("");
const viewBox = ref<string>("0 0 24 24");

watchEffect(() => {
  const clean = props.name.replace(/^\/+/, "").replace(/\.svg$/i, "");
  const isMisc = props.source === "misc";
  const key = isMisc ? `/foundations/misc-icons/${clean}.svg` : `/foundations/icons/${clean}.svg`;
  const raw = isMisc ? miscLoaders[key] : iconLoaders[key];
  if (!raw) {
    svgContent.value = "";
    viewBox.value = "0 0 24 24";
    return;
  }
  const vbMatch = raw.match(/viewBox=["']([^"']+)["']/i);
  viewBox.value = vbMatch ? vbMatch[1] : "0 0 24 24";
  const inner = raw
    .replace(/^[\s\S]*?<svg\b[^>]*>/i, "")
    .replace(/<\/svg>\s*$/i, "");
  svgContent.value = inner;
});
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :viewBox="viewBox"
    fill="none"
    :class="['inline-block shrink-0', resolvedSizeClass, props.class]"
    :style="inlineStyle"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
    v-html="svgContent"
  />
</template>
