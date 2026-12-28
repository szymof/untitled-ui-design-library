<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, useId } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export interface DropdownMenuItem {
  id: string;
  label: string;
  icon?: string;
  shortcut?: string;
  dividerBefore?: boolean;
  disabled?: boolean;
}

export interface Props {
  triggerVariant?: "button" | "icon" | "avatar";
  triggerLabel?: string;
  avatarSrc?: string;
  headerName?: string;
  headerEmail?: string;
  align?: "left" | "right";
  items: DropdownMenuItem[];
}

withDefaults(defineProps<Props>(), {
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
const itemRefs = ref<(HTMLButtonElement | null)[]>([]);
const menuId = `dd-menu-${useId()}`;

function setItemRef(el: unknown, i: number) {
  itemRefs.value[i] = el as HTMLButtonElement | null;
}

async function toggle() {
  open.value = !open.value;
  if (open.value) {
    activeIndex.value = 0;
    await nextTick();
    itemRefs.value[0]?.focus();
  } else {
    activeIndex.value = -1;
  }
}

function close() {
  open.value = false;
  activeIndex.value = -1;
}

function choose(item: DropdownMenuItem) {
  if (item.disabled) return;
  emit("select", item.id);
  close();
}

async function onTriggerKeydown(e: KeyboardEvent) {
  if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
    if (!open.value) {
      e.preventDefault();
      open.value = true;
      activeIndex.value = 0;
      await nextTick();
      itemRefs.value[0]?.focus();
    }
  } else if (e.key === "Escape") {
    close();
  }
}

function onMenuKeydown(e: KeyboardEvent) {
  const enabled = itemRefs.value
    .map((el, idx) => ({ el, idx }))
    .filter((x): x is { el: HTMLButtonElement; idx: number } => Boolean(x.el && !x.el.disabled));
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
  } else if (e.key === "Escape") {
    e.preventDefault();
    close();
    return;
  } else {
    return;
  }

  activeIndex.value = enabled[targetPos].idx;
  enabled[targetPos].el.focus();
}

function handleClickOutside(e: MouseEvent) {
  if (rootRef.value && !rootRef.value.contains(e.target as Node)) {
    close();
  }
}

onMounted(() => document.addEventListener("click", handleClickOutside));
onBeforeUnmount(() => document.removeEventListener("click", handleClickOutside));
</script>

<template>
  <div ref="rootRef" class="relative inline-block">
    <button
      v-if="triggerVariant === 'button'"
      type="button"
      class="btn btn-md btn-secondary"
      aria-haspopup="menu"
      :aria-expanded="open"
      :aria-controls="menuId"
      @click="toggle"
      @keydown="onTriggerKeydown"
    >
      <span>{{ triggerLabel }}</span>
      <Icon name="arrows/arrows-50" size="sm" />
    </button>

    <button
      v-else-if="triggerVariant === 'icon'"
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
        <div class="truncate body-sm font-semibold text-neutral-900">{{ headerName }}</div>
        <div v-if="headerEmail" class="truncate body-xs text-neutral-600">{{ headerEmail }}</div>
      </div>
      <div class="dropdown-section">
        <template v-for="(item, i) in items" :key="item.id">
          <div v-if="item.dividerBefore" class="dropdown-divider" role="separator" />
          <button
            :id="`${menuId}-item-${i}`"
            :ref="(el) => setItemRef(el, i)"
            type="button"
            role="menuitem"
            :tabindex="activeIndex === i ? 0 : -1"
            :disabled="item.disabled"
            :class="['dropdown-item w-full justify-between', activeIndex === i && 'bg-neutral-50']"
            @click="choose(item)"
          >
            <span class="flex items-center gap-2">
              <Icon v-if="item.icon" :name="item.icon" size="sm" class="text-neutral-500" />
              <span>{{ item.label }}</span>
            </span>
            <kbd v-if="item.shortcut" class="dropdown-shortcut">{{ item.shortcut }}</kbd>
          </button>
        </template>
      </div>
    </div>
  </div>
</template>
