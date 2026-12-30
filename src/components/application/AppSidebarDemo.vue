<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

interface AccountOption {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

const accounts: AccountOption[] = [
  {
    id: "olivia",
    name: "Olivia Rhye",
    email: "olivia@untitledui.com",
    avatar: "/assets/avatars-users/Image.jpg",
  },
  {
    id: "sienna",
    name: "Sienna Hewitt",
    email: "sienna@untitledui.com",
    avatar: "/assets/avatars-users/Image-1.jpg",
  },
];

const folderItems = [
  { route: "Folders / View all", label: "View all", count: "18" },
  { route: "Folders / Recent", label: "Recent", count: "8" },
  { route: "Folders / Favorites", label: "Favorites", count: "6" },
  { route: "Folders / Shared", label: "Shared", count: "4" },
];

const activeRoute = ref<string>("Dashboard");
const foldersExpanded = ref<boolean>(true);
const bannerVisible = ref<boolean>(true);
const bannerStatus = ref<string>("");
const accountMenuOpen = ref<boolean>(false);
const selectedAccountId = ref<string>("olivia");
const rootRef = ref<HTMLElement | null>(null);

const selectedAccount = computed(
  () => accounts.find((a) => a.id === selectedAccountId.value) ?? accounts[0]
);

function selectRoute(route: string) {
  activeRoute.value = route;
}

function toggleFolders() {
  foldersExpanded.value = !foldersExpanded.value;
}

function dismissBanner(message = "Usage notice dismissed.") {
  bannerVisible.value = false;
  bannerStatus.value = message;
}

function restoreBanner() {
  bannerVisible.value = true;
  bannerStatus.value = "";
}

function toggleAccountMenu() {
  accountMenuOpen.value = !accountMenuOpen.value;
}

function switchAccount(id: string) {
  selectedAccountId.value = id;
  accountMenuOpen.value = false;
}

function handleDocumentClick(e: MouseEvent) {
  if (rootRef.value && !rootRef.value.contains(e.target as Node)) {
    accountMenuOpen.value = false;
  }
}

function handleDocumentKeydown(e: KeyboardEvent) {
  if (e.key === "Escape" && accountMenuOpen.value) {
    accountMenuOpen.value = false;
  }
}

onMounted(() => {
  document.addEventListener("click", handleDocumentClick);
  document.addEventListener("keydown", handleDocumentKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleDocumentClick);
  document.removeEventListener("keydown", handleDocumentKeydown);
});
</script>

<template>
  <div
    ref="rootRef"
    class="p-4 sm:p-6 rounded-xl border border-neutral-200 bg-neutral-50/70 flex flex-col md:flex-row items-start gap-6"
  >
    <aside
      aria-label="Interactive sidebar"
      class="w-full max-w-[296px] shrink-0 bg-white rounded-xl border border-neutral-200 shadow-xs p-4 flex flex-col justify-between gap-6"
    >
      <nav aria-label="Interactive sidebar links" class="flex flex-col gap-1">
        <button
          type="button"
          :aria-current="activeRoute === 'Home' ? 'page' : undefined"
          :class="[
            'px-3 py-2 rounded-md flex items-center gap-3 text-sm font-semibold text-left transition focus-visible:outline-none focus-visible:focus-ring',
            activeRoute === 'Home'
              ? 'bg-neutral-50 text-neutral-900'
              : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900',
          ]"
          @click="selectRoute('Home')"
        >
          <Icon name="general/home-line" size="md" :class="activeRoute === 'Home' ? 'text-neutral-700' : 'text-neutral-500'" />
          <span>Home</span>
        </button>

        <button
          type="button"
          :aria-current="activeRoute === 'Dashboard' ? 'page' : undefined"
          :class="[
            'px-3 py-2 rounded-md flex items-center gap-3 text-sm font-semibold text-left transition focus-visible:outline-none focus-visible:focus-ring',
            activeRoute === 'Dashboard'
              ? 'bg-neutral-50 text-neutral-900'
              : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900',
          ]"
          @click="selectRoute('Dashboard')"
        >
          <Icon name="charts/charts-01" size="md" :class="activeRoute === 'Dashboard' ? 'text-neutral-700' : 'text-neutral-500'" />
          <span>Dashboard</span>
        </button>

        <button
          type="button"
          :aria-current="activeRoute === 'Projects' ? 'page' : undefined"
          :class="[
            'px-3 py-2 rounded-md flex items-center gap-3 text-sm font-semibold text-left transition focus-visible:outline-none focus-visible:focus-ring',
            activeRoute === 'Projects'
              ? 'bg-neutral-50 text-neutral-900'
              : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900',
          ]"
          @click="selectRoute('Projects')"
        >
          <Icon name="files/files-01" size="md" :class="activeRoute === 'Projects' ? 'text-neutral-700' : 'text-neutral-500'" />
          <span>Projects</span>
        </button>

        <div class="flex flex-col gap-1">
          <button
            type="button"
            class="px-3 py-2 rounded-md flex items-center justify-between text-sm font-semibold text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900 text-left transition focus-visible:outline-none focus-visible:focus-ring"
            :aria-expanded="foldersExpanded"
            aria-controls="sidebar-demo-folders-panel"
            @click="toggleFolders"
          >
            <span class="flex items-center gap-3">
              <Icon name="files/files-02" size="md" class="text-neutral-500" />
              <span>Folders</span>
            </span>
            <svg
              :class="['size-4 text-neutral-500 transition-transform shrink-0', foldersExpanded && 'rotate-180']"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.67"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 7.5 5 5 5-5" />
            </svg>
          </button>

          <div
            v-show="foldersExpanded"
            id="sidebar-demo-folders-panel"
            class="pl-8 pr-1 flex flex-col gap-0.5"
          >
            <button
              v-for="folder in folderItems"
              :key="folder.route"
              type="button"
              :aria-current="activeRoute === folder.route ? 'page' : undefined"
              :class="[
                'px-3 py-1.5 rounded-md flex items-center justify-between text-sm font-medium text-left transition focus-visible:outline-none focus-visible:focus-ring',
                activeRoute === folder.route
                  ? 'bg-neutral-50 text-neutral-900 font-semibold'
                  : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900',
              ]"
              @click="selectRoute(folder.route)"
            >
              <span>{{ folder.label }}</span>
              <span class="badge badge-pill badge-sm badge-gray">{{ folder.count }}</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          :aria-current="activeRoute === 'Tasks' ? 'page' : undefined"
          :class="[
            'px-3 py-2 rounded-md flex items-center justify-between text-sm font-semibold text-left transition focus-visible:outline-none focus-visible:focus-ring',
            activeRoute === 'Tasks'
              ? 'bg-neutral-50 text-neutral-900'
              : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900',
          ]"
          @click="selectRoute('Tasks')"
        >
          <span class="flex items-center gap-3">
            <Icon name="general/check-square" size="md" :class="activeRoute === 'Tasks' ? 'text-neutral-700' : 'text-neutral-500'" />
            <span>Tasks</span>
          </span>
          <span class="badge badge-pill badge-sm badge-gray">8</span>
        </button>
      </nav>

      <div class="flex flex-col gap-4">
        <div
          v-if="bannerVisible"
          class="p-4 rounded-xl bg-neutral-50 border border-neutral-200 flex flex-col gap-3"
        >
          <div class="flex items-start justify-between gap-2">
            <p class="text-sm font-semibold text-neutral-900">Used space</p>
            <button
              type="button"
              class="btn-close-x btn-close-x-sm -mt-1 -mr-1 focus-visible:outline-none focus-visible:focus-ring"
              aria-label="Dismiss used space notice"
              @click="dismissBanner('Usage notice dismissed via close button.')"
            >
              <Icon name="general/x-close" size="sm" />
            </button>
          </div>
          <p class="text-sm text-neutral-600 leading-5">Your team has used 80% of your available space. Need more?</p>
          <div
            class="progress-track h-2"
            role="progressbar"
            aria-valuenow="80"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-label="Used space"
          >
            <div class="progress-fill w-[80%]"></div>
          </div>
          <div class="flex items-center gap-3 pt-1">
            <button
              type="button"
              class="btn btn-link-sm btn-link-gray focus-visible:outline-none focus-visible:focus-ring"
              @click="dismissBanner('Usage notice dismissed.')"
            >
              Dismiss
            </button>
            <a
              href="#upgrade"
              class="btn btn-link-sm btn-link-color focus-visible:outline-none focus-visible:focus-ring"
              @click.prevent="selectRoute('Billing / Upgrade plan')"
            >
              Upgrade plan
            </a>
          </div>
        </div>

        <div v-else class="flex flex-col gap-2">
          <p v-if="bannerStatus" role="status" class="text-xs text-neutral-500">{{ bannerStatus }}</p>
          <button
            type="button"
            class="btn btn-sm btn-secondary w-full"
            @click="restoreBanner"
          >
            Restore usage notice
          </button>
        </div>

        <div class="relative">
          <button
            type="button"
            class="w-full p-3 rounded-xl border border-neutral-200 flex items-center justify-between gap-2 hover:bg-neutral-50 text-left transition focus-visible:outline-none focus-visible:focus-ring"
            aria-haspopup="menu"
            :aria-expanded="accountMenuOpen"
            @click.stop="toggleAccountMenu"
          >
            <span class="flex items-center gap-2.5 min-w-0">
              <span class="avatar avatar-md shrink-0">
                <img :src="selectedAccount.avatar" :alt="selectedAccount.name" class="avatar-img" />
                <span class="avatar-status avatar-status-md avatar-status-online" aria-label="Online"></span>
              </span>
              <span class="flex flex-col min-w-0">
                <span class="text-sm font-semibold text-neutral-900 truncate">{{ selectedAccount.name }}</span>
                <span class="text-xs text-neutral-500 truncate">{{ selectedAccount.email }}</span>
              </span>
            </span>
            <svg class="size-4 text-neutral-400 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m7 13 3 3 3-3M7 7l3-3 3 3" />
            </svg>
          </button>

          <div
            v-if="accountMenuOpen"
            role="menu"
            aria-label="Account switcher menu"
            class="dropdown-menu absolute z-30 left-0 bottom-full mb-2 w-full"
          >
            <div class="py-1.5 border-b border-neutral-100">
              <button type="button" role="menuitem" class="dropdown-item w-full flex items-center justify-between text-left" @click="accountMenuOpen = false">
                <span class="flex items-center gap-2">
                  <Icon name="users/users-01" size="sm" class="text-neutral-500" />
                  <span>View profile</span>
                </span>
                <kbd class="text-xs text-neutral-400">⌘K→P</kbd>
              </button>
              <button type="button" role="menuitem" class="dropdown-item w-full flex items-center justify-between text-left" @click="accountMenuOpen = false">
                <span class="flex items-center gap-2">
                  <Icon name="general/settings-01" size="sm" class="text-neutral-500" />
                  <span>Account settings</span>
                </span>
                <kbd class="text-xs text-neutral-400">⌘S</kbd>
              </button>
              <button type="button" role="menuitem" class="dropdown-item w-full flex items-center justify-between text-left" @click="accountMenuOpen = false">
                <span class="flex items-center gap-2">
                  <Icon name="files/files-01" size="sm" class="text-neutral-500" />
                  <span>Documentation</span>
                </span>
              </button>
            </div>

            <div class="px-3.5 pt-2.5 pb-1">
              <span class="text-xs font-semibold text-neutral-500">Switch account</span>
            </div>

            <div class="px-2 pb-2 flex flex-col gap-1">
              <button
                v-for="account in accounts"
                :key="account.id"
                type="button"
                role="menuitemradio"
                :aria-checked="selectedAccountId === account.id"
                :class="[
                  'dropdown-item w-full px-2 py-2 rounded-lg flex items-center justify-between gap-2 text-left',
                  selectedAccountId === account.id && 'bg-neutral-50',
                ]"
                @click="switchAccount(account.id)"
              >
                <span class="flex items-center gap-2.5 min-w-0">
                  <span class="avatar avatar-sm shrink-0">
                    <img :src="account.avatar" :alt="account.name" class="avatar-img" />
                    <span class="avatar-status avatar-status-sm avatar-status-online" aria-label="Online"></span>
                  </span>
                  <span class="flex flex-col min-w-0">
                    <span class="text-sm font-semibold text-neutral-900 truncate">{{ account.name }}</span>
                    <span class="text-xs text-neutral-500 truncate">{{ account.email }}</span>
                  </span>
                </span>
                <span
                  v-if="selectedAccountId === account.id"
                  class="size-4 rounded-full bg-brand-600 inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <span class="size-1.5 rounded-full bg-white"></span>
                </span>
                <span
                  v-else
                  class="size-4 rounded-full border border-neutral-300 shrink-0"
                  aria-hidden="true"
                ></span>
              </button>
            </div>

            <div class="py-1.5 border-t border-neutral-100">
              <button type="button" role="menuitem" class="dropdown-item w-full flex items-center justify-between text-left" @click="accountMenuOpen = false">
                <span class="flex items-center gap-2">
                  <Icon name="general/log-out-01" size="sm" class="text-neutral-500" />
                  <span>Sign out</span>
                </span>
                <kbd class="text-xs text-neutral-400">⌥⇧Q</kbd>
              </button>
            </div>
          </div>
        </div>
      </div>
    </aside>

    <div class="flex-1 w-full bg-white rounded-xl border border-neutral-200 p-6 flex flex-col gap-2">
      <span class="text-xs font-semibold uppercase tracking-wider text-neutral-400">Active route</span>
      <p class="text-lg font-semibold text-neutral-900">{{ activeRoute }}</p>
      <p class="text-sm text-neutral-600">
        Click any sidebar item, toggle the Folders accordion, dismiss or restore the usage card, or switch accounts between Olivia Rhye and Sienna Hewitt.
      </p>
      <div class="mt-2 pt-3 border-t border-neutral-100 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
        <span>Active account:</span>
        <strong class="text-neutral-800">{{ selectedAccount.name }}</strong>
      </div>
    </div>
  </div>
</template>
