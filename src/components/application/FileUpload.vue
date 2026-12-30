<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId } from "vue";
import Icon from "@/components/foundations/Icon.vue";
import {
  FILE_UPLOAD_DEFAULT_ITEMS,
  FILE_UPLOAD_SAMPLE_FILES,
  formatUploadProgressLabel,
  getFileTypeMeta,
  type UploadItem,
  type UploadWidth,
} from "@/data/fileUpload";

export interface Props {
  id?: string;
  initialItems?: UploadItem[];
  initialWidth?: UploadWidth;
  showToolbar?: boolean;
  showStatus?: boolean;
  interactive?: boolean;
  helperText?: string;
  queueAriaLabel?: string;
  metaSize?: "xs" | "sm";
  compactMetaGap?: boolean;
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  initialItems: () => FILE_UPLOAD_DEFAULT_ITEMS.map((item) => ({ ...item })),
  initialWidth: "wide",
  showToolbar: true,
  showStatus: true,
  interactive: true,
  helperText: "Any file type (SVG, PNG, PDF, MP4, FIG, etc.)",
  queueAriaLabel: "Uploaded files queue",
  metaSize: "xs",
  compactMetaGap: false,
  class: "",
});

const generatedId = useId();
const inputId = computed(() => props.id ?? `file-upload-input-${generatedId}`);

const items = ref<UploadItem[]>(props.initialItems.map((item) => ({ ...item })));
const width = ref<UploadWidth>(props.initialWidth);
const dragging = ref(false);
const fileInput = ref<HTMLInputElement | null>(null);
const timers = new Map<string, ReturnType<typeof setInterval>>();

let uploadCounter = 10;
let sampleIndex = 0;

function formatQueueCountMessage(count: number): string {
  return `${count} ${count === 1 ? "file" : "files"} in queue.`;
}

const statusMessage = ref(formatQueueCountMessage(items.value.length));

const statusIconSize = computed(() => (props.metaSize === "sm" ? "sm" : "xs"));
const metaRowClass = computed(() => [
  "flex flex-wrap items-center leading-5",
  props.compactMetaGap ? "gap-1.5" : "gap-2",
  props.metaSize === "sm" ? "text-sm" : "text-xs",
]);

function clearItemTimer(itemId: string) {
  const timer = timers.get(itemId);
  if (timer !== undefined) {
    clearInterval(timer);
    timers.delete(itemId);
  }
}

function clearAllTimers() {
  timers.forEach((timer) => clearInterval(timer));
  timers.clear();
}

function startSimulatedUpload(itemId: string) {
  clearItemTimer(itemId);
  const timer = setInterval(() => {
    const target = items.value.find((item) => item.id === itemId);
    if (!target || target.status === "complete") {
      clearItemTimer(itemId);
      return;
    }
    target.progress = Math.min(100, target.progress + 15);
    if (target.progress >= 100) {
      target.status = "complete";
      clearItemTimer(itemId);
      statusMessage.value = `Upload complete: ${target.name}`;
    }
  }, 220);
  timers.set(itemId, timer);
}

function enqueueFiles(incoming: Array<{ name: string; size?: number; sizeBytes?: number }>) {
  if (!props.interactive || incoming.length === 0) return;
  const addedNames: string[] = [];
  for (const file of incoming) {
    uploadCounter += 1;
    const itemId = `fu-${uploadCounter}`;
    items.value.unshift({
      id: itemId,
      name: file.name,
      sizeBytes: Math.max(1024, file.sizeBytes || file.size || 262144),
      progress: 10,
      status: "uploading",
    });
    addedNames.push(file.name);
    startSimulatedUpload(itemId);
  }
  if (addedNames.length > 0) {
    statusMessage.value = `Uploading ${addedNames.join(", ")}...`;
  }
}

function setWidth(nextWidth: UploadWidth) {
  if (!props.interactive) return;
  width.value = nextWidth;
}

function simulateUpload() {
  if (!props.interactive) return;
  const sample = FILE_UPLOAD_SAMPLE_FILES[sampleIndex % FILE_UPLOAD_SAMPLE_FILES.length];
  sampleIndex += 1;
  enqueueFiles([sample]);
}

function removeFile(itemId: string) {
  if (!props.interactive) return;
  const removed = items.value.find((item) => item.id === itemId);
  clearItemTimer(itemId);
  items.value = items.value.filter((item) => item.id !== itemId);
  if (removed) {
    statusMessage.value = `Removed ${removed.name}.`;
  }
}

function clearAll() {
  if (!props.interactive) return;
  clearAllTimers();
  items.value = [];
  statusMessage.value = "Upload queue cleared.";
}

function resetQueue() {
  if (!props.interactive) return;
  clearAllTimers();
  items.value = props.initialItems.map((item) => ({ ...item }));
  width.value = props.initialWidth;
  statusMessage.value = "Reset to default queue.";
}

function onFileChange(e: Event) {
  if (!props.interactive) return;
  const input = e.target as HTMLInputElement | null;
  if (!input?.files?.length) return;
  enqueueFiles(Array.from(input.files));
  input.value = "";
}

function onDragEnter() {
  if (!props.interactive) return;
  dragging.value = true;
}

function onDragOver() {
  if (!props.interactive) return;
  dragging.value = true;
}

function onDragLeave(e: DragEvent) {
  if (!props.interactive) return;
  const dropzoneEl = e.currentTarget as HTMLElement | null;
  if (!dropzoneEl?.contains(e.relatedTarget as Node | null)) {
    dragging.value = false;
  }
}

function onDrop(e: DragEvent) {
  if (!props.interactive) return;
  dragging.value = false;
  const droppedFiles = Array.from(e.dataTransfer?.files || []);
  if (droppedFiles.length > 0) {
    enqueueFiles(droppedFiles);
  }
}

onBeforeUnmount(() => {
  clearAllTimers();
});
</script>

<template>
  <div
    :data-width="width"
    :class="[
      showToolbar
        ? 'bg-neutral-50 rounded-xl px-4 py-5 sm:px-6 sm:py-6 border border-neutral-200/80 flex flex-col gap-6 min-w-0'
        : ['w-full flex flex-col gap-4 min-w-0', width === 'compact' ? 'max-w-80' : 'max-w-[512px]'],
      props.class,
    ]"
  >
    <div
      v-if="showToolbar"
      class="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4"
    >
      <div class="flex flex-wrap items-center gap-3">
        <span class="text-xs font-semibold uppercase tracking-wider text-neutral-500">
          Working example
        </span>
        <div class="btn-group btn-group-sm" role="group" aria-label="Uploader width">
          <button
            type="button"
            :class="['btn-group-item', width === 'wide' && 'is-active']"
            :aria-pressed="width === 'wide' ? 'true' : 'false'"
            @click="setWidth('wide')"
          >
            Wide (512px)
          </button>
          <button
            type="button"
            :class="['btn-group-item', width === 'compact' && 'is-active']"
            :aria-pressed="width === 'compact' ? 'true' : 'false'"
            @click="setWidth('compact')"
          >
            Compact (320px)
          </button>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button type="button" class="btn btn-sm btn-secondary" @click="simulateUpload">
          <Icon name="general/upload-cloud-02" size="sm" />
          <span>Simulate upload</span>
        </button>
        <button type="button" class="btn btn-sm btn-tertiary" @click="clearAll">
          Clear all
        </button>
        <button type="button" class="btn btn-sm btn-tertiary" @click="resetQueue">
          Reset
        </button>
      </div>
    </div>

    <div
      :class="[
        showToolbar
          ? [
              'w-full flex flex-col gap-4 transition-[max-width] duration-200 min-w-0',
              width === 'compact' ? 'max-w-80' : 'max-w-[512px]',
            ]
          : 'contents',
      ]"
    >
      <div
        :class="['file-dropzone', dragging && 'is-dragover']"
        @dragenter.prevent="onDragEnter"
        @dragover.prevent="onDragOver"
        @dragleave="onDragLeave"
        @drop.prevent="onDrop"
      >
        <input
          :id="inputId"
          ref="fileInput"
          type="file"
          multiple
          class="sr-only"
          :disabled="!interactive"
          @change="onFileChange"
        />
        <div class="file-dropzone-icon" aria-hidden="true">
          <Icon name="general/upload-cloud-02" size="md" class="text-neutral-700" />
        </div>
        <div class="flex flex-col items-center gap-1">
          <p class="text-sm leading-5 text-neutral-600">
            <label
              :for="inputId"
              :class="[
                'font-semibold text-brand-700',
                interactive
                  ? 'cursor-pointer hover:text-brand-800 focus-within:underline'
                  : 'cursor-default',
              ]"
            >
              Click to upload
            </label>
            {{ " " }}<span>or drag and drop</span>
          </p>
          <p class="text-xs leading-4 text-neutral-600">{{ helperText }}</p>
        </div>
      </div>

      <ul
        v-if="items.length > 0"
        class="flex flex-col gap-3"
        :aria-label="queueAriaLabel"
      >
        <li
          v-for="item in items"
          :key="item.id"
          :class="['file-upload-card', item.status === 'complete' && 'is-complete']"
        >
          <svg viewBox="0 0 40 40" class="size-10 shrink-0" aria-hidden="true">
            <path
              d="M9 3.5h15.5L33 12v24.5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-31a2 2 0 0 1 2-2Z"
              fill="#ffffff"
              stroke="#d5d7da"
              stroke-width="1.5"
            />
            <path
              d="M24.5 3.5V10a2 2 0 0 0 2 2H33"
              fill="none"
              stroke="#d5d7da"
              stroke-width="1.5"
            />
            <rect
              x="1"
              y="18"
              :width="getFileTypeMeta(item.name).badgeWidth"
              height="14"
              rx="2"
              :fill="getFileTypeMeta(item.name).color"
            />
            <text
              :x="getFileTypeMeta(item.name).textX"
              y="28"
              text-anchor="middle"
              fill="#ffffff"
              :font-size="getFileTypeMeta(item.name).fontSize"
              font-weight="700"
              font-family="Inter, sans-serif"
            >
              {{ getFileTypeMeta(item.name).label }}
            </text>
          </svg>

          <div class="min-w-0 flex-1 flex flex-col gap-1.5">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0 flex flex-col gap-0.5">
                <p class="text-sm font-medium text-neutral-700 leading-5 truncate">
                  {{ item.name }}
                </p>
                <div :class="metaRowClass">
                  <span class="text-neutral-600">
                    {{ formatUploadProgressLabel(item.sizeBytes, item.progress) }}
                  </span>
                  <span class="h-3 w-px bg-neutral-300" aria-hidden="true"></span>
                  <span
                    v-if="item.status === 'complete'"
                    class="inline-flex items-center gap-1 font-medium text-success-600"
                  >
                    <Icon name="general/check-circle" :size="statusIconSize" />
                    <span>Complete</span>
                  </span>
                  <span
                    v-else
                    class="inline-flex items-center gap-1 font-medium text-neutral-500"
                  >
                    <Icon
                      name="general/upload-cloud-02"
                      :size="statusIconSize"
                      class="text-neutral-400"
                    />
                    <span>Uploading...</span>
                  </span>
                </div>
              </div>

              <button
                type="button"
                class="btn-close-x btn-close-x-sm text-neutral-400 hover:text-neutral-600 shrink-0"
                :aria-label="`Remove ${item.name}`"
                @click="removeFile(item.id)"
              >
                <Icon name="general/trash-01" size="sm" />
              </button>
            </div>

            <div class="flex items-center gap-3">
              <progress
                class="file-upload-progress flex-1"
                :value="item.progress"
                max="100"
                :aria-label="`${item.name} upload progress`"
              />
              <span class="text-sm font-medium text-neutral-700 leading-5 tabular-nums">
                {{ item.progress }}%
              </span>
            </div>
          </div>
        </li>
      </ul>

      <p
        v-if="showStatus"
        class="text-xs text-neutral-500"
        role="status"
        aria-live="polite"
      >
        {{ statusMessage }}
      </p>
    </div>
  </div>
</template>
