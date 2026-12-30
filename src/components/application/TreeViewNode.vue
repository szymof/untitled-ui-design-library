<script setup lang="ts">
import { computed } from "vue";
import Icon from "@/components/foundations/Icon.vue";
import type { TreeCheckState, TreeGuideSegment, TreeNodeData } from "@/data/treeViews";

defineOptions({ name: "TreeViewNode" });

export interface Props {
  node: TreeNodeData;
  parentId: string | null;
  guides: TreeGuideSegment[];
  size: "sm" | "md";
  rich: boolean;
  interactive: boolean;
  showCheckboxes: boolean;
  showIcons: boolean;
  showDrag: boolean;
  focusedId: string | null;
  draggedId: string | null;
  dragOverId: string | null;
  getCheckState: (node: TreeNodeData) => TreeCheckState;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  toggleExpand: [node: TreeNodeData];
  toggleCheck: [node: TreeNodeData];
  select: [node: TreeNodeData];
  focusRow: [nodeId: string];
  rowKeydown: [event: KeyboardEvent, node: TreeNodeData, parentId: string | null];
  dragStart: [event: DragEvent, node: TreeNodeData, parentId: string | null];
  dragOver: [event: DragEvent, node: TreeNodeData, parentId: string | null];
  dragLeave: [event: DragEvent, node: TreeNodeData];
  drop: [event: DragEvent, node: TreeNodeData, parentId: string | null];
  dragEnd: [];
}>();

const hasChildren = computed(() => Boolean(props.node.children?.length));
const checkState = computed<TreeCheckState>(() => props.getCheckState(props.node));
const ariaChecked = computed<"true" | "false" | "mixed">(() =>
  checkState.value === "checked" ? "true" : checkState.value === "indeterminate" ? "mixed" : "false"
);

const isSelected = computed(
  () => (props.rich || props.interactive) && Boolean(props.node.selected)
);
const isCheckedOrMixed = computed(
  () => checkState.value === "checked" || checkState.value === "indeterminate"
);

const nodeIconName = computed<string | null>(() => {
  if (props.node.kind === "folder") return "files/files-37";
  if (props.node.kind === "attachment") return "files/files-47";
  if (props.node.kind === "file") return "files/files-04";
  return null;
});

const mediaSizeClass = computed(() => (props.size === "md" ? "size-5" : "size-4"));

const childGuides = computed<TreeGuideSegment[]>(() => {
  if (!props.rich) {
    return [...props.guides, "none"];
  }
  const ancestorGuides: TreeGuideSegment[] = props.guides.map(() => "line");
  return [...ancestorGuides, "branch"];
});

function handleRowClick() {
  if (!props.interactive) return;
  emit("focusRow", props.node.id);
  emit("select", props.node);
}

function handleToggleClick() {
  if (!props.interactive) return;
  emit("toggleExpand", props.node);
}

function handleCheckboxClick() {
  if (!props.interactive) return;
  emit("toggleCheck", props.node);
}

function handleRowKeydown(event: KeyboardEvent) {
  if (!props.interactive) return;
  emit("rowKeydown", event, props.node, props.parentId);
}
</script>

<template>
  <li
    role="treeitem"
    :aria-expanded="hasChildren ? String(Boolean(node.expanded)) : undefined"
    :aria-selected="String(isSelected)"
    data-tree-item
    :data-node-kind="node.kind"
    class="flex flex-col gap-0.5"
  >
    <div
      data-tree-row
      :data-node-id="node.id"
      :draggable="interactive && showDrag ? 'true' : undefined"
      :tabindex="interactive ? (focusedId === node.id ? 0 : -1) : undefined"
      :class="[
        'group/row self-stretch rounded-md flex items-center gap-2 transition',
        size === 'md' ? 'p-2' : 'px-2 py-1.5',
        isSelected ? 'bg-neutral-50' : 'hover:bg-neutral-50',
        interactive && 'cursor-pointer focus-visible:outline-none focus-visible:focus-ring',
        draggedId === node.id && 'opacity-50',
        dragOverId === node.id && 'ring-2 ring-brand-500',
      ]"
      @click="handleRowClick"
      @focus="interactive && emit('focusRow', node.id)"
      @keydown="handleRowKeydown"
      @dragstart="interactive && emit('dragStart', $event, node, parentId)"
      @dragover="interactive && emit('dragOver', $event, node, parentId)"
      @dragleave="interactive && emit('dragLeave', $event, node)"
      @drop="interactive && emit('drop', $event, node, parentId)"
      @dragend="interactive && emit('dragEnd')"
    >
      <!-- Guide columns must be direct children of [data-tree-row] for data-display.css elbows -->
      <span
        v-for="(guide, gIdx) in guides"
        :key="gIdx"
        :data-tree-guide="guide"
        :class="['w-4 shrink-0', guide !== 'none' && 'self-stretch']"
        aria-hidden="true"
      />

      <!-- Expand/collapse chevron (folders with children) or alignment spacer (leaves in rich mode) -->
      <template v-if="hasChildren">
        <button
          v-if="interactive"
          type="button"
          data-tree-toggle
          :aria-label="`${node.expanded ? 'Collapse' : 'Expand'} ${node.label}`"
          class="size-4 shrink-0 inline-flex items-center justify-center text-neutral-400 hover:text-neutral-700 rounded transition focus-visible:outline-none focus-visible:focus-ring"
          @click.stop="handleToggleClick"
          @keydown.space.stop
          @keydown.enter.stop
        >
          <Icon
            name="arrows/chevron-right"
            size="xs"
            :class="['transition-transform', node.expanded && 'rotate-90']"
          />
        </button>
        <span
          v-else
          class="size-4 shrink-0 inline-flex items-center justify-center text-neutral-400"
          aria-hidden="true"
        >
          <Icon
            name="arrows/chevron-right"
            size="xs"
            :class="[node.expanded && 'rotate-90']"
          />
        </span>
      </template>
      <span
        v-else-if="rich"
        class="size-4 shrink-0"
        aria-hidden="true"
      />

      <!-- Tri-state checkbox (full/rich mode) -->
      <template v-if="rich && showCheckboxes">
        <button
          v-if="interactive"
          type="button"
          role="checkbox"
          data-tree-checkbox
          :aria-label="`Toggle selection for ${node.label}`"
          :aria-checked="ariaChecked"
          :class="[
            'size-4 shrink-0 rounded-sm border inline-flex items-center justify-center transition focus-visible:outline-none focus-visible:focus-ring',
            isCheckedOrMixed
              ? 'bg-brand-600 border-brand-600 text-white'
              : 'bg-white border-neutral-300 text-transparent',
          ]"
          @click.stop="handleCheckboxClick"
          @keydown.space.stop
          @keydown.enter.stop
        >
          <Icon
            :name="checkState === 'indeterminate' ? 'general/minus' : 'general/check'"
            :size="12"
            :class="['size-3', checkState === 'unchecked' && 'opacity-0']"
          />
        </button>
        <span
          v-else
          aria-hidden="true"
          :class="[
            'size-4 shrink-0 rounded-sm border inline-flex items-center justify-center',
            isCheckedOrMixed
              ? 'bg-brand-600 border-brand-600 text-white'
              : 'bg-white border-neutral-300 text-transparent',
          ]"
        >
          <Icon
            :name="checkState === 'indeterminate' ? 'general/minus' : 'general/check'"
            :size="12"
            :class="['size-3', checkState === 'unchecked' && 'opacity-0']"
          />
        </span>
      </template>

      <!-- Row media (icon/avatar), label, and drag handle -->
      <div :class="['flex-1 min-w-0 flex items-center', size === 'md' ? 'gap-2' : 'gap-1.5']">
        <template v-if="rich && showIcons">
          <img
            v-if="node.kind === 'avatar' && node.avatar"
            :src="node.avatar"
            :alt="node.label"
            :class="[mediaSizeClass, 'shrink-0 rounded-full object-cover ring-1 ring-black/10']"
          />
          <Icon
            v-else-if="nodeIconName"
            :name="nodeIconName"
            :size="size === 'md' ? 'md' : 'sm'"
            :class="[mediaSizeClass, 'shrink-0 text-neutral-400']"
          />
        </template>

        <span class="flex-1 truncate text-neutral-700 text-sm font-semibold leading-5">
          {{ node.label }}
        </span>

        <span
          v-if="rich && showDrag"
          data-tree-drag
          :class="[
            'size-4 shrink-0 inline-flex items-center justify-center text-neutral-400 transition-opacity cursor-grab',
            isSelected ? 'opacity-100' : 'opacity-0 group-hover/row:opacity-100',
          ]"
          aria-hidden="true"
        >
          <Icon name="general/dots-grid" size="xs" />
        </span>
      </div>
    </div>

    <ul
      v-if="hasChildren"
      role="group"
      data-tree-children
      :class="['flex flex-col gap-0.5', !node.expanded && 'hidden']"
    >
      <TreeViewNode
        v-for="child in node.children"
        :key="child.id"
        :node="child"
        :parent-id="node.id"
        :guides="childGuides"
        :size="size"
        :rich="rich"
        :interactive="interactive"
        :show-checkboxes="showCheckboxes"
        :show-icons="showIcons"
        :show-drag="showDrag"
        :focused-id="focusedId"
        :dragged-id="draggedId"
        :drag-over-id="dragOverId"
        :get-check-state="getCheckState"
        @toggle-expand="emit('toggleExpand', $event)"
        @toggle-check="emit('toggleCheck', $event)"
        @select="emit('select', $event)"
        @focus-row="emit('focusRow', $event)"
        @row-keydown="(ev, n, pId) => emit('rowKeydown', ev, n, pId)"
        @drag-start="(ev, n, pId) => emit('dragStart', ev, n, pId)"
        @drag-over="(ev, n, pId) => emit('dragOver', ev, n, pId)"
        @drag-leave="(ev, n) => emit('dragLeave', ev, n)"
        @drop="(ev, n, pId) => emit('drop', ev, n, pId)"
        @drag-end="emit('dragEnd')"
      />
    </ul>
  </li>
</template>
