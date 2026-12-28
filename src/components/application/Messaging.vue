<script setup lang="ts">
import { ref } from "vue";

interface ChatMessage {
  id: string;
  sender: string;
  avatarSrc?: string;
  text: string;
  time: string;
  outgoing?: boolean;
  reactions: number;
}

const messages = ref<ChatMessage[]>([
  {
    id: "1",
    sender: "Phoenix Baker",
    avatarSrc: "/assets/avatars-users/Image-2.jpg",
    text: "Hey Olivia, I’ve finished migrating the Base Components to Astro!",
    time: "10:14 AM",
    reactions: 2,
  },
  {
    id: "2",
    sender: "You",
    text: "Awesome! Let’s verify them in the browser.",
    time: "10:16 AM",
    outgoing: true,
    reactions: 1,
  },
]);

const draft = ref("");

function send() {
  const txt = draft.value.trim();
  if (!txt) return;
  messages.value.push({
    id: String(Date.now()),
    sender: "You",
    text: txt,
    time: "Now",
    outgoing: true,
    reactions: 0,
  });
  draft.value = "";
}
</script>

<template>
  <div class="flex flex-col rounded-2xl border border-neutral-200 bg-white overflow-hidden">
    <div class="space-y-4 p-5 max-h-80 overflow-y-auto">
      <div
        v-for="msg in messages"
        :key="msg.id"
        :class="['flex gap-3', msg.outgoing ? 'justify-end' : 'justify-start']"
      >
        <span v-if="!msg.outgoing && msg.avatarSrc" class="avatar avatar-md shrink-0">
          <img :src="msg.avatarSrc" :alt="msg.sender" class="avatar-img" />
          <span class="avatar-status avatar-status-md avatar-status-online" aria-hidden="true" />
        </span>
        <div :class="['max-w-md space-y-1', msg.outgoing ? 'items-end text-right' : '']">
          <div class="flex items-center gap-2 body-xs text-neutral-500">
            <span class="font-medium text-neutral-700">{{ msg.sender }}</span>
            <span>{{ msg.time }}</span>
          </div>
          <div
            :class="[
              'px-3 py-2 body-sm border border-neutral-200 text-neutral-900',
              msg.outgoing
                ? 'bg-white rounded-tl-lg rounded-bl-lg rounded-br-lg'
                : 'bg-neutral-50 rounded-tr-lg rounded-bl-lg rounded-br-lg',
            ]"
          >
            {{ msg.text }}
          </div>
          <button
            type="button"
            class="message-reaction"
            @click="msg.reactions++"
          >
            👍 <span>{{ msg.reactions }}</span>
          </button>
        </div>
      </div>
    </div>

    <form class="flex items-center gap-2 border-t border-neutral-200 bg-neutral-50 p-3" @submit.prevent="send">
      <div class="input-control input-md px-3.5 flex-1 bg-white">
        <input
          v-model="draft"
          type="text"
          placeholder="Napisz wiadomość..."
          aria-label="Treść wiadomości"
          class="input-native min-w-0 flex-1"
        />
      </div>
      <button type="submit" class="btn btn-md btn-primary">Send</button>
    </form>
  </div>
</template>
