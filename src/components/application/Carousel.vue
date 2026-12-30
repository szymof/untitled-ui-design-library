<script lang="ts">
export interface CarouselSlide {
  src: string;
  title: string;
  alt?: string;
}

const DEFAULT_SLIDES: CarouselSlide[] = [
  { src: "/assets/blog-sections/cover-1.svg", title: "Design Systems", alt: "Design Systems slide" },
  {
    src: "/assets/blog-sections/cover-2.svg",
    title: "Component Architecture",
    alt: "Component Architecture slide",
  },
  {
    src: "/assets/blog-sections/cover-3.svg",
    title: "Accessibility Tokens",
    alt: "Accessibility Tokens slide",
  },
];
</script>

<script setup lang="ts">
import { computed, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export interface Props {
  slides?: CarouselSlide[];
  initialSlide?: number;
  initialIndicator?: "dot" | "line";
  ariaLabel?: string;
}

const props = withDefaults(defineProps<Props>(), {
  slides: () => DEFAULT_SLIDES,
  initialSlide: 0,
  initialIndicator: "dot",
  ariaLabel: "Featured showcase slides",
});

const safeSlides = computed(() => (props.slides.length > 0 ? props.slides : DEFAULT_SLIDES));

function normalizeIndex(index: number): number {
  const len = safeSlides.value.length;
  return ((index % len) + len) % len;
}

const currentIndex = ref(normalizeIndex(props.initialSlide));
const indicatorStyle = ref<"dot" | "line">(props.initialIndicator);

const currentSlide = computed(() => safeSlides.value[currentIndex.value]);
const statusText = computed(
  () => `Slide ${currentIndex.value + 1} of ${safeSlides.value.length} · ${currentSlide.value.title}`
);

function goTo(index: number) {
  currentIndex.value = normalizeIndex(index);
}

function prevSlide() {
  goTo(currentIndex.value - 1);
}

function nextSlide() {
  goTo(currentIndex.value + 1);
}

function setIndicator(style: "dot" | "line") {
  indicatorStyle.value = style;
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    prevSlide();
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    nextSlide();
  } else if (e.key === "Home") {
    e.preventDefault();
    goTo(0);
  } else if (e.key === "End") {
    e.preventDefault();
    goTo(safeSlides.value.length - 1);
  }
}
</script>

<template>
  <div class="p-4 sm:p-6 rounded-xl border border-neutral-200 bg-neutral-50 flex flex-col gap-5 min-w-0">
    <div class="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
      <div class="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          :class="[
            'btn btn-sm whitespace-nowrap',
            indicatorStyle === 'dot' ? 'btn-primary' : 'btn-secondary',
          ]"
          :aria-pressed="indicatorStyle === 'dot' ? 'true' : 'false'"
          @click="setIndicator('dot')"
        >
          Dot indicator
        </button>
        <button
          type="button"
          :class="[
            'btn btn-sm whitespace-nowrap',
            indicatorStyle === 'line' ? 'btn-primary' : 'btn-secondary',
          ]"
          :aria-pressed="indicatorStyle === 'line' ? 'true' : 'false'"
          @click="setIndicator('line')"
        >
          Line indicator
        </button>
      </div>

      <span role="status" aria-live="polite" class="text-xs font-medium text-neutral-600">
        {{ statusText }}
      </span>
    </div>

    <div
      tabindex="0"
      aria-roledescription="carousel"
      :aria-label="ariaLabel"
      class="relative h-64 sm:h-96 rounded-xl overflow-hidden border border-neutral-200 bg-white focus-visible:outline-none focus-visible:focus-ring"
      @keydown="onKeydown"
    >
      <img
        :src="currentSlide.src"
        :alt="currentSlide.alt || `${currentSlide.title} slide`"
        class="w-full h-full object-cover"
      />

      <button
        type="button"
        aria-label="Previous slide"
        class="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 size-10 rounded-full bg-white/90 backdrop-blur-xs shadow-sm inline-flex items-center justify-center text-neutral-700 hover:bg-white focus-visible:outline-none focus-visible:focus-ring cursor-pointer transition"
        @click="prevSlide"
      >
        <Icon name="arrows/arrows-52" size="md" />
      </button>

      <button
        type="button"
        aria-label="Next slide"
        class="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 size-10 rounded-full bg-white/90 backdrop-blur-xs shadow-sm inline-flex items-center justify-center text-neutral-700 hover:bg-white focus-visible:outline-none focus-visible:focus-ring cursor-pointer transition"
        @click="nextSlide"
      >
        <Icon name="arrows/chevron-right" size="md" />
      </button>

      <div
        class="absolute bottom-4 left-1/2 -translate-x-1/2 p-2.5 bg-white/90 rounded-2xl backdrop-blur-xs inline-flex items-center gap-3"
      >
        <button
          v-for="(slide, idx) in safeSlides"
          :key="`${slide.title}-${idx}`"
          type="button"
          :aria-label="`Go to slide ${idx + 1}: ${slide.title}`"
          :aria-current="idx === currentIndex ? 'true' : 'false'"
          :class="[
            'rounded-full transition cursor-pointer focus-visible:outline-none focus-visible:focus-ring',
            indicatorStyle === 'line' ? 'h-1.5 w-10' : 'size-2.5',
            idx === currentIndex ? 'bg-brand-700' : 'bg-neutral-300 hover:bg-neutral-400',
          ]"
          @click="goTo(idx)"
        />
      </div>
    </div>
  </div>
</template>
