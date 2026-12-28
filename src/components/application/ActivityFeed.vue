<script setup lang="ts">
import { ref } from "vue";

export interface ActivityEntry {
  id: string;
  user: string;
  avatarSrc: string;
  action: string;
  target: string;
  time: string;
  unread?: boolean;
}

const entries = ref<ActivityEntry[]>([
  {
    id: "1",
    user: "Olivia Rhye",
    avatarSrc: "/assets/avatars-users/Image-1.jpg",
    action: "invited",
    target: "Phoenix Baker to the team",
    time: "2 mins ago",
    unread: true,
  },
  {
    id: "2",
    user: "Lana Steiner",
    avatarSrc: "/assets/avatars-users/Image-3.jpg",
    action: "uploaded",
    target: "Design_System_v4.pdf",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: "3",
    user: "Demi Wilkinson",
    avatarSrc: "/assets/avatars-users/Image-4.jpg",
    action: "commented on",
    target: "Astro migration plan",
    time: "3 hours ago",
  },
]);

const newComment = ref("");

function addComment() {
  const text = newComment.value.trim();
  if (!text) return;
  entries.value.unshift({
    id: String(Date.now()),
    user: "You",
    avatarSrc: "/assets/avatars-users/Image-2.jpg",
    action: "commented:",
    target: text,
    time: "Just now",
    unread: true,
  });
  newComment.value = "";
}

function markAllRead() {
  entries.value = entries.value.map((e) => ({ ...e, unread: false }));
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <h4 class="body-md font-semibold text-neutral-900">Recent activity</h4>
      <button type="button" class="btn btn-sm btn-link-color" @click="markAllRead">
        Mark all as read
      </button>
    </div>

    <ol class="space-y-4">
      <li v-for="(entry, idx) in entries" :key="entry.id" class="flex gap-3">
        <div class="flex flex-col items-center">
          <span class="avatar avatar-sm shrink-0">
            <img :src="entry.avatarSrc" :alt="entry.user" class="avatar-img" />
            <span class="avatar-status avatar-status-sm avatar-status-online" aria-hidden="true" />
          </span>
          <div
            v-if="idx < entries.length - 1"
            class="mt-1.5 w-0.5 flex-1 rounded-full bg-neutral-200"
            aria-hidden="true"
          />
        </div>
        <div class="min-w-0 flex-1 pb-2">
          <div class="flex items-center gap-2">
            <p class="body-sm text-neutral-700">
              <strong class="font-semibold text-neutral-900">{{ entry.user }}</strong>
              {{ entry.action }}
              <strong class="font-semibold text-neutral-900">{{ entry.target }}</strong>
            </p>
            <span v-if="entry.unread" class="size-2 rounded-full bg-success-500 shrink-0" aria-label="Nieprzeczytane" />
          </div>
          <span class="body-xs text-neutral-500">{{ entry.time }}</span>
        </div>
      </li>
    </ol>

    <form class="flex gap-2 pt-2" @submit.prevent="addComment">
      <div class="input-control input-md px-3.5 flex-1">
        <input
          v-model="newComment"
          type="text"
          placeholder="Dodaj komentarz..."
          aria-label="Dodaj komentarz"
          class="input-native min-w-0 flex-1"
        />
      </div>
      <button type="submit" class="btn btn-md btn-primary">Send</button>
    </form>
  </div>
</template>
