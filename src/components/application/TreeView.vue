<script setup lang="ts">
import { ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

interface TreeNode {
  id: string;
  label: string;
  expanded?: boolean;
  checked?: boolean;
  children?: TreeNode[];
}

const nodes = ref<TreeNode[]>([
  {
    id: "design-system",
    label: "UNTILTED_HTML",
    expanded: true,
    children: [
      { id: "foundations", label: "Foundations", checked: true },
      { id: "base-components", label: "Base Components", checked: true },
      { id: "application", label: "Application Components", checked: false },
    ],
  },
  {
    id: "assets",
    label: "Public Assets",
    expanded: false,
    children: [
      { id: "icons", label: "Icons (1 173)" },
      { id: "logos", label: "Logos (191)" },
    ],
  },
]);

function toggleExpand(node: TreeNode) {
  if (node.children?.length) node.expanded = !node.expanded;
}
</script>

<template>
  <ul
    role="tree"
    aria-label="Drzewo katalogów"
    data-tree-rich="true"
    data-tree-size="sm"
    class="max-w-md space-y-1 rounded-xl border border-neutral-200 bg-white p-3"
  >
    <li
      v-for="node in nodes"
      :key="node.id"
      role="treeitem"
      :aria-expanded="node.children ? node.expanded : undefined"
      :aria-selected="Boolean(node.expanded)"
      data-tree-item
      class="space-y-1"
    >
      <div class="tree-row" data-tree-row>
        <button
          type="button"
          class="tree-toggle"
          :aria-label="node.expanded ? `Zwiń ${node.label}` : `Rozwiń ${node.label}`"
          @click="toggleExpand(node)"
        >
          <Icon :name="node.expanded ? 'arrows/arrows-50' : 'arrows/chevron-right'" size="xs" />
        </button>
        <Icon name="files/files-37" size="sm" class="text-brand-600" />
        <span class="body-sm font-medium text-neutral-900">{{ node.label }}</span>
      </div>

      <ul v-if="node.children && node.expanded" role="group" class="ml-4 space-y-0.5 pl-4 relative">
        <li
          v-for="(child, cIdx) in node.children"
          :key="child.id"
          role="treeitem"
          :aria-selected="Boolean(child.checked)"
          data-tree-item
          class="relative"
        >
          <span
            aria-hidden="true"
            :data-tree-guide="cIdx === node.children.length - 1 ? 'branch' : 'line'"
          />
          <label class="tree-row cursor-pointer" data-tree-row>
            <input v-model="child.checked" type="checkbox" class="checkbox-input checkbox-sm" />
            <Icon name="files/files-02" size="sm" class="text-neutral-500" />
            <span class="body-sm text-neutral-700">{{ child.label }}</span>
          </label>
        </li>
      </ul>
    </li>
  </ul>
</template>
