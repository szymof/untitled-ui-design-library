<script setup lang="ts">
import { computed, nextTick, ref, useId } from "vue";
import Icon from "@/components/foundations/Icon.vue";

type EmptyStateStyle = "modern" | "rings" | "folder";
type EmptyStateSize = "sm" | "md" | "lg";
type ProjectStatus = "Active" | "In review" | "Archived";

interface ProjectItem {
  id: number;
  name: string;
  updated: string;
  status: ProjectStatus;
}

const DEFAULT_QUERY = "Landing page design";
const DEFAULT_PROJECTS: ProjectItem[] = [
  { id: 1, name: "Design system v4", updated: "Updated 2 hours ago", status: "Active" },
  { id: 2, name: "Mobile app redesign", updated: "Updated yesterday", status: "In review" },
  { id: 3, name: "Marketing dashboard", updated: "Updated 3 days ago", status: "Active" },
  { id: 4, name: "Customer portal UI", updated: "Updated last week", status: "Archived" },
];

const STYLE_OPTIONS: { value: EmptyStateStyle; label: string }[] = [
  { value: "modern", label: "Modern" },
  { value: "rings", label: "Concentric rings" },
  { value: "folder", label: "Folder" },
];

const SIZE_OPTIONS: EmptyStateSize[] = ["sm", "md", "lg"];

const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
const ringsGradId = `empty-rings-fade-demo-${uid}`;
const folderBackGradId = `empty-folder-back-demo-${uid}`;
const folderFrontGradId = `empty-folder-front-demo-${uid}`;

const searchInputRef = ref<HTMLInputElement | null>(null);
const projects = ref<ProjectItem[]>(DEFAULT_PROJECTS.map((p) => ({ ...p })));
const nextProjectId = ref(DEFAULT_PROJECTS.length + 1);
const searchQuery = ref(DEFAULT_QUERY);
const activeStyle = ref<EmptyStateStyle>("modern");
const activeSize = ref<EmptyStateSize>("md");

const trimmedQuery = computed(() => searchQuery.value.trim());

const filteredProjects = computed(() => {
  const q = trimmedQuery.value.toLowerCase();
  if (!q) return projects.value;
  return projects.value.filter((project) => project.name.toLowerCase().includes(q));
});

const statusMessage = computed(() => {
  const total = projects.value.length;
  const shown = filteredProjects.value.length;
  if (shown > 0) {
    return trimmedQuery.value
      ? `Showing ${shown} of ${total} projects for query “${trimmedQuery.value}”.`
      : `Showing all ${total} projects.`;
  }
  return trimmedQuery.value
    ? `Showing 0 of ${total} projects for query “${trimmedQuery.value}”.`
    : "No projects yet. Create a new project to get started.";
});

const emptyDescription = computed(() =>
  trimmedQuery.value
    ? `Your search “${trimmedQuery.value}” did not match any projects. Please try again.`
    : "Get started by creating your first project."
);

const panelGapClass = computed(() => (activeSize.value === "sm" ? "gap-6" : "gap-8"));
const contentGapClass = computed(() => {
  if (activeStyle.value === "folder") return "gap-3";
  return activeSize.value === "sm" ? "gap-4" : "gap-5";
});
const textGapClass = computed(() => (activeSize.value === "sm" ? "gap-1" : "gap-2"));
const titleClass = computed(() => {
  if (activeSize.value === "sm") return "text-base font-semibold text-neutral-900 leading-6";
  if (activeSize.value === "lg") return "text-xl font-semibold text-neutral-900 leading-8";
  return "text-lg font-semibold text-neutral-900 leading-7";
});
const descClass = computed(() =>
  activeSize.value === "lg"
    ? "text-base font-normal text-neutral-600 leading-6"
    : "text-sm font-normal text-neutral-600 leading-5"
);
const modernBoxClass = computed(() =>
  activeSize.value === "lg" ? "size-14 rounded-xl" : "size-12 rounded-[10px]"
);
const folderSvgClass = computed(() => {
  if (activeSize.value === "sm") return "size-20";
  if (activeSize.value === "lg") return "size-28";
  return "size-24";
});
const buttonSizeClass = computed(() => `btn-${activeSize.value}`);

function badgeColorClass(status: ProjectStatus): string {
  if (status === "Active") return "badge-success";
  if (status === "In review") return "badge-brand";
  return "badge-gray";
}

async function clearSearch(): Promise<void> {
  searchQuery.value = "";
  await nextTick();
  searchInputRef.value?.focus();
}

function createProject(): void {
  const newName = trimmedQuery.value || `New project ${projects.value.length + 1}`;
  projects.value.unshift({
    id: nextProjectId.value++,
    name: newName,
    updated: "Created just now",
    status: "Active",
  });
}

function resetDemo(): void {
  projects.value = DEFAULT_PROJECTS.map((p) => ({ ...p }));
  nextProjectId.value = DEFAULT_PROJECTS.length + 1;
  activeStyle.value = "modern";
  activeSize.value = "md";
  searchQuery.value = DEFAULT_QUERY;
}
</script>

<template>
  <div
    class="bg-neutral-50 rounded-xl border border-neutral-200/80 p-4 sm:p-6 flex flex-col gap-5 min-w-0"
    :data-style="activeStyle"
    :data-size="activeSize"
  >
    <!-- Controls -->
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="input-control input-md px-3.5 gap-2 w-full sm:w-80 bg-white">
        <Icon name="general/search-lg" size="md" class="text-neutral-400 shrink-0" />
        <input
          ref="searchInputRef"
          v-model="searchQuery"
          type="search"
          placeholder="Search projects..."
          aria-label="Search projects"
          class="input-native"
        />
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <div class="btn-group btn-group-sm" role="group" aria-label="Empty state style">
          <button
            v-for="option in STYLE_OPTIONS"
            :key="option.value"
            type="button"
            class="btn-group-item"
            :class="{ 'is-active': activeStyle === option.value }"
            :aria-pressed="activeStyle === option.value"
            @click="activeStyle = option.value"
          >
            {{ option.label }}
          </button>
        </div>

        <div class="btn-group btn-group-sm" role="group" aria-label="Empty state size">
          <button
            v-for="sz in SIZE_OPTIONS"
            :key="sz"
            type="button"
            class="btn-group-item"
            :class="{ 'is-active': activeSize === sz }"
            :aria-pressed="activeSize === sz"
            @click="activeSize = sz"
          >
            {{ sz }}
          </button>
        </div>

        <button type="button" class="btn btn-sm btn-secondary" @click="resetDemo">
          Reset
        </button>
      </div>
    </div>

    <!-- Live preview surface -->
    <div
      class="bg-white rounded-xl border border-neutral-200 p-6 sm:p-8 min-h-[340px] flex flex-col justify-center overflow-hidden"
    >
      <ul v-if="filteredProjects.length > 0" class="divide-y divide-neutral-200">
        <li
          v-for="project in filteredProjects"
          :key="project.id"
          class="py-3 flex items-center justify-between gap-4"
        >
          <div class="flex flex-col min-w-0">
            <span class="text-sm font-semibold text-neutral-900 truncate">{{ project.name }}</span>
            <span class="text-xs text-neutral-500">{{ project.updated }}</span>
          </div>
          <span class="badge badge-pill badge-sm shrink-0" :class="badgeColorClass(project.status)">
            {{ project.status }}
          </span>
        </li>
      </ul>

      <div
        v-else
        class="relative mx-auto w-full max-w-80 flex flex-col items-center py-4"
        :class="panelGapClass"
      >
        <!-- Concentric rings backdrop -->
        <svg
          v-if="activeStyle === 'rings'"
          class="pointer-events-none absolute left-1/2 top-[76px] -translate-x-1/2 -translate-y-1/2 size-[360px]"
          viewBox="0 0 360 360"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient :id="ringsGradId" cx="50%" cy="50%" r="50%">
              <stop offset="35%" stop-color="#e5e7eb" stop-opacity="0.9" />
              <stop offset="100%" stop-color="#e5e7eb" stop-opacity="0" />
            </radialGradient>
          </defs>
          <circle cx="180" cy="180" r="48" :stroke="`url(#${ringsGradId})`" />
          <circle cx="180" cy="180" r="76" :stroke="`url(#${ringsGradId})`" />
          <circle cx="180" cy="180" r="104" :stroke="`url(#${ringsGradId})`" />
          <circle cx="180" cy="180" r="132" :stroke="`url(#${ringsGradId})`" />
          <circle cx="180" cy="180" r="160" :stroke="`url(#${ringsGradId})`" />
        </svg>

        <div class="relative z-10 flex flex-col items-center" :class="contentGapClass">
          <!-- Modern icon -->
          <div
            v-if="activeStyle === 'modern'"
            class="bg-white border border-neutral-300 shadow-xs-skeuomorphic inline-flex items-center justify-center"
            :class="modernBoxClass"
            aria-hidden="true"
          >
            <Icon
              name="general/search-lg"
              :size="activeSize === 'lg' ? 28 : 24"
              class="text-neutral-700"
            />
          </div>

          <!-- Concentric rings badge -->
          <div
            v-else-if="activeStyle === 'rings'"
            class="size-24 p-7 bg-gradient-to-b from-neutral-50 to-neutral-200 rounded-full inline-flex items-center justify-center shadow-xs"
            aria-hidden="true"
          >
            <svg
              class="size-10 shrink-0 drop-shadow-xs"
              viewBox="0 0 40 40"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 4H24L32 12V34C32 35.1046 31.1046 36 30 36H8C6.89543 36 6 35.1046 6 34V6C6 4.89543 6.89543 4 8 4Z"
                fill="#7F56D9"
              />
              <path
                d="M24 4L32 12H26C24.8954 12 24 11.1046 24 10V4Z"
                fill="#FFFFFF"
                fill-opacity="0.3"
              />
              <path
                d="M25.6667 24.6667C25.6667 25.0203 25.5262 25.3594 25.2761 25.6095C25.0261 25.8595 24.687 26 24.3333 26H13.6667C13.313 26 12.9739 25.8595 12.7239 25.6095C12.4738 25.3594 12.3333 25.0203 12.3333 24.6667V17.3333C12.3333 16.9797 12.4738 16.6406 12.7239 16.3905C12.9739 16.1405 13.313 16 13.6667 16H17L18.3333 18H24.3333C24.687 18 25.0261 18.1405 25.2761 18.3905C25.5262 18.6406 25.6667 18.9797 25.6667 19.3333V24.6667Z"
                stroke="#FFFFFF"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>

          <!-- Folder illustration -->
          <svg
            v-else
            class="shrink-0"
            :class="folderSvgClass"
            viewBox="0 0 96 96"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                :id="folderBackGradId"
                x1="48"
                y1="14"
                x2="48"
                y2="82"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#D5D7DA" />
                <stop offset="1" stop-color="#A4A7AE" />
              </linearGradient>
              <linearGradient
                :id="folderFrontGradId"
                x1="48"
                y1="30"
                x2="48"
                y2="82"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#A4A7AE" stop-opacity="0.82" />
                <stop offset="1" stop-color="#717680" stop-opacity="0.9" />
              </linearGradient>
            </defs>
            <path
              d="M8 22C8 17.5817 11.5817 14 16 14H33.3726C35.4943 14 37.5291 14.8429 39.0294 16.3431L43.6863 21H80C84.4183 21 88 24.5817 88 29V74C88 78.4183 84.4183 82 80 82H16C11.5817 82 8 78.4183 8 74V22Z"
              :fill="`url(#${folderBackGradId})`"
            />
            <rect x="14" y="24" width="68" height="44" rx="6" fill="#FFFFFF" />
            <rect x="22" y="34" width="52" height="3" rx="1.5" fill="#181D27" fill-opacity="0.35" />
            <rect x="22" y="42" width="34" height="2" rx="1" fill="#181D27" fill-opacity="0.3" />
            <rect x="22" y="48" width="46" height="2" rx="1" fill="#181D27" fill-opacity="0.25" />
            <rect
              x="8"
              y="30"
              width="80"
              height="52"
              rx="8"
              :fill="`url(#${folderFrontGradId})`"
              stroke="#FFFFFF"
              stroke-opacity="0.35"
            />
            <text
              x="16"
              y="46"
              fill="#FFFFFF"
              font-family="Inter, sans-serif"
              font-size="9.5"
              font-weight="700"
            >
              0 <tspan fill-opacity="0.72" font-weight="600">results</tspan>
            </text>
            <circle cx="19" cy="68" r="3" fill="#FFFFFF" />
            <text
              x="26"
              y="71"
              fill="#FFFFFF"
              font-family="Inter, sans-serif"
              font-size="9.5"
              font-weight="700"
            >
              UUI <tspan fill-opacity="0.72" font-weight="600">Projects™</tspan>
            </text>
          </svg>

          <div class="flex flex-col items-center text-center" :class="textGapClass">
            <h3 :class="titleClass">No projects found</h3>
            <p :class="descClass">{{ emptyDescription }}</p>
          </div>
        </div>

        <div class="relative z-10 inline-flex flex-wrap items-center justify-center gap-3">
          <button
            v-if="trimmedQuery"
            type="button"
            class="btn btn-secondary"
            :class="buttonSizeClass"
            @click="clearSearch"
          >
            Clear search
          </button>
          <button
            type="button"
            class="btn btn-primary"
            :class="buttonSizeClass"
            @click="createProject"
          >
            <Icon name="general/plus" size="md" class="opacity-80" />
            <span>New project</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Live announcement -->
    <p class="text-xs text-neutral-600" role="status" aria-live="polite">
      {{ statusMessage }}
    </p>
  </div>
</template>
