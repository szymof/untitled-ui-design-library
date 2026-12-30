<script setup lang="ts">
import { computed, ref, useId } from "vue";
import ActivityFeedItem from "./ActivityFeedItem.vue";
import {
  DEFAULT_TIMELINE_ENTRIES,
  type ActivityEntry,
  type ActivityEntryType,
  type ActivityFile,
  type ActivityLabel,
  type ActivityLabelColor,
  type ActivitySize,
} from "@/data/activityFeeds";

export type {
  ActivityEntry,
  ActivityEntryType,
  ActivityFile,
  ActivityLabel,
  ActivityLabelColor,
  ActivitySize,
};

export interface Props {
  initialEntries?: ActivityEntry[];
  size?: ActivitySize;
  connector?: boolean;
  interactive?: boolean;
  showToolbar?: boolean;
  showComposer?: boolean;
  ariaLabel?: string;
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  initialEntries: () => DEFAULT_TIMELINE_ENTRIES,
  size: "md",
  connector: true,
  interactive: true,
  showToolbar: true,
  showComposer: true,
  ariaLabel: "Activity feed",
  class: "",
});

const entries = ref<ActivityEntry[]>(
  props.initialEntries.map((entry) => ({
    ...entry,
    file: entry.file ? { ...entry.file } : undefined,
    labels: entry.labels ? entry.labels.map((label) => ({ ...label })) : undefined,
  }))
);

const commentInputId = useId();
const commentErrorId = useId();
const textareaRef = ref<HTMLTextAreaElement | null>(null);
const newComment = ref("");
const commentError = ref("");
let nextIdCounter = 1;

const unreadCount = computed(() =>
  entries.value.reduce((total, entry) => total + (entry.unread ? 1 : 0), 0)
);

const isWrappedExample = computed(
  () => props.interactive && (props.showToolbar || props.showComposer)
);

function hasConnectorAfter(idx: number): boolean {
  return props.connector && idx < entries.value.length - 1;
}

function toggleUnread(entryId: string) {
  entries.value = entries.value.map((entry) =>
    entry.id === entryId ? { ...entry, unread: !entry.unread } : entry
  );
}

function markAllRead() {
  entries.value = entries.value.map((entry) => ({ ...entry, unread: false }));
}

function handleCommentInput() {
  if (commentError.value && newComment.value.trim()) {
    commentError.value = "";
  }
}

function addComment() {
  const text = newComment.value.trim();
  if (!text) {
    commentError.value = "Please enter a comment before posting.";
    textareaRef.value?.focus();
    return;
  }

  commentError.value = "";
  entries.value.unshift({
    id: `live-comment-${nextIdCounter++}`,
    user: "Olivia Rhye",
    avatarSrc: "/assets/avatars-users/Image.jpg",
    online: true,
    time: "Just now",
    type: "comment",
    actionPrefix: "Commented in ",
    linkText: "Marketing site redesign",
    linkHref: "#project-redesign",
    comment: text,
    unread: true,
  });
  newComment.value = "";
}
</script>

<template>
  <!-- Interactive Working Example shell -->
  <div
    v-if="isWrappedExample"
    :class="[
      '@container p-4 sm:p-6 rounded-xl border border-neutral-200 bg-neutral-50/70 flex flex-col gap-6 min-w-0',
      props.class,
    ]"
  >
    <div
      v-if="showToolbar"
      class="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4"
    >
      <div class="flex flex-wrap items-center gap-3">
        <span class="text-xs font-semibold uppercase tracking-wider text-neutral-500">
          WORKING EXAMPLE
        </span>
        <span
          class="badge badge-pill badge-sm badge-success"
          aria-live="polite"
        >
          {{ unreadCount }} unread
        </span>
      </div>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="btn btn-sm btn-secondary"
          :disabled="unreadCount === 0"
          @click="markAllRead"
        >
          Mark all as read
        </button>
      </div>
    </div>

    <div
      :class="[
        'grid gap-6 @4xl:gap-8 items-start min-w-0',
        showComposer
          ? 'grid-cols-1 @2xl:grid-cols-[minmax(0,1fr)_320px] @4xl:grid-cols-[minmax(0,1fr)_340px]'
          : 'grid-cols-1',
      ]"
    >
      <div class="bg-white rounded-xl border border-neutral-200 p-4 sm:p-6 min-w-0">
        <ol
          :aria-label="ariaLabel"
          aria-live="polite"
          aria-relevant="additions"
          :class="['flex flex-col', !connector && 'gap-6']"
        >
          <ActivityFeedItem
            v-for="(entry, idx) in entries"
            :key="entry.id"
            :entry="entry"
            :size="size"
            :connector="connector"
            :show-connector-line="hasConnectorAfter(idx)"
            :interactive="interactive"
            @toggle-unread="toggleUnread"
          />
        </ol>
      </div>

      <form
        v-if="showComposer"
        novalidate
        class="bg-white rounded-xl border border-neutral-200 p-4 sm:p-6 flex flex-col gap-4 min-w-0"
        @submit.prevent="addComment"
      >
        <div class="flex flex-col gap-1">
          <h3 class="text-base font-semibold text-neutral-900">Post a comment</h3>
          <p class="text-sm text-neutral-600">
            Add a live comment to the timeline above or click any green dot to toggle its read state.
          </p>
        </div>

        <div class="flex flex-col gap-1.5">
          <label :for="commentInputId" class="text-sm font-medium text-neutral-700">
            Comment
          </label>
          <textarea
            :id="commentInputId"
            ref="textareaRef"
            v-model="newComment"
            rows="3"
            required
            class="textarea-control p-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-500 resize-y"
            :class="{ 'is-error': Boolean(commentError) }"
            :aria-invalid="commentError ? 'true' : 'false'"
            :aria-describedby="commentError ? commentErrorId : undefined"
            placeholder="Write an update for Marketing site redesign..."
            @input="handleCommentInput"
          />
          <p
            v-if="commentError"
            :id="commentErrorId"
            role="alert"
            class="text-xs font-medium text-error-600"
          >
            {{ commentError }}
          </p>
        </div>

        <div class="flex items-center justify-end gap-2">
          <button type="submit" class="btn btn-md btn-primary">Post update</button>
        </div>
      </form>
    </div>
  </div>

  <!-- Bare feed list (used for static variant matrices or embedded feeds) -->
  <ol
    v-else
    :aria-label="ariaLabel"
    :class="['flex flex-col min-w-0', !connector && 'gap-6', props.class]"
  >
    <ActivityFeedItem
      v-for="(entry, idx) in entries"
      :key="entry.id"
      :entry="entry"
      :size="size"
      :connector="connector"
      :show-connector-line="hasConnectorAfter(idx)"
      :interactive="interactive"
      @toggle-unread="toggleUnread"
    />
  </ol>
</template>
