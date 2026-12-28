<script setup lang="ts">
import { ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

interface UploadItem {
  id: string;
  name: string;
  size: string;
  progress: number;
  complete: boolean;
}

const files = ref<UploadItem[]>([
  { id: "1", name: "Tech design requirements.pdf", size: "200 KB", progress: 100, complete: true },
  { id: "2", name: "Dashboard prototype recording.mp4", size: "16 MB", progress: 40, complete: false },
]);
const dragging = ref(false);
const fileInput = ref<HTMLInputElement | null>(null);

function addFiles(list: FileList | null) {
  if (!list) return;
  Array.from(list).forEach((f) => {
    files.value.push({
      id: `${Date.now()}-${f.name}`,
      name: f.name,
      size: `${Math.max(1, Math.round(f.size / 1024))} KB`,
      progress: 100,
      complete: true,
    });
  });
}

function onDrop(e: DragEvent) {
  dragging.value = false;
  addFiles(e.dataTransfer?.files ?? null);
}

function removeFile(id: string) {
  files.value = files.value.filter((f) => f.id !== id);
}

function fileExt(name: string) {
  return (name.split(".").pop() || "FILE").toUpperCase().slice(0, 4);
}

function fileBadgeColor(name: string) {
  const ext = fileExt(name);
  if (ext === "PDF") return "#dc2626";
  if (ext === "MP4" || ext === "MOV") return "#2563eb";
  if (ext === "PNG" || ext === "JPG" || ext === "SVG") return "#7f56d9";
  return "#535862";
}
</script>

<template>
  <div class="w-full max-w-lg space-y-4">
    <div
      :class="['file-dropzone', dragging && 'border-brand-600 bg-brand-50/40']"
      @dragover.prevent="dragging = true"
      @dragleave="dragging = false"
      @drop.prevent="onDrop"
    >
      <div class="file-dropzone-icon">
        <Icon name="general/upload-cloud-02" size="md" class="text-neutral-700" />
      </div>
      <div class="mt-3 text-center">
        <button
          type="button"
          class="btn-link-color body-sm font-semibold rounded cursor-pointer"
          @click="fileInput?.click()"
        >
          Click to upload
        </button>
        <span class="body-sm text-neutral-600"> or drag and drop</span>
        <p class="mt-1 body-xs text-neutral-500">SVG, PNG, JPG or GIF (max. 800×400px)</p>
      </div>
      <input
        ref="fileInput"
        type="file"
        multiple
        class="sr-only"
        aria-label="Wybierz pliki do przesłania"
        @change="addFiles(($event.target as HTMLInputElement).files)"
      />
    </div>

    <ul v-if="files.length > 0" class="space-y-3">
      <li v-for="file in files" :key="file.id" :class="['file-upload-card', file.complete && 'is-complete']">
        <div class="flex items-start gap-3 w-full">
          <svg viewBox="0 0 40 40" class="size-10 shrink-0" aria-hidden="true">
            <path d="M9 3.5h15.5L33 12v24.5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-31a2 2 0 0 1 2-2Z" fill="#ffffff" stroke="#d5d7da" stroke-width="1.5" />
            <path d="M24.5 3.5V10a2 2 0 0 0 2 2H33" fill="none" stroke="#d5d7da" stroke-width="1.5" />
            <rect x="1" y="18" width="28" height="14" rx="2" :fill="fileBadgeColor(file.name)" />
            <text x="15" y="28" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="700" font-family="Inter, sans-serif">{{ fileExt(file.name) }}</text>
          </svg>
          <div class="min-w-0 flex-1">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <div class="truncate body-sm font-medium text-neutral-900">{{ file.name }}</div>
                <div class="mt-0.5 flex items-center gap-2 body-xs text-neutral-600">
                  <span>{{ file.size }}</span>
                  <span>•</span>
                  <span v-if="file.complete" class="inline-flex items-center gap-1 text-success-600 font-medium">
                    <Icon name="general/check-circle" size="xs" />
                    Complete
                  </span>
                  <span v-else class="inline-flex items-center gap-1 text-neutral-500 font-medium">
                    <Icon name="general/upload-cloud-02" size="xs" class="text-neutral-400" />
                    Uploading...
                  </span>
                </div>
              </div>
              <button
                type="button"
                class="btn-close-x btn-close-x-sm"
                :aria-label="`Usuń ${file.name}`"
                @click="removeFile(file.id)"
              >
                <Icon name="general/trash-01" size="xs" />
              </button>
            </div>
            <div class="mt-2 flex items-center gap-3">
              <progress class="file-upload-progress flex-1" :value="file.progress" max="100" />
              <span class="body-xs font-medium text-neutral-700 tabular-nums">{{ file.progress }}%</span>
            </div>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>
