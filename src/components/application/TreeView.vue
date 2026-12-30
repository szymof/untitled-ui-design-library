<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import TreeViewNode from "./TreeViewNode.vue";
import {
  INITIAL_TREE_NODES,
  cloneTreeNodes,
  getTreeNodeCheckState,
  type TreeNodeData,
} from "@/data/treeViews";

export interface Props {
  initialNodes?: TreeNodeData[];
  size?: "sm" | "md";
  rich?: boolean;
  showControls?: boolean;
  showStatePanel?: boolean;
  interactive?: boolean;
  ariaLabel?: string;
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  size: "sm",
  rich: true,
  showControls: true,
  showStatePanel: true,
  interactive: undefined,
  ariaLabel: undefined,
  class: "",
});

const INITIAL_STATUS = "Ready — click a chevron, checkbox, or drag a row.";

const nodes = ref<TreeNodeData[]>(cloneTreeNodes(props.initialNodes ?? INITIAL_TREE_NODES));
const currentSize = ref<"sm" | "md">(props.size);
const showCheckboxes = ref(true);
const showIcons = ref(true);
const showLines = ref(true);
const showDrag = ref(true);
const statusMessage = ref(INITIAL_STATUS);
const focusedId = ref<string | null>(nodes.value[0]?.id ?? null);
const treeRootRef = ref<HTMLUListElement | null>(null);

const draggedState = ref<{ id: string; parentId: string | null; label: string } | null>(null);
const dragOverId = ref<string | null>(null);

const isInteractive = computed(() => props.interactive ?? props.showControls);

const effectiveShowCheckboxes = computed(() => (props.showControls ? showCheckboxes.value : true));
const effectiveShowIcons = computed(() => (props.showControls ? showIcons.value : true));
const effectiveShowLines = computed(() => (props.showControls ? showLines.value : true));
const effectiveShowDrag = computed(() => (props.showControls ? showDrag.value : true));

const resolvedAriaLabel = computed(
  () => props.ariaLabel ?? `${props.rich ? "Full" : "Minimal"} ${currentSize.value} tree view`
);

watch(
  () => props.size,
  (nextSize) => {
    currentSize.value = nextSize;
  }
);

function countCheckedNodes(list: TreeNodeData[]): number {
  let count = 0;
  for (const node of list) {
    if (getTreeNodeCheckState(node) === "checked") {
      count += 1;
    }
    if (node.children?.length) {
      count += countCheckedNodes(node.children);
    }
  }
  return count;
}

const checkedCount = computed(() => countCheckedNodes(nodes.value));
const checkedCountLabel = computed(
  () => `${checkedCount.value} ${checkedCount.value === 1 ? "item" : "items"} checked`
);

function setSubtreeChecked(node: TreeNodeData, checked: boolean) {
  node.checked = checked;
  if (node.children?.length) {
    for (const child of node.children) {
      setSubtreeChecked(child, checked);
    }
  }
}

function setAllExpanded(list: TreeNodeData[], expanded: boolean) {
  for (const node of list) {
    if (node.children?.length) {
      node.expanded = expanded;
      setAllExpanded(node.children, expanded);
    }
  }
}

function findNodeById(list: TreeNodeData[], id: string): TreeNodeData | null {
  for (const node of list) {
    if (node.id === id) return node;
    if (node.children?.length) {
      const found = findNodeById(node.children, id);
      if (found) return found;
    }
  }
  return null;
}

function getSiblingList(parentId: string | null): TreeNodeData[] | null {
  if (parentId === null) return nodes.value;
  return findNodeById(nodes.value, parentId)?.children ?? null;
}

function flattenVisible(
  list: TreeNodeData[],
  parentId: string | null = null
): Array<{ id: string; node: TreeNodeData; parentId: string | null }> {
  const result: Array<{ id: string; node: TreeNodeData; parentId: string | null }> = [];
  for (const node of list) {
    result.push({ id: node.id, node, parentId });
    if (node.children?.length && node.expanded) {
      result.push(...flattenVisible(node.children, node.id));
    }
  }
  return result;
}

function focusNodeById(nodeId: string) {
  focusedId.value = nodeId;
  nextTick(() => {
    const escaped = typeof CSS !== "undefined" && CSS.escape ? CSS.escape(nodeId) : nodeId;
    const row = treeRootRef.value?.querySelector<HTMLElement>(`[data-tree-row][data-node-id="${escaped}"]`);
    row?.focus();
  });
}

function setSize(size: "sm" | "md") {
  currentSize.value = size;
  statusMessage.value = `Switched density to ${size}.`;
}

function expandAll() {
  setAllExpanded(nodes.value, true);
  statusMessage.value = "Expanded all folders.";
}

function collapseAll() {
  setAllExpanded(nodes.value, false);
  if (focusedId.value) {
    const visible = flattenVisible(nodes.value);
    if (!visible.some((item) => item.id === focusedId.value)) {
      focusedId.value = visible[0]?.id ?? null;
    }
  }
  statusMessage.value = "Collapsed all folders.";
}

function resetTree() {
  nodes.value = cloneTreeNodes(props.initialNodes ?? INITIAL_TREE_NODES);
  currentSize.value = props.size;
  showCheckboxes.value = true;
  showIcons.value = true;
  showLines.value = true;
  showDrag.value = true;
  draggedState.value = null;
  dragOverId.value = null;
  focusedId.value = nodes.value[0]?.id ?? null;
  statusMessage.value = "Reset tree to initial state.";
}

function handleToggleExpand(node: TreeNodeData) {
  if (!node.children?.length) return;
  const next = !node.expanded;
  node.expanded = next;
  statusMessage.value = `${next ? "Expanded" : "Collapsed"} "${node.label}".`;
}

function handleToggleCheck(node: TreeNodeData) {
  const nextChecked = getTreeNodeCheckState(node) !== "checked";
  setSubtreeChecked(node, nextChecked);
  statusMessage.value = `${nextChecked ? "Checked" : "Unchecked"} "${node.label}".`;
}

function handleSelect(node: TreeNodeData) {
  const next = !node.selected;
  node.selected = next;
  statusMessage.value = `${next ? "Selected" : "Deselected"} "${node.label}".`;
}

function handleFocusRow(nodeId: string) {
  focusedId.value = nodeId;
}

function handleRowKeydown(event: KeyboardEvent, node: TreeNodeData, parentId: string | null) {
  const visible = flattenVisible(nodes.value);
  const currentIndex = visible.findIndex((entry) => entry.id === node.id);
  if (currentIndex === -1) return;

  if (event.key === "ArrowDown") {
    event.preventDefault();
    const next = visible[Math.min(currentIndex + 1, visible.length - 1)];
    if (next) focusNodeById(next.id);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    const prev = visible[Math.max(currentIndex - 1, 0)];
    if (prev) focusNodeById(prev.id);
  } else if (event.key === "Home") {
    event.preventDefault();
    if (visible[0]) focusNodeById(visible[0].id);
  } else if (event.key === "End") {
    event.preventDefault();
    const last = visible[visible.length - 1];
    if (last) focusNodeById(last.id);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    if (node.children?.length && !node.expanded) {
      node.expanded = true;
      statusMessage.value = `Expanded "${node.label}".`;
    } else if (node.children?.length && node.expanded && node.children[0]) {
      focusNodeById(node.children[0].id);
    }
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    if (node.children?.length && node.expanded) {
      node.expanded = false;
      statusMessage.value = `Collapsed "${node.label}".`;
    } else if (parentId !== null) {
      focusNodeById(parentId);
    }
  } else if ((event.key === " " || event.key === "Enter") && event.target === event.currentTarget) {
    event.preventDefault();
    handleSelect(node);
  }
}

function handleDragStart(event: DragEvent, node: TreeNodeData, parentId: string | null) {
  if (!isInteractive.value || !effectiveShowDrag.value) {
    event.preventDefault();
    return;
  }
  draggedState.value = { id: node.id, parentId, label: node.label };
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", node.label);
  }
}

function handleDragOver(event: DragEvent, node: TreeNodeData, parentId: string | null) {
  const dragged = draggedState.value;
  if (!dragged || dragged.id === node.id || dragged.parentId !== parentId) return;
  event.preventDefault();
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = "move";
  }
  dragOverId.value = node.id;
}

function handleDragLeave(event: DragEvent, node: TreeNodeData) {
  const currentTarget = event.currentTarget as HTMLElement | null;
  const relatedTarget = event.relatedTarget as Node | null;
  if (currentTarget && relatedTarget && currentTarget.contains(relatedTarget)) return;
  if (dragOverId.value === node.id) {
    dragOverId.value = null;
  }
}

function handleDrop(event: DragEvent, node: TreeNodeData, parentId: string | null) {
  const dragged = draggedState.value;
  dragOverId.value = null;
  if (!dragged || dragged.id === node.id || dragged.parentId !== parentId) return;

  event.preventDefault();
  const siblings = getSiblingList(parentId);
  if (!siblings) return;

  const fromIndex = siblings.findIndex((item) => item.id === dragged.id);
  const toIndex = siblings.findIndex((item) => item.id === node.id);
  if (fromIndex === -1 || toIndex === -1) return;

  const targetRow = event.currentTarget as HTMLElement | null;
  const rect = targetRow?.getBoundingClientRect();
  const insertAfter = rect ? event.clientY > rect.top + rect.height / 2 : false;

  const [movedItem] = siblings.splice(fromIndex, 1);
  if (!movedItem) return;

  const adjustedTargetIndex = siblings.findIndex((item) => item.id === node.id);
  const insertIndex = insertAfter ? adjustedTargetIndex + 1 : adjustedTargetIndex;
  siblings.splice(insertIndex, 0, movedItem);

  statusMessage.value = `Moved "${movedItem.label}" within sibling group.`;
}

function handleDragEnd() {
  dragOverId.value = null;
  draggedState.value = null;
}
</script>

<template>
  <div
    v-if="showControls"
    data-demo-tree-scope
    :class="['bg-neutral-50 rounded-xl p-6 border border-neutral-200/80 flex flex-col gap-5', props.class]"
  >
    <div class="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-neutral-200">
      <div class="flex flex-wrap items-center gap-3">
        <div class="btn-group btn-group-sm" role="group" aria-label="Tree size">
          <button
            type="button"
            data-demo-tree-size="sm"
            :aria-pressed="currentSize === 'sm'"
            :class="['btn-group-item', currentSize === 'sm' && 'is-active']"
            @click="setSize('sm')"
          >
            Small (sm)
          </button>
          <button
            type="button"
            data-demo-tree-size="md"
            :aria-pressed="currentSize === 'md'"
            :class="['btn-group-item', currentSize === 'md' && 'is-active']"
            @click="setSize('md')"
          >
            Medium (md)
          </button>
        </div>

        <label class="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 cursor-pointer select-none">
          <input
            v-model="showCheckboxes"
            type="checkbox"
            data-demo-tree-opt="checkboxes"
            class="size-4 rounded border-neutral-300 text-brand-600 focus:ring-brand-500"
          />
          <span>Checkboxes</span>
        </label>

        <label class="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 cursor-pointer select-none">
          <input
            v-model="showIcons"
            type="checkbox"
            data-demo-tree-opt="icons"
            class="size-4 rounded border-neutral-300 text-brand-600 focus:ring-brand-500"
          />
          <span>Icons &amp; avatars</span>
        </label>

        <label class="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 cursor-pointer select-none">
          <input
            v-model="showLines"
            type="checkbox"
            data-demo-tree-opt="lines"
            class="size-4 rounded border-neutral-300 text-brand-600 focus:ring-brand-500"
          />
          <span>Tree lines</span>
        </label>

        <label class="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 cursor-pointer select-none">
          <input
            v-model="showDrag"
            type="checkbox"
            data-demo-tree-opt="drag"
            class="size-4 rounded border-neutral-300 text-brand-600 focus:ring-brand-500"
          />
          <span>Drag handles</span>
        </label>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          data-demo-tree-action="expand-all"
          class="btn btn-sm btn-secondary"
          @click="expandAll"
        >
          Expand all
        </button>
        <button
          type="button"
          data-demo-tree-action="collapse-all"
          class="btn btn-sm btn-secondary"
          @click="collapseAll"
        >
          Collapse all
        </button>
        <button
          type="button"
          data-demo-tree-action="reset"
          class="btn btn-sm btn-secondary"
          @click="resetTree"
        >
          Reset
        </button>
      </div>
    </div>

    <div
      :class="[
        'grid gap-6 items-start',
        showStatePanel ? 'grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px]' : 'grid-cols-1',
      ]"
    >
      <div class="p-4 rounded-lg bg-white border border-neutral-200 overflow-x-auto">
        <ul
          ref="treeRootRef"
          role="tree"
          :aria-label="resolvedAriaLabel"
          aria-multiselectable="true"
          :data-tree-size="currentSize"
          :data-tree-rich="String(props.rich)"
          :data-tree-lines="effectiveShowLines ? 'true' : 'false'"
          data-demo-tree-root
          class="w-72 flex flex-col gap-0.5"
        >
          <TreeViewNode
            v-for="node in nodes"
            :key="node.id"
            :node="node"
            :parent-id="null"
            :guides="[]"
            :size="currentSize"
            :rich="props.rich"
            :interactive="isInteractive"
            :show-checkboxes="effectiveShowCheckboxes"
            :show-icons="effectiveShowIcons"
            :show-drag="effectiveShowDrag"
            :focused-id="focusedId"
            :dragged-id="draggedState?.id ?? null"
            :drag-over-id="dragOverId"
            :get-check-state="getTreeNodeCheckState"
            @toggle-expand="handleToggleExpand"
            @toggle-check="handleToggleCheck"
            @select="handleSelect"
            @focus-row="handleFocusRow"
            @row-keydown="handleRowKeydown"
            @drag-start="handleDragStart"
            @drag-over="handleDragOver"
            @drag-leave="handleDragLeave"
            @drop="handleDrop"
            @drag-end="handleDragEnd"
          />
        </ul>
      </div>

      <aside
        v-if="showStatePanel"
        class="p-4 rounded-lg bg-white border border-neutral-200 flex flex-col gap-3"
      >
        <h3 class="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          Selection &amp; State
        </h3>
        <div class="flex flex-col gap-1">
          <span class="text-xs text-neutral-500">Checked items</span>
          <span data-demo-tree-count class="text-sm font-semibold text-neutral-900">
            {{ checkedCountLabel }}
          </span>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-xs text-neutral-500">Last interaction</span>
          <span
            data-demo-tree-status
            role="status"
            aria-live="polite"
            class="text-xs font-medium text-neutral-700"
          >
            {{ statusMessage }}
          </span>
        </div>
      </aside>
    </div>
  </div>

  <ul
    v-else
    ref="treeRootRef"
    role="tree"
    :aria-label="resolvedAriaLabel"
    aria-multiselectable="true"
    :data-tree-size="currentSize"
    :data-tree-rich="String(props.rich)"
    :data-tree-lines="effectiveShowLines ? 'true' : 'false'"
    :class="['w-72 flex flex-col gap-0.5', props.class]"
  >
    <TreeViewNode
      v-for="node in nodes"
      :key="node.id"
      :node="node"
      :parent-id="null"
      :guides="[]"
      :size="currentSize"
      :rich="props.rich"
      :interactive="isInteractive"
      :show-checkboxes="effectiveShowCheckboxes"
      :show-icons="effectiveShowIcons"
      :show-drag="effectiveShowDrag"
      :focused-id="focusedId"
      :dragged-id="draggedState?.id ?? null"
      :drag-over-id="dragOverId"
      :get-check-state="getTreeNodeCheckState"
      @toggle-expand="handleToggleExpand"
      @toggle-check="handleToggleCheck"
      @select="handleSelect"
      @focus-row="handleFocusRow"
      @row-keydown="handleRowKeydown"
      @drag-start="handleDragStart"
      @drag-over="handleDragOver"
      @drag-leave="handleDragLeave"
      @drop="handleDrop"
      @drag-end="handleDragEnd"
    />
  </ul>
</template>
