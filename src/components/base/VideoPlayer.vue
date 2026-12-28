<script setup lang="ts">
import { computed, ref } from "vue";

export interface Props {
  title?: string;
  src?: string;
  poster?: string;
  duration?: number;
  size?: "sm" | "md" | "lg";
}

const props = withDefaults(defineProps<Props>(), {
  title: "Product walkthrough",
  duration: 165,
  size: "md",
});

const rootRef = ref<HTMLElement | null>(null);
const videoRef = ref<HTMLVideoElement | null>(null);
const playing = ref(false);
const muted = ref(false);
const currentTime = ref(42);
const totalDuration = ref(props.duration);
const speed = ref<1 | 1.5 | 2>(1);

const progressPct = computed(() =>
  totalDuration.value > 0 ? Math.min(100, Math.max(0, (currentTime.value / totalDuration.value) * 100)) : 0
);

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function togglePlay() {
  playing.value = !playing.value;
  if (videoRef.value) {
    if (playing.value) {
      videoRef.value.play().catch(() => {});
    } else {
      videoRef.value.pause();
    }
  }
}

function toggleMute() {
  muted.value = !muted.value;
  if (videoRef.value) {
    videoRef.value.muted = muted.value;
  }
}

function cycleSpeed() {
  speed.value = speed.value === 1 ? 1.5 : speed.value === 1.5 ? 2 : 1;
  if (videoRef.value) {
    videoRef.value.playbackRate = speed.value;
  }
}

function seek(e: MouseEvent) {
  const target = e.currentTarget as HTMLElement;
  const rect = target.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  const nextTime = Math.round(ratio * totalDuration.value);
  currentTime.value = nextTime;
  if (videoRef.value) {
    videoRef.value.currentTime = nextTime;
  }
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    rootRef.value?.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

function onTimeUpdate() {
  if (videoRef.value) {
    currentTime.value = Math.floor(videoRef.value.currentTime);
  }
}

function onLoadedMetadata() {
  if (videoRef.value && Number.isFinite(videoRef.value.duration) && videoRef.value.duration > 0) {
    totalDuration.value = Math.floor(videoRef.value.duration);
  }
}
</script>

<template>
  <div
    ref="rootRef"
    :class="['video-player', size === 'sm' ? 'max-w-md' : size === 'lg' ? 'max-w-4xl' : 'w-full']"
  >
    <video
      v-if="src"
      ref="videoRef"
      :src="src"
      :poster="poster"
      class="video-player-img"
      playsinline
      @timeupdate="onTimeUpdate"
      @loadedmetadata="onLoadedMetadata"
      @click="togglePlay"
    />
    <div v-else class="flex h-full w-full items-center justify-center bg-linear-to-br from-neutral-800 to-neutral-950 p-6">
      <div class="text-center space-y-2 pb-10">
        <span class="badge badge-sm badge-pill badge-brand">
          {{ playing ? "Odtwarzanie" : "Wstrzymano" }}
        </span>
        <div class="body-md font-semibold text-white">{{ title }}</div>
      </div>
    </div>

    <button
      type="button"
      :class="['video-overlay-play', size === 'sm' ? 'size-12' : size === 'lg' ? 'size-20' : 'size-16']"
      :aria-label="playing ? 'Wstrzymaj wideo' : 'Odtwórz wideo'"
      @click="togglePlay"
    >
      <svg v-if="!playing" class="size-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M8 5.14v14l11-7-11-7z" />
      </svg>
      <svg v-else class="size-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6 5h4v14H6V5zm8 0h4v14h-4V5z" />
      </svg>
    </button>

    <div class="video-controls">
      <button
        type="button"
        class="video-ctrl-btn"
        :aria-label="playing ? 'Wstrzymaj' : 'Odtwórz'"
        @click="togglePlay"
      >
        <svg v-if="!playing" class="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M8 5.14v14l11-7-11-7z" />
        </svg>
        <svg v-else class="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6 5h4v14H6V5zm8 0h4v14h-4V5z" />
        </svg>
      </button>

      <span class="body-xs tabular-nums text-neutral-300">{{ formatTime(currentTime) }}</span>

      <div
        role="slider"
        tabindex="0"
        aria-label="Postęp wideo"
        :aria-valuenow="currentTime"
        :aria-valuemin="0"
        :aria-valuemax="totalDuration"
        class="video-scrubber"
        @click="seek"
      >
        <div class="video-scrubber-fill" :style="{ width: `${progressPct}%` }" />
      </div>

      <span class="body-xs tabular-nums text-neutral-300">{{ formatTime(totalDuration) }}</span>

      <button
        type="button"
        class="video-ctrl-btn px-2 body-xs font-semibold"
        aria-label="Zmień prędkość odtwarzania"
        @click="cycleSpeed"
      >
        {{ speed }}x
      </button>

      <button
        type="button"
        class="video-ctrl-btn"
        :aria-label="muted ? 'Włącz dźwięk' : 'Wycisz'"
        @click="toggleMute"
      >
        <svg v-if="!muted" class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        </svg>
        <svg v-else class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M23 9l-6 6M17 9l6 6" />
        </svg>
      </button>

      <button
        type="button"
        class="video-ctrl-btn"
        aria-label="Pełny ekran"
        @click="toggleFullscreen"
      >
        <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
        </svg>
      </button>
    </div>
  </div>
</template>
