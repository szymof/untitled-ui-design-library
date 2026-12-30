<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

interface CardMenuItem {
  id: string;
  label: string;
  destructive?: boolean;
}

interface DemoCardConfig {
  id: "team" | "user";
  title: string;
  badgeText: string;
  description: string;
  avatarSrc?: string;
  secondaryLabel: string;
  secondaryAnnouncement: string;
  primaryLabel: string;
  loadingLabel: string;
  primaryAnnouncement: string;
  menuLabel: string;
  menuItems: CardMenuItem[];
  bodyText: string;
}

const cards: DemoCardConfig[] = [
  {
    id: "team",
    title: "Team members",
    badgeText: "10/20 seats",
    description: "Manage your team members and their account permissions here.",
    secondaryLabel: "Export CSV",
    secondaryAnnouncement: "Exported team members to CSV.",
    primaryLabel: "Invite member",
    loadingLabel: "Inviting...",
    primaryAnnouncement: "Invitation sent to a new team member.",
    menuLabel: "Team actions",
    menuItems: [
      { id: "manage-roles", label: "Manage roles" },
      { id: "seat-billing", label: "Seat billing" },
      { id: "archive-team", label: "Archive team", destructive: true },
    ],
    bodyText: "Card body content (e.g., team member table rows).",
  },
  {
    id: "user",
    title: "Olivia Rhye",
    badgeText: "New user",
    description: "olivia@untitledui.com",
    avatarSrc: "/assets/avatars-users/Image.jpg",
    secondaryLabel: "Message",
    secondaryAnnouncement: "Opened message thread for Olivia Rhye.",
    primaryLabel: "Approve user",
    loadingLabel: "Saving...",
    primaryAnnouncement: "Approved Olivia Rhye.",
    menuLabel: "User actions",
    menuItems: [
      { id: "view-profile", label: "View profile" },
      { id: "reset-password", label: "Reset password" },
      { id: "suspend-user", label: "Suspend user", destructive: true },
    ],
    bodyText: "Card body content (e.g., user permissions or activity summary).",
  },
];

const LOADING_DURATION_MS = 1500;

const openMenuId = ref<string | null>(null);
const loadingState = reactive<Record<string, boolean>>({
  team: false,
  user: false,
});
const statusMessage = ref<string>("No actions triggered yet.");
const statusTone = ref<"neutral" | "error">("neutral");

const rootRef = ref<HTMLElement | null>(null);
const dropdownRefs = reactive<Record<string, HTMLElement | null>>({});
const triggerRefs = reactive<Record<string, HTMLButtonElement | null>>({});
const menuItemRefs = reactive<Record<string, (HTMLButtonElement | null)[]>>({
  team: [],
  user: [],
});
const loadingTimers = new Map<string, ReturnType<typeof setTimeout>>();

function setDropdownRef(el: unknown, cardId: string) {
  dropdownRefs[cardId] = el instanceof HTMLElement ? el : null;
}

function setTriggerRef(el: unknown, cardId: string) {
  triggerRefs[cardId] = el instanceof HTMLButtonElement ? el : null;
}

function setMenuItemRef(el: unknown, cardId: string, index: number) {
  if (!menuItemRefs[cardId]) {
    menuItemRefs[cardId] = [];
  }
  menuItemRefs[cardId][index] = el instanceof HTMLButtonElement ? el : null;
}

function announce(message: string, tone: "neutral" | "error" = "neutral") {
  statusMessage.value = message;
  statusTone.value = tone;
}

function handleSecondaryAction(card: DemoCardConfig) {
  announce(card.secondaryAnnouncement, "neutral");
}

function handlePrimaryAction(card: DemoCardConfig) {
  if (loadingState[card.id]) return;

  loadingState[card.id] = true;
  announce(`${card.loadingLabel}`, "neutral");

  const existingTimer = loadingTimers.get(card.id);
  if (existingTimer) clearTimeout(existingTimer);

  const timer = setTimeout(() => {
    loadingState[card.id] = false;
    loadingTimers.delete(card.id);
    announce(card.primaryAnnouncement, "neutral");
  }, LOADING_DURATION_MS);

  loadingTimers.set(card.id, timer);
}

function closeMenu(returnFocus = false) {
  const previousId = openMenuId.value;
  if (!previousId) return;
  openMenuId.value = null;
  if (returnFocus) {
    triggerRefs[previousId]?.focus();
  }
}

function focusMenuItem(cardId: string, index: number) {
  const items = menuItemRefs[cardId]?.filter((el): el is HTMLButtonElement => Boolean(el)) ?? [];
  if (items.length === 0) return;
  const normalized = ((index % items.length) + items.length) % items.length;
  items[normalized]?.focus();
}

async function toggleMenu(cardId: string) {
  if (openMenuId.value === cardId) {
    closeMenu(false);
    return;
  }
  openMenuId.value = cardId;
  await nextTick();
  focusMenuItem(cardId, 0);
}

async function onTriggerKeydown(event: KeyboardEvent, cardId: string) {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    if (openMenuId.value !== cardId) {
      openMenuId.value = cardId;
      await nextTick();
    }
    focusMenuItem(cardId, 0);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    const card = cards.find((c) => c.id === cardId);
    const lastIndex = card ? card.menuItems.length - 1 : 0;
    if (openMenuId.value !== cardId) {
      openMenuId.value = cardId;
      await nextTick();
    }
    focusMenuItem(cardId, lastIndex);
  } else if (event.key === "Escape" && openMenuId.value === cardId) {
    event.preventDefault();
    closeMenu(true);
  }
}

function onMenuKeydown(event: KeyboardEvent, card: DemoCardConfig, index: number) {
  const total = card.menuItems.length;
  if (event.key === "ArrowDown") {
    event.preventDefault();
    focusMenuItem(card.id, (index + 1) % total);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    focusMenuItem(card.id, (index - 1 + total) % total);
  } else if (event.key === "Home") {
    event.preventDefault();
    focusMenuItem(card.id, 0);
  } else if (event.key === "End") {
    event.preventDefault();
    focusMenuItem(card.id, total - 1);
  } else if (event.key === "Escape") {
    event.preventDefault();
    closeMenu(true);
  } else if (event.key === "Tab") {
    openMenuId.value = null;
  }
}

function handleMenuSelect(card: DemoCardConfig, item: CardMenuItem) {
  const prefix = item.destructive ? "Destructive action selected" : "Selected";
  announce(`${prefix}: ${item.label} (${card.title}).`, item.destructive ? "error" : "neutral");
  closeMenu(true);
}

function handleDocumentClick(event: MouseEvent) {
  if (!openMenuId.value) return;
  const activeWrapper = dropdownRefs[openMenuId.value];
  const target = event.target;
  if (activeWrapper && target instanceof Node && !activeWrapper.contains(target)) {
    openMenuId.value = null;
  }
}

onMounted(() => {
  document.addEventListener("click", handleDocumentClick);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleDocumentClick);
  loadingTimers.forEach((timer) => clearTimeout(timer));
  loadingTimers.clear();
});
</script>

<template>
  <div
    ref="rootRef"
    class="flex min-w-0 flex-col gap-6 rounded-xl border border-neutral-200/80 bg-neutral-50 p-4 sm:p-6"
  >
    <article
      v-for="card in cards"
      :key="card.id"
      class="min-w-0 rounded-xl border border-neutral-200 bg-white shadow-xs"
    >
      <div
        class="flex min-w-0 flex-col gap-4 border-b border-neutral-200 px-6 py-5 sm:flex-row sm:items-start sm:justify-between"
      >
        <div class="flex flex-1 min-w-0 items-start gap-3">
          <span v-if="card.avatarSrc" class="avatar avatar-lg shrink-0">
            <img :src="card.avatarSrc" :alt="card.title" class="avatar-img" loading="lazy" decoding="async" />
          </span>
          <div :class="['flex flex-1 min-w-0 flex-col', !card.avatarSrc && 'gap-0.5']">
            <div class="flex min-w-0 flex-wrap items-center gap-1.5">
              <h3 class="text-base font-semibold leading-6 text-neutral-900">{{ card.title }}</h3>
              <span class="badge badge-square badge-sm badge-gray badge-modern">{{ card.badgeText }}</span>
            </div>
            <p class="min-w-0 text-sm font-normal leading-5 text-neutral-600">{{ card.description }}</p>
          </div>
        </div>

        <div class="flex shrink-0 items-center gap-4">
          <div class="flex items-center gap-3">
            <button
              type="button"
              class="btn btn-sm btn-secondary whitespace-nowrap"
              @click="handleSecondaryAction(card)"
            >
              {{ card.secondaryLabel }}
            </button>

            <button
              type="button"
              class="btn btn-sm btn-primary whitespace-nowrap"
              :disabled="loadingState[card.id]"
              :aria-busy="loadingState[card.id] ? 'true' : undefined"
              @click="handlePrimaryAction(card)"
            >
              <svg
                v-if="loadingState[card.id]"
                class="size-5 shrink-0 loading-spinner"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5C14.1421 17.5 17.5 14.1421 17.5 10"
                  stroke="currentColor"
                  stroke-width="1.67"
                  stroke-linecap="round"
                />
              </svg>
              <span>{{ loadingState[card.id] ? card.loadingLabel : card.primaryLabel }}</span>
            </button>
          </div>

          <div :ref="(el) => setDropdownRef(el, card.id)" class="relative shrink-0">
            <button
              :ref="(el) => setTriggerRef(el, card.id)"
              type="button"
              class="rounded-lg p-1.5 text-neutral-400 transition hover:bg-neutral-50 hover:text-neutral-600 focus-visible:outline-none focus-visible:focus-ring"
              :aria-label="card.menuLabel"
              :aria-expanded="openMenuId === card.id ? 'true' : 'false'"
              aria-haspopup="menu"
              :aria-controls="`card-header-menu-${card.id}`"
              @click="toggleMenu(card.id)"
              @keydown="onTriggerKeydown($event, card.id)"
            >
              <Icon name="general/dots-vertical" size="md" />
            </button>

            <div
              v-show="openMenuId === card.id"
              :id="`card-header-menu-${card.id}`"
              role="menu"
              :aria-label="card.menuLabel"
              class="dropdown-menu absolute right-0 top-full z-20 mt-2 py-1"
            >
              <button
                v-for="(item, index) in card.menuItems"
                :key="item.id"
                :ref="(el) => setMenuItemRef(el, card.id, index)"
                type="button"
                role="menuitem"
                tabindex="-1"
                :class="[
                  'dropdown-item w-full text-left',
                  item.destructive &&
                    'text-error-600 hover:bg-error-50 hover:text-error-700 focus-visible:bg-error-50 focus-visible:shadow-[inset_0_0_0_2px_var(--color-error-500)]',
                ]"
                @click="handleMenuSelect(card, item)"
                @keydown="onMenuKeydown($event, card, index)"
              >
                {{ item.label }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="px-6 py-4 text-sm text-neutral-500">{{ card.bodyText }}</div>
    </article>

    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      :class="[
        'flex items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-sm',
        statusTone === 'error'
          ? 'border-error-200 bg-error-50 text-error-700'
          : 'border-neutral-200 bg-white text-neutral-600',
      ]"
    >
      <span>
        <span class="font-medium text-neutral-900">Last action:</span>
        {{ " " + statusMessage }}
      </span>
      <button
        v-if="statusMessage !== 'No actions triggered yet.'"
        type="button"
        class="shrink-0 rounded-md px-2 py-0.5 text-xs font-medium text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:focus-ring"
        @click="announce('No actions triggered yet.', 'neutral')"
      >
        Clear
      </button>
    </div>
  </div>
</template>
