<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export interface DropdownMenuItem {
  id: string;
  label: string;
  icon?: string;
  shortcut?: string;
  dividerBefore?: boolean;
  disabled?: boolean;
  destructive?: boolean;
}

export interface Props {
  triggerVariant?: "button" | "icon" | "avatar";
  triggerLabel?: string;
  avatarSrc?: string;
  headerName?: string;
  headerEmail?: string;
  headerAvatarSrc?: string;
  headerAvatarAlt?: string;
  headerStatus?: "online" | "offline";
  align?: "left" | "right";
  items: DropdownMenuItem[];
}

const props = withDefaults(defineProps<Props>(), {
  triggerVariant: "button",
  triggerLabel: "Account",
  align: "left",
});

const emit = defineEmits<{
  select: [id: string];
}>();

const open = ref(false);
const activeIndex = ref<number>(-1);
const rootRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLButtonElement | null>(null);
const itemRefs = ref<(HTMLButtonElement | null)[]>([]);
const menuId = `dd-menu-${useId()}`;

const menuSections = computed(() => {
  const sections: Array<Array<{ item: DropdownMenuItem; flatIndex: number }>> = [];
  let current: Array<{ item: DropdownMenuItem; flatIndex: number }> = [];

  props.items.forEach((item, flatIndex) => {
    if (item.dividerBefore && current.length > 0) {
      sections.push(current);
      current = [];
    }
    current.push({ item, flatIndex });
  });

  if (current.length > 0) {
    sections.push(current);
  }

  return sections;
});

function setItemRef(el: unknown, i: number) {
  itemRefs.value[i] = el as HTMLButtonElement | null;
}

function getEnabledItems() {
  return itemRefs.value
    .slice(0, props.items.length)
    .map((el, idx) => ({ el, idx }))
    .filter((x): x is { el: HTMLButtonElement; idx: number } => Boolean(x.el && !x.el.disabled));
}

async function openMenu(focusLast = false) {
  open.value = true;
  await nextTick();
  const enabled = getEnabledItems();
  if (enabled.length > 0) {
    const target = focusLast ? enabled[enabled.length - 1] : enabled[0];
    activeIndex.value = target.idx;
    target.el.focus();
  } else {
    activeIndex.value = -1;
  }
}

function close(restoreFocus = false) {
  if (!open.value && !restoreFocus) return;
  open.value = false;
  activeIndex.value = -1;
  if (restoreFocus) {
    triggerRef.value?.focus();
  }
}

async function toggle() {
  if (open.value) {
    close(false);
  } else {
    await openMenu(false);
  }
}

function choose(item: DropdownMenuItem) {
  if (item.disabled) return;
  emit("select", item.id);
  close(true);
}

async function onTriggerKeydown(e: KeyboardEvent) {
  if (e.key === "ArrowDown" && !open.value) {
    e.preventDefault();
    await openMenu(false);
  } else if (e.key === "ArrowUp" && !open.value) {
    e.preventDefault();
    await openMenu(true);
  } else if (e.key === "Escape" && open.value) {
    e.preventDefault();
    close(true);
  }
}

function onMenuKeydown(e: KeyboardEvent) {
  if (e.key === "Enter" || e.key === " ") {
    if (e.repeat) {
      e.preventDefault();
    }
    return;
  }

  if (e.key === "Escape") {
    e.preventDefault();
    close(true);
    return;
  }

  if (e.key === "Tab") {
    close(false);
    return;
  }

  const enabled = getEnabledItems();
  if (enabled.length === 0) return;

  const currentPos = enabled.findIndex((x) => x.el === document.activeElement);
  let targetPos = currentPos;

  if (e.key === "ArrowDown") {
    e.preventDefault();
    targetPos = (currentPos + 1) % enabled.length;
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    targetPos = (currentPos - 1 + enabled.length) % enabled.length;
  } else if (e.key === "Home") {
    e.preventDefault();
    targetPos = 0;
  } else if (e.key === "End") {
    e.preventDefault();
    targetPos = enabled.length - 1;
  } else {
    return;
  }

  activeIndex.value = enabled[targetPos].idx;
  enabled[targetPos].el.focus();
}

function handleClickOutside(e: MouseEvent) {
  if (rootRef.value && !rootRef.value.contains(e.target as Node)) {
    close(false);
  }
}

onMounted(() => document.addEventListener("click", handleClickOutside));
onBeforeUnmount(() => document.removeEventListener("click", handleClickOutside));
</script>

<template>
  <div ref="rootRef" class="relative inline-block">
    <button
      v-if="triggerVariant === 'button'"
      ref="triggerRef"
      type="button"
      class="btn btn-md btn-secondary"
      aria-haspopup="menu"
      :aria-expanded="open"
      :aria-controls="menuId"
      @click="toggle"
      @keydown="onTriggerKeydown"
    >
      <span>{{ triggerLabel }}</span>
      <Icon name="arrows/arrows-50" size="sm" class="text-neutral-500" />
    </button>

    <button
      v-else-if="triggerVariant === 'icon'"
      ref="triggerRef"
      type="button"
      class="btn-utility"
      :aria-label="triggerLabel"
      aria-haspopup="menu"
      :aria-expanded="open"
      :aria-controls="menuId"
      @click="toggle"
      @keydown="onTriggerKeydown"
    >
      <Icon name="general/dots-vertical" size="md" />
    </button>

    <button
      v-else
      ref="triggerRef"
      type="button"
      class="avatar avatar-md avatar-trigger"
      :aria-label="triggerLabel"
      aria-haspopup="menu"
      :aria-expanded="open"
      :aria-controls="menuId"
      @click="toggle"
      @keydown="onTriggerKeydown"
    >
      <img v-if="avatarSrc" :src="avatarSrc" :alt="triggerLabel" class="avatar-img" />
      <Icon v-else name="users/users-08" size="sm" />
    </button>

    <div
      v-show="open"
      :id="menuId"
      role="menu"
      :aria-activedescendant="activeIndex >= 0 ? `${menuId}-item-${activeIndex}` : undefined"
      :class="['dropdown-menu absolute z-30 mt-2 w-60', align === 'right' ? 'right-0' : 'left-0']"
      @keydown="onMenuKeydown"
    >
      <div v-if="headerName" class="dropdown-header">
        <div v-if="headerAvatarSrc" class="avatar-label-group w-full min-w-0">
          <div class="avatar avatar-md">
            <img :src="headerAvatarSrc" :alt="headerAvatarAlt || headerName" class="avatar-img" />
            <span
              v-if="headerStatus"
              :class="[
                'avatar-status avatar-status-md',
                headerStatus === 'online' ? 'avatar-status-online' : 'avatar-status-offline',
              ]"
              aria-hidden="true"
            />
          </div>
          <div class="flex min-w-0 flex-col">
            <div class="truncate body-sm font-semibold text-neutral-900">{{ headerName }}</div>
            <div v-if="headerEmail" class="truncate body-xs text-neutral-500">{{ headerEmail }}</div>
          </div>
        </div>
        <template v-else>
          <div class="truncate body-sm font-semibold text-neutral-900">{{ headerName }}</div>
          <div v-if="headerEmail" class="truncate body-xs text-neutral-600">{{ headerEmail }}</div>
        </template>
      </div>
      <template v-for="(section, sIdx) in menuSections" :key="sIdx">
        <div v-if="sIdx > 0" class="dropdown-divider" role="separator" />
        <div class="dropdown-section">
          <button
            v-for="{ item, flatIndex } in section"
            :id="`${menuId}-item-${flatIndex}`"
            :key="item.id"
            :ref="(el) => setItemRef(el, flatIndex)"
            type="button"
            role="menuitem"
            :tabindex="activeIndex === flatIndex && !item.disabled ? 0 : -1"
            :disabled="item.disabled"
            :class="[
              'dropdown-item w-full justify-between',
              item.destructive && !item.disabled && 'text-error-600 hover:bg-error-50 hover:text-error-700 focus-visible:bg-error-50 focus-visible:focus-ring-error',
              activeIndex === flatIndex && !item.disabled && (item.destructive ? 'bg-error-50' : 'bg-neutral-50'),
            ]"
            @click="choose(item)"
          >
            <span class="flex min-w-0 items-center gap-2">
              <Icon
                v-if="item.icon"
                :name="item.icon"
                size="sm"
                :class="[
                  item.disabled
                    ? 'text-neutral-400'
                    : item.destructive
                      ? 'text-error-600'
                      : 'text-neutral-500',
                ]"
              />
              <span class="truncate">{{ item.label }}</span>
            </span>
            <kbd v-if="item.shortcut" class="dropdown-shortcut shrink-0 font-sans">{{ item.shortcut }}</kbd>
          </button>
        </div>
      </template>
    </div>
  </div>
</template>
