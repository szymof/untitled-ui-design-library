<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export interface Props {
  title?: string;
  src?: string;
  poster?: string;
  duration?: number;
  size?: "sm" | "md" | "lg";
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  title: "Product walkthrough",
  duration: 504,
  size: "md",
  class: "",
});

const SPEEDS = [1, 1.25, 1.5, 2] as const;
type PlaybackSpeed = (typeof SPEEDS)[number];

const rootRef = ref<HTMLElement | null>(null);
const videoRef = ref<HTMLVideoElement | null>(null);
const scrubberRef = ref<HTMLElement | null>(null);

const playing = ref(false);
const muted = ref(false);
const currentTime = ref(0);
const totalDuration = ref(props.duration > 0 ? props.duration : 10);
const speed = ref<PlaybackSpeed>(1);
const isPip = ref(false);
const isFullscreen = ref(false);
const isScrubbing = ref(false);
const hasVideoMetadata = ref(false);

watch(
  () => props.duration,
  (next) => {
    if (!hasVideoMetadata.value && Number.isFinite(next) && next > 0) {
      totalDuration.value = next;
    }
  }
);

const progressPct = computed(() =>
  totalDuration.value > 0
    ? Math.min(100, Math.max(0, (currentTime.value / totalDuration.value) * 100))
    : 0
);

const remainingTime = computed(() => Math.max(0, totalDuration.value - currentTime.value));

const overlaySizeClasses = computed(() => {
  if (props.size === "sm") return { button: "size-10", icon: "size-5" };
  if (props.size === "lg") return { button: "size-14", icon: "size-7" };
  return { button: "size-12", icon: "size-6" };
});

const scrubberValueText = computed(
  () => `${formatTime(currentTime.value)} of ${formatTime(totalDuration.value)}`
);

function formatTime(sec: number): string {
  const safe = Number.isFinite(sec) && sec > 0 ? Math.floor(sec) : 0;
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function togglePlay() {
  const video = videoRef.value;
  if (video) {
    if (video.paused || video.ended) {
      video.play().catch(() => {
        playing.value = false;
      });
    } else {
      video.pause();
    }
    return;
  }
  playing.value = !playing.value;
}

function toggleMute() {
  muted.value = !muted.value;
  if (videoRef.value) {
    videoRef.value.muted = muted.value;
  }
}

function cycleSpeed() {
  const idx = SPEEDS.indexOf(speed.value);
  const next = SPEEDS[(idx + 1) % SPEEDS.length];
  speed.value = next;
  if (videoRef.value) {
    videoRef.value.playbackRate = next;
  }
}

async function togglePip() {
  const video = videoRef.value;
  if (!video || typeof document === "undefined" || !document.pictureInPictureEnabled) {
    return;
  }
  try {
    if (document.pictureInPictureElement) {
      await document.exitPictureInPicture();
      isPip.value = false;
    } else if (typeof video.requestPictureInPicture === "function") {
      await video.requestPictureInPicture();
      isPip.value = true;
    }
  } catch {
    // Ignore Picture-in-Picture rejections in unsupported environments
  }
}

function toggleFullscreen() {
  if (typeof document === "undefined") return;
  if (!document.fullscreenElement) {
    rootRef.value?.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

function seekToSeconds(nextSec: number) {
  const dur = totalDuration.value;
  const clamped = Math.min(dur, Math.max(0, nextSec));
  currentTime.value = clamped;
  const video = videoRef.value;
  if (video && Number.isFinite(video.duration) && video.duration > 0) {
    video.currentTime = Math.min(video.duration, clamped);
  }
}

function seekFromClientX(clientX: number) {
  const el = scrubberRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0) return;
  const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  seekToSeconds(ratio * totalDuration.value);
}

function onScrubPointerDown(e: PointerEvent) {
  if (e.pointerType === "mouse" && e.button !== 0) return;
  isScrubbing.value = true;
  scrubberRef.value?.setPointerCapture?.(e.pointerId);
  seekFromClientX(e.clientX);
}

function onScrubPointerMove(e: PointerEvent) {
  if (!isScrubbing.value) return;
  seekFromClientX(e.clientX);
}

function onScrubPointerUp(e: PointerEvent) {
  if (!isScrubbing.value) return;
  seekFromClientX(e.clientX);
  isScrubbing.value = false;
  if (scrubberRef.value?.hasPointerCapture?.(e.pointerId)) {
    scrubberRef.value.releasePointerCapture(e.pointerId);
  }
}

function onScrubKeydown(e: KeyboardEvent) {
  const step = e.shiftKey ? 1 : 5;
  if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
    e.preventDefault();
    seekToSeconds(currentTime.value - step);
  } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
    e.preventDefault();
    seekToSeconds(currentTime.value + step);
  } else if (e.key === "Home") {
    e.preventDefault();
    seekToSeconds(0);
  } else if (e.key === "End") {
    e.preventDefault();
    seekToSeconds(totalDuration.value);
  } else if (e.key === "PageUp") {
    e.preventDefault();
    seekToSeconds(currentTime.value + 10);
  } else if (e.key === "PageDown") {
    e.preventDefault();
    seekToSeconds(currentTime.value - 10);
  }
}

function onPlay() {
  playing.value = true;
}

function onPause() {
  playing.value = false;
}

function onEnded() {
  playing.value = false;
  currentTime.value = 0;
  if (videoRef.value) {
    videoRef.value.currentTime = 0;
  }
}

function onTimeUpdate() {
  if (!isScrubbing.value && videoRef.value) {
    currentTime.value = videoRef.value.currentTime || 0;
  }
}

function onLoadedMetadata() {
  const video = videoRef.value;
  if (video && Number.isFinite(video.duration) && video.duration > 0) {
    hasVideoMetadata.value = true;
    totalDuration.value = video.duration;
  }
}

function onVolumeChange() {
  if (videoRef.value) {
    muted.value = videoRef.value.muted;
  }
}

function onRateChange() {
  if (videoRef.value) {
    const rate = videoRef.value.playbackRate as PlaybackSpeed;
    if (SPEEDS.includes(rate)) {
      speed.value = rate;
    }
  }
}

function onFullscreenChange() {
  if (typeof document === "undefined") return;
  isFullscreen.value = document.fullscreenElement === rootRef.value;
}

onMounted(() => {
  const video = videoRef.value;
  if (video && video.readyState >= 1) {
    onLoadedMetadata();
  }
  document.addEventListener("fullscreenchange", onFullscreenChange);
});

onBeforeUnmount(() => {
  document.removeEventListener("fullscreenchange", onFullscreenChange);
});
</script>

<template>
  <div ref="rootRef" :class="['video-player', props.class]">
    <video
      v-if="src"
      ref="videoRef"
      :src="src"
      :poster="poster"
      :aria-label="title"
      class="video-player-img cursor-pointer"
      playsinline
      preload="metadata"
      @play="onPlay"
      @pause="onPause"
      @ended="onEnded"
      @timeupdate="onTimeUpdate"
      @loadedmetadata="onLoadedMetadata"
      @durationchange="onLoadedMetadata"
      @volumechange="onVolumeChange"
      @ratechange="onRateChange"
      @enterpictureinpicture="isPip = true"
      @leavepictureinpicture="isPip = false"
      @click="togglePlay"
    />
    <img
      v-else-if="poster"
      :src="poster"
      :alt="title || 'Video preview'"
      class="video-player-img cursor-pointer"
      @click="togglePlay"
    />
    <div
      v-else
      class="flex h-full w-full cursor-pointer items-start justify-start bg-linear-to-br from-neutral-800 to-neutral-950 p-4 sm:p-5"
      @click="togglePlay"
    >
      <div class="flex flex-wrap items-center gap-2">
        <span class="badge badge-sm badge-pill badge-brand">
          {{ playing ? "Playing" : "Paused" }}
        </span>
        <span class="body-sm font-semibold text-white">{{ title }}</span>
      </div>
    </div>

    <button
      v-show="!playing"
      type="button"
      :class="['video-overlay-play motion-reduce:transition-none', overlaySizeClasses.button]"
      aria-label="Play video"
      @click="togglePlay"
    >
      <svg :class="overlaySizeClasses.icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M6.5 4.5L15.5 10L6.5 15.5V4.5Z" />
      </svg>
    </button>

    <!-- sm controls: Play, Mute, Fullscreen -->
    <div v-if="size === 'sm'" class="video-controls justify-between px-3">
      <div class="flex items-center gap-1">
        <button
          type="button"
          class="video-ctrl-btn shrink-0"
          :aria-label="playing ? 'Pause video' : 'Play video'"
          @click="togglePlay"
        >
          <svg v-if="!playing" class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M6.5 4.5L15.5 10L6.5 15.5V4.5Z" />
          </svg>
          <svg v-else class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <rect x="5.5" y="4.5" width="3" height="11" rx="0.8" />
            <rect x="11.5" y="4.5" width="3" height="11" rx="0.8" />
          </svg>
        </button>

        <button
          type="button"
          class="video-ctrl-btn shrink-0"
          :aria-label="muted ? 'Unmute' : 'Mute'"
          :aria-pressed="muted"
          @click="toggleMute"
        >
          <svg v-if="!muted" class="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M9 5L5.5 8H3V12H5.5L9 15V5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
            <path d="M12.5 7.5C13.3 8.3 13.8 9.1 13.8 10C13.8 10.9 13.3 11.7 12.5 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
          <svg v-else class="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M9 5L5.5 8H3V12H5.5L9 15V5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
            <path d="M12.5 7.5L16.5 12.5M16.5 7.5L12.5 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
        </button>
      </div>

      <button
        type="button"
        class="video-ctrl-btn shrink-0"
        :aria-label="isFullscreen ? 'Exit fullscreen' : 'Fullscreen'"
        :aria-pressed="isFullscreen"
        @click="toggleFullscreen"
      >
        <Icon name="arrows/arrows-68" size="sm" />
      </button>
    </div>

    <!-- md & lg controls -->
    <div
      v-else
      :class="[
        'video-controls',
        size === 'lg' ? 'gap-1 px-2.5 sm:gap-3 sm:px-4' : 'gap-2 px-3 sm:gap-3 sm:px-4',
      ]"
    >
      <button
        type="button"
        class="video-ctrl-btn shrink-0"
        :aria-label="playing ? 'Pause video' : 'Play video'"
        @click="togglePlay"
      >
        <svg v-if="!playing" class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M6.5 4.5L15.5 10L6.5 15.5V4.5Z" />
        </svg>
        <svg v-else class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <rect x="5.5" y="4.5" width="3" height="11" rx="0.8" />
          <rect x="11.5" y="4.5" width="3" height="11" rx="0.8" />
        </svg>
      </button>

      <button
        type="button"
        class="video-ctrl-btn shrink-0"
        :aria-label="muted ? 'Unmute' : 'Mute'"
        :aria-pressed="muted"
        @click="toggleMute"
      >
        <svg v-if="!muted" class="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M9 5L5.5 8H3V12H5.5L9 15V5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
          <path d="M12.5 7.5C13.3 8.3 13.8 9.1 13.8 10C13.8 10.9 13.3 11.7 12.5 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
        <svg v-else class="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M9 5L5.5 8H3V12H5.5L9 15V5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
          <path d="M12.5 7.5L16.5 12.5M16.5 7.5L12.5 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
      </button>

      <span class="shrink-0 text-[11px] font-medium tabular-nums whitespace-nowrap sm:text-xs">
        {{ formatTime(currentTime) }}
      </span>

      <div
        ref="scrubberRef"
        role="slider"
        tabindex="0"
        aria-label="Seek video timeline"
        :aria-valuemin="0"
        :aria-valuemax="Math.round(totalDuration)"
        :aria-valuenow="Math.round(currentTime)"
        :aria-valuetext="scrubberValueText"
        class="video-scrubber min-w-6 cursor-pointer touch-none before:absolute before:-inset-y-2 before:inset-x-0 before:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900"
        @pointerdown="onScrubPointerDown"
        @pointermove="onScrubPointerMove"
        @pointerup="onScrubPointerUp"
        @pointercancel="onScrubPointerUp"
        @keydown="onScrubKeydown"
      >
        <div class="video-scrubber-fill" :style="{ width: `${progressPct}%` }" />
      </div>

      <span class="shrink-0 text-[11px] font-medium tabular-nums whitespace-nowrap sm:text-xs">
        -{{ formatTime(remainingTime) }}
      </span>

      <button
        v-if="size === 'lg'"
        type="button"
        class="video-ctrl-btn shrink-0 px-1 text-[11px] font-semibold tabular-nums whitespace-nowrap sm:px-1.5 sm:text-xs"
        :aria-label="`Playback speed ${speed}x`"
        @click="cycleSpeed"
      >
        {{ speed }}x
      </button>

      <button
        v-if="size === 'lg'"
        type="button"
        class="video-ctrl-btn shrink-0"
        :aria-label="isPip ? 'Exit picture in picture' : 'Picture in picture'"
        :aria-pressed="isPip"
        @click="togglePip"
      >
        <svg class="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="2.5" y="4" width="15" height="12" rx="2" stroke="currentColor" stroke-width="1.5" />
          <rect x="10" y="9.5" width="5.5" height="4" rx="1" fill="currentColor" />
        </svg>
      </button>

      <button
        type="button"
        class="video-ctrl-btn shrink-0"
        :aria-label="isFullscreen ? 'Exit fullscreen' : 'Fullscreen'"
        :aria-pressed="isFullscreen"
        @click="toggleFullscreen"
      >
        <Icon name="arrows/arrows-68" size="sm" />
      </button>
    </div>
  </div>
</template>
