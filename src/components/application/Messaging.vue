<script setup lang="ts">
import { ref, useId } from "vue";
import {
  DEFAULT_CHAT_MESSAGES,
  MESSAGING_AVATAR_SRC,
  MESSAGING_INCOMING_SENDER,
  MESSAGING_OUTGOING_SENDER,
  cloneChatMessages,
  type ChatMessage,
} from "@/data/messaging";

export interface Props {
  initialMessages?: ChatMessage[];
  typingSender?: string;
  typingAvatarSrc?: string;
  title?: string;
  description?: string;
  showHeader?: boolean;
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  initialMessages: () => DEFAULT_CHAT_MESSAGES,
  typingSender: MESSAGING_INCOMING_SENDER,
  typingAvatarSrc: MESSAGING_AVATAR_SRC,
  title: "Working example",
  description:
    "Interactive conversation thread — toggle emoji reactions, simulate typing, or send a new reply.",
  showHeader: true,
  class: "",
});

const inputId = useId();
const headingId = useId();

const messages = ref<ChatMessage[]>(cloneChatMessages(props.initialMessages));
const isTyping = ref(false);
const draft = ref("");

let nextMessageId = props.initialMessages.length + 1;

function toggleReaction(messageId: string, emoji: string) {
  const msg = messages.value.find((item) => item.id === messageId);
  if (!msg || !msg.reactions) return;
  const reaction = msg.reactions.find((item) => item.emoji === emoji);
  if (!reaction) return;

  const nextPressed = !reaction.pressed;
  reaction.pressed = nextPressed;
  reaction.count = nextPressed ? reaction.count + 1 : Math.max(0, reaction.count - 1);
}

function toggleTyping() {
  isTyping.value = !isTyping.value;
}

function resetThread() {
  messages.value = cloneChatMessages(props.initialMessages);
  isTyping.value = false;
  draft.value = "";
  nextMessageId = props.initialMessages.length + 1;
}

function send() {
  const text = draft.value.trim();
  if (!text) return;

  messages.value.push({
    id: `msg-${nextMessageId++}`,
    sender: MESSAGING_OUTGOING_SENDER,
    text,
    time: "Just now",
    outgoing: true,
  });
  draft.value = "";
}
</script>

<template>
  <div :class="['w-full flex flex-col gap-6 min-w-0', props.class]">
    <div
      v-if="props.showHeader"
      class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between min-w-0"
    >
      <div class="flex flex-col gap-1 min-w-0">
        <h2 :id="headingId" class="text-display-xs font-semibold text-neutral-900">
          {{ props.title }}
        </h2>
        <p class="text-base text-neutral-600">{{ props.description }}</p>
      </div>
      <div class="flex sm:shrink-0 flex-wrap items-center gap-2">
        <button
          type="button"
          class="btn btn-sm btn-secondary"
          :aria-pressed="isTyping"
          @click="toggleTyping"
        >
          {{ isTyping ? "Hide typing indicator" : "Show typing indicator" }}
        </button>
        <button
          type="button"
          class="btn btn-sm btn-tertiary"
          @click="resetThread"
        >
          Reset
        </button>
      </div>
    </div>

    <div class="w-full max-w-160 min-w-0 rounded-xl border border-neutral-200 bg-neutral-50 p-4 sm:p-6 flex flex-col gap-5">
      <div
        class="flex flex-col gap-4 min-w-0"
        aria-live="polite"
        aria-relevant="additions"
      >
        <div
          v-for="msg in messages"
          :key="msg.id"
          :class="[
            'w-full max-w-96 min-w-0 flex items-start gap-3',
            msg.outgoing ? 'self-end justify-end' : '',
          ]"
        >
          <div
            v-if="!msg.outgoing && msg.avatarSrc"
            class="avatar avatar-md shrink-0"
          >
            <img :src="msg.avatarSrc" :alt="msg.sender" class="avatar-img" />
            <span
              class="avatar-status avatar-status-md avatar-status-online"
              role="img"
              aria-label="Online"
            />
          </div>

          <div class="flex-1 min-w-0 flex flex-col gap-1.5">
            <div class="flex items-center gap-2 min-w-0">
              <span class="flex-1 text-sm font-medium text-neutral-700 leading-5 truncate">
                {{ msg.sender }}
              </span>
              <time class="text-xs font-normal text-neutral-600 leading-4 shrink-0">
                {{ msg.time }}
              </time>
            </div>

            <div
              :class="[
                'px-3 py-2 bg-white border border-neutral-200',
                msg.outgoing
                  ? 'rounded-tl-lg rounded-bl-lg rounded-br-lg'
                  : 'rounded-tr-lg rounded-bl-lg rounded-br-lg',
              ]"
            >
              <p class="text-base font-normal text-neutral-900 leading-6 text-left break-words">
                {{ msg.text }}
              </p>
            </div>

            <div
              v-if="!msg.outgoing && msg.reactions && msg.reactions.length > 0"
              class="flex items-center justify-end gap-1"
            >
              <button
                v-for="reaction in msg.reactions"
                :key="reaction.emoji"
                type="button"
                :aria-pressed="reaction.pressed"
                :aria-label="`${reaction.label}, ${reaction.count}`"
                :class="[
                  'h-6 px-2 py-0.5 rounded-2xl border inline-flex items-center justify-center gap-1 text-xs leading-none cursor-pointer transition focus-visible:outline-none focus-visible:focus-ring',
                  reaction.pressed
                    ? 'bg-brand-50 border-brand-200 text-brand-700 hover:bg-brand-100'
                    : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-100',
                ]"
                @click="toggleReaction(msg.id, reaction.emoji)"
              >
                <span aria-hidden="true">{{ reaction.emoji }}</span>
                <span
                  :class="['font-medium', reaction.pressed ? 'text-brand-700' : 'text-neutral-700']"
                >{{ reaction.count }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        v-if="isTyping"
        class="w-full max-w-96 min-w-0 flex items-start gap-3"
        role="status"
        :aria-label="`${props.typingSender} is typing`"
      >
        <div class="avatar avatar-md shrink-0">
          <img
            :src="props.typingAvatarSrc"
            :alt="props.typingSender"
            class="avatar-img"
          />
          <span
            class="avatar-status avatar-status-md avatar-status-online"
            role="img"
            aria-label="Online"
          />
        </div>
        <div class="flex-1 min-w-0 flex flex-col gap-1.5 items-start">
          <span class="text-sm font-medium text-neutral-700 leading-5">
            {{ props.typingSender }}
          </span>
          <div
            class="p-2.5 bg-white rounded-tr-lg rounded-bl-lg rounded-br-lg border border-neutral-200 inline-flex items-center gap-1"
            aria-hidden="true"
          >
            <span class="size-1.5 bg-neutral-600 rounded-full animate-bounce motion-reduce:animate-none" />
            <span class="size-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:150ms] motion-reduce:animate-none" />
            <span class="size-1.5 bg-neutral-600 rounded-full animate-bounce [animation-delay:300ms] motion-reduce:animate-none" />
          </div>
        </div>
      </div>

      <form
        class="flex items-center gap-3 pt-4 border-t border-neutral-200 min-w-0"
        @submit.prevent="send"
      >
        <label :for="inputId" class="sr-only">Message text</label>
        <div class="input-control input-md flex-1 min-w-0 w-auto px-3.5 bg-white">
          <input
            :id="inputId"
            v-model="draft"
            type="text"
            class="input-native min-w-0 flex-1"
            placeholder="Write a message..."
          />
        </div>
        <button type="submit" class="btn btn-md btn-primary shrink-0">Send</button>
      </form>
    </div>
  </div>
</template>
