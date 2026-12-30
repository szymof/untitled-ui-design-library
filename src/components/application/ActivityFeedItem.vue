<script setup lang="ts">
import { computed } from "vue";
import type {
  ActivityEntry,
  ActivityLabelColor,
  ActivitySize,
} from "@/data/activityFeeds";

export interface Props {
  entry: ActivityEntry;
  size?: ActivitySize;
  connector?: boolean;
  showConnectorLine?: boolean;
  interactive?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  size: "md",
  connector: true,
  showConnectorLine: false,
  interactive: true,
});

const emit = defineEmits<{
  toggleUnread: [entryId: string];
}>();

const LABEL_BADGE_CLASS: Record<ActivityLabelColor, string> = {
  brand: "badge-brand",
  blue: "badge-blue",
  indigo: "badge-indigo",
  gray: "badge-gray",
  success: "badge-success",
};

const avatarSizeClass = computed(() =>
  props.size === "sm" ? "avatar-sm" : "avatar-md"
);

const avatarStatusSizeClass = computed(() =>
  props.size === "sm" ? "avatar-status-sm" : "avatar-status-md"
);
</script>

<template>
  <li
    :class="[
      'flex gap-3 min-w-0',
      connector ? 'items-stretch' : 'items-start',
    ]"
  >
    <div
      v-if="connector"
      :class="[
        'flex flex-col items-center gap-1.5 shrink-0',
        showConnectorLine && 'pb-1.5',
      ]"
    >
      <div class="avatar shrink-0" :class="avatarSizeClass">
        <img :src="entry.avatarSrc" :alt="entry.user" class="avatar-img" />
        <span
          class="avatar-status"
          :class="[
            avatarStatusSizeClass,
            entry.online ? 'avatar-status-online' : 'avatar-status-offline',
          ]"
          role="img"
          :aria-label="entry.online ? 'Online' : 'Offline'"
        />
      </div>
      <div
        v-if="showConnectorLine"
        class="w-0.5 flex-1 bg-neutral-200 rounded-full"
        aria-hidden="true"
      />
    </div>

    <div v-else class="avatar shrink-0" :class="avatarSizeClass">
      <img :src="entry.avatarSrc" :alt="entry.user" class="avatar-img" />
      <span
        class="avatar-status"
        :class="[
          avatarStatusSizeClass,
          entry.online ? 'avatar-status-online' : 'avatar-status-offline',
        ]"
        role="img"
        :aria-label="entry.online ? 'Online' : 'Offline'"
      />
    </div>

    <div
      :class="[
        'min-w-0 flex-1 flex flex-col gap-3',
        showConnectorLine && 'pb-8',
      ]"
    >
      <div class="flex flex-col min-w-0">
        <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span class="text-sm font-medium text-neutral-700 leading-5">
            {{ entry.user }}
          </span>
          <time class="text-xs font-normal text-neutral-600 leading-4">
            {{ entry.time }}
          </time>
        </div>
        <p class="text-sm font-normal text-neutral-600 leading-5 break-words">
          {{ entry.actionPrefix }}<a
            :href="entry.linkHref"
            class="font-medium text-brand-700 hover:underline focus-visible:outline-none focus-visible:focus-ring rounded-xs"
            >{{ entry.linkText }}</a
          >{{ entry.actionSuffix ?? "" }}
        </p>
      </div>

      <!-- File attachment (PDF) -->
      <div v-if="entry.type === 'file' && entry.file" class="flex items-start gap-3 min-w-0">
        <svg class="size-10 shrink-0" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path
            d="M7.75 4A3.25 3.25 0 0 1 11 .75h16.51a3.25 3.25 0 0 1 2.298.952l6.49 6.49a3.25 3.25 0 0 1 .952 2.298V36A3.25 3.25 0 0 1 34 39.25H11A3.25 3.25 0 0 1 7.75 36V4Z"
            fill="#fff"
            stroke="#D5D7DA"
            stroke-width="1.5"
          />
          <path
            d="M27.25 1.25V8a2 2 0 0 0 2 2h6.75"
            stroke="#D5D7DA"
            stroke-width="1.5"
          />
          <rect x="1" y="18" width="26" height="16" rx="2" fill="#D92D20" />
          <text
            x="14"
            y="29"
            text-anchor="middle"
            fill="#fff"
            font-size="9"
            font-weight="700"
            font-family="Inter, sans-serif"
          >
            PDF
          </text>
        </svg>
        <div class="flex flex-col min-w-0">
          <span class="text-sm font-medium text-neutral-700 leading-5 truncate">
            {{ entry.file.name }}
          </span>
          <span class="text-sm font-normal text-neutral-600 leading-5">
            {{ entry.file.size }}
          </span>
        </div>
      </div>

      <!-- Label badges -->
      <div
        v-else-if="entry.type === 'labels' && entry.labels?.length"
        class="flex flex-wrap items-center gap-1.5"
      >
        <span
          v-for="label in entry.labels"
          :key="label.text"
          class="badge badge-pill badge-sm"
          :class="LABEL_BADGE_CLASS[label.color]"
        >
          {{ label.text }}
        </span>
      </div>

      <!-- Comment bubble -->
      <div
        v-else-if="entry.type === 'comment' && entry.comment"
        class="px-3 py-2.5 bg-white rounded-tr-lg rounded-bl-lg rounded-br-lg border border-neutral-200 text-sm font-normal text-neutral-700 leading-5 break-words"
      >
        “{{ entry.comment }}”
      </div>
    </div>

    <button
      v-if="interactive"
      type="button"
      class="size-6 inline-flex items-center justify-center rounded-full hover:bg-neutral-100 shrink-0 mt-0.5 focus-visible:outline-none focus-visible:focus-ring"
      :aria-pressed="entry.unread"
      aria-label="Toggle unread status"
      @click="emit('toggleUnread', entry.id)"
    >
      <span
        class="size-2 rounded-full transition-colors"
        :class="entry.unread ? 'bg-success-500' : 'bg-neutral-200'"
        aria-hidden="true"
      />
    </button>
    <span
      v-else
      class="size-2 rounded-full shrink-0 mt-1.5"
      :class="entry.unread ? 'bg-success-500' : 'bg-neutral-200'"
      role="img"
      :aria-label="entry.unread ? 'Unread' : 'Read'"
    />
  </li>
</template>
