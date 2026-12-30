<script setup lang="ts">
import { computed, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

type VariantId = "simple" | "avatar" | "banner" | "centered";

interface VariantOption {
  id: VariantId;
  label: string;
}

const variantOptions: VariantOption[] = [
  { id: "simple", label: "Simple" },
  { id: "avatar", label: "With avatar" },
  { id: "banner", label: "With banner" },
  { id: "centered", label: "Centered banner" },
];

const variant = ref<VariantId>("simple");
const showBreadcrumbs = ref(true);
const showSearch = ref(true);
const searchQuery = ref("");
const statusMessage = ref("Ready · Variant: Simple");

const showBanner = computed(() => variant.value === "banner" || variant.value === "centered");
const showAvatar = computed(() => variant.value === "avatar" || variant.value === "centered");
const isProfile = computed(() => variant.value === "avatar" || variant.value === "centered");
const isCentered = computed(() => variant.value === "centered");

const headingText = computed(() => (isProfile.value ? "Olivia Rhye" : "Team members"));
const subtitleText = computed(() =>
  isProfile.value
    ? "olivia@untitledui.com"
    : "Manage your team members and their account permissions here."
);

function selectVariant(option: VariantOption) {
  variant.value = option.id;
  statusMessage.value = `Ready · Variant: ${option.label}`;
}

function triggerAction(actionLabel: string) {
  statusMessage.value = `Action triggered: ${actionLabel}`;
}

function handleBreadcrumbsToggle() {
  statusMessage.value = showBreadcrumbs.value ? "Breadcrumbs shown" : "Breadcrumbs hidden";
}

function handleSearchToggle() {
  statusMessage.value = showSearch.value ? "Search bar shown" : "Search bar hidden";
}

function handleSearchInput() {
  const q = searchQuery.value.trim();
  statusMessage.value = q ? `Filtering by "${q}"` : "Ready · Filter cleared";
}
</script>

<template>
  <div class="p-4 sm:p-6 rounded-xl border border-neutral-200 bg-neutral-50 flex min-w-0 flex-col gap-6">
    <div class="flex items-center justify-between gap-4 flex-wrap">
      <div class="flex items-center gap-2 flex-wrap" role="group" aria-label="Header layout variant">
        <button
          v-for="opt in variantOptions"
          :key="opt.id"
          type="button"
          :class="[
            'btn btn-sm whitespace-nowrap shrink-0',
            variant === opt.id ? 'btn-primary' : 'btn-secondary',
          ]"
          :aria-pressed="variant === opt.id ? 'true' : 'false'"
          @click="selectVariant(opt)"
        >
          {{ opt.label }}
        </button>
      </div>

      <div class="flex items-center gap-4 flex-wrap">
        <label class="inline-flex items-center gap-2 text-sm font-medium text-neutral-700 cursor-pointer">
          <input
            v-model="showBreadcrumbs"
            type="checkbox"
            class="size-4 accent-brand-600 rounded-xs focus-visible:outline-none focus-visible:focus-ring"
            @change="handleBreadcrumbsToggle"
          />
          Breadcrumbs
        </label>
        <label class="inline-flex items-center gap-2 text-sm font-medium text-neutral-700 cursor-pointer">
          <input
            v-model="showSearch"
            type="checkbox"
            class="size-4 accent-brand-600 rounded-xs focus-visible:outline-none focus-visible:focus-ring"
            @change="handleSearchToggle"
          />
          Search bar
        </label>
      </div>
    </div>

    <div class="p-4 sm:p-6 rounded-xl border border-neutral-200 bg-white flex min-w-0 flex-col gap-4">
      <div
        v-if="showBanner"
        class="h-36 w-full rounded-xl bg-linear-to-tr from-sky-200 via-indigo-200 to-pink-200 border border-black/5"
        aria-hidden="true"
      />

      <div
        :class="[
          'flex min-w-0 flex-col gap-4',
          isCentered && 'items-center text-center',
        ]"
      >
        <nav v-if="showBreadcrumbs" aria-label="Interactive breadcrumb">
          <ol class="inline-flex flex-wrap items-center gap-1">
            <li class="inline-flex items-center">
              <a
                href="#home"
                class="p-1 rounded-md text-neutral-400 hover:bg-neutral-50 hover:text-neutral-600 inline-flex items-center focus-visible:outline-none focus-visible:focus-ring"
                aria-label="Home"
              >
                <Icon name="general/home-line" size="md" />
              </a>
            </li>
            <li aria-hidden="true" class="inline-flex items-center text-neutral-300">
              <Icon name="arrows/chevron-right" size="sm" />
            </li>
            <li class="inline-flex items-center">
              <a
                href="#settings"
                class="px-2 py-1 rounded-md text-sm font-semibold text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700 whitespace-nowrap focus-visible:outline-none focus-visible:focus-ring"
              >
                Settings
              </a>
            </li>
            <li aria-hidden="true" class="inline-flex items-center text-neutral-300">
              <Icon name="arrows/chevron-right" size="sm" />
            </li>
            <li class="inline-flex items-center">
              <span
                aria-current="page"
                class="px-2 py-1 rounded-md bg-neutral-50 text-sm font-semibold text-neutral-700 whitespace-nowrap"
              >
                Team
              </span>
            </li>
          </ol>
        </nav>

        <div
          :class="[
            'flex min-w-0 gap-4 flex-wrap',
            isCentered ? 'flex-col items-center' : 'items-center justify-between',
          ]"
        >
          <div
            :class="[
              'flex min-w-0 items-center gap-4',
              isCentered && 'flex-col text-center',
            ]"
          >
            <div v-if="showAvatar" class="relative shrink-0">
              <img
                src="/assets/avatars-users/Image-1.jpg"
                alt="Olivia Rhye"
                class="size-16 rounded-full object-cover border-2 border-white shadow-sm bg-neutral-100"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div class="flex min-w-0 flex-col">
              <h3 class="text-xl font-semibold text-neutral-900 leading-8">{{ headingText }}</h3>
              <p class="text-base text-neutral-600 leading-6">{{ subtitleText }}</p>
            </div>
          </div>

          <div
            :class="[
              'flex min-w-0 max-w-full flex-wrap items-center gap-3',
              isCentered && 'justify-center',
            ]"
          >
            <div class="flex min-w-0 max-w-full flex-wrap items-center gap-3">
              <button
                type="button"
                class="btn btn-sm btn-secondary whitespace-nowrap shrink-0"
                @click="triggerAction('Export CSV')"
              >
                Export
              </button>
              <button
                type="button"
                class="btn btn-sm btn-primary whitespace-nowrap shrink-0"
                @click="triggerAction('Invite member modal opened')"
              >
                Invite member
              </button>
            </div>

            <div v-if="showSearch" class="w-full sm:w-64 max-w-full">
              <div class="input-control input-sm px-3 gap-2 w-full">
                <Icon name="general/search-lg" size="sm" class="text-neutral-400 shrink-0" />
                <input
                  v-model="searchQuery"
                  type="search"
                  class="input-native min-w-0 flex-1"
                  placeholder="Search team..."
                  aria-label="Filter team"
                  @input="handleSearchInput"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="flex items-center justify-between text-xs text-neutral-600">
      <span role="status" aria-live="polite" aria-atomic="true">{{ statusMessage }}</span>
    </div>
  </div>
</template>
