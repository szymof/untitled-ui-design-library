<script setup lang="ts">
import { computed, ref, useId, watchEffect } from "vue";
import Icon from "@/components/foundations/Icon.vue";
import { DEFAULT_MEMBERS, type MemberRow } from "@/data/tables";

export type { MemberRow };

export interface Props {
  initialRows?: MemberRow[];
  title?: string;
}

const props = withDefaults(defineProps<Props>(), {
  initialRows: () => DEFAULT_MEMBERS,
  title: "Team members",
});

const emit = defineEmits<{
  (e: "delete-selected", ids: string[]): void;
  (e: "reset"): void;
  (e: "update:selected", ids: string[]): void;
}>();

type StatusFilter = "All" | "Active" | "Offline";
type SortKey = "name" | "role";

const searchInputId = useId();
const headingId = useId();

const query = ref("");
const statusFilter = ref<StatusFilter>("All");
const sortKey = ref<SortKey>("name");
const sortAsc = ref(true);
const deletedIds = ref<string[]>([]);
const selectedIds = ref<string[]>([]);
const selectAllRef = ref<HTMLInputElement | null>(null);

const statusOptions: StatusFilter[] = ["All", "Active", "Offline"];

const filteredRows = computed(() => {
  const q = query.value.trim().toLowerCase();
  return props.initialRows
    .filter((r) => !deletedIds.value.includes(r.id))
    .filter((r) => (statusFilter.value === "All" ? true : r.status === statusFilter.value))
    .filter((r) => !q || r.name.toLowerCase().includes(q) || r.role.toLowerCase().includes(q))
    .sort((a, b) => {
      const av = a[sortKey.value];
      const bv = b[sortKey.value];
      return sortAsc.value ? av.localeCompare(bv) : bv.localeCompare(av);
    });
});

const selectedVisibleCount = computed(
  () => filteredRows.value.filter((r) => selectedIds.value.includes(r.id)).length
);

const allVisibleSelected = computed(
  () => filteredRows.value.length > 0 && selectedVisibleCount.value === filteredRows.value.length
);

const isIndeterminate = computed(
  () => selectedVisibleCount.value > 0 && selectedVisibleCount.value < filteredRows.value.length
);

watchEffect(() => {
  if (selectAllRef.value) {
    selectAllRef.value.indeterminate = isIndeterminate.value;
  }
});

function toggleAll(e: Event) {
  const checked = (e.target as HTMLInputElement).checked;
  const visibleIds = filteredRows.value.map((r) => r.id);
  if (checked) {
    selectedIds.value = Array.from(new Set([...selectedIds.value, ...visibleIds]));
  } else {
    const visibleSet = new Set(visibleIds);
    selectedIds.value = selectedIds.value.filter((id) => !visibleSet.has(id));
  }
  emit("update:selected", [...selectedIds.value]);
}

function toggleRow(id: string) {
  selectedIds.value = selectedIds.value.includes(id)
    ? selectedIds.value.filter((x) => x !== id)
    : [...selectedIds.value, id];
  emit("update:selected", [...selectedIds.value]);
}

function toggleSort(key: SortKey) {
  if (sortKey.value === key) {
    sortAsc.value = !sortAsc.value;
  } else {
    sortKey.value = key;
    sortAsc.value = true;
  }
}

function ariaSortFor(key: SortKey): "ascending" | "descending" | "none" {
  if (sortKey.value !== key) return "none";
  return sortAsc.value ? "ascending" : "descending";
}

function deleteSelected() {
  const toDelete = filteredRows.value
    .filter((r) => selectedIds.value.includes(r.id))
    .map((r) => r.id);
  if (toDelete.length === 0) return;
  const deleteSet = new Set(toDelete);
  deletedIds.value = Array.from(new Set([...deletedIds.value, ...toDelete]));
  selectedIds.value = selectedIds.value.filter((id) => !deleteSet.has(id));
  emit("delete-selected", toDelete);
  emit("update:selected", [...selectedIds.value]);
}

function clearFilters() {
  query.value = "";
  statusFilter.value = "All";
  selectedIds.value = [];
  emit("update:selected", []);
}

function resetTable() {
  query.value = "";
  statusFilter.value = "All";
  sortKey.value = "name";
  sortAsc.value = true;
  deletedIds.value = [];
  selectedIds.value = [];
  emit("reset");
  emit("update:selected", []);
}
</script>

<template>
  <article
    class="w-full min-w-0 rounded-xl border border-neutral-200 bg-white shadow-xs overflow-hidden"
    :aria-labelledby="headingId"
  >
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 px-6 py-4">
      <div class="flex flex-wrap items-center gap-3">
        <h3 :id="headingId" class="text-lg font-semibold text-neutral-900">{{ title }}</h3>
        <span class="badge badge-sm badge-pill badge-brand">{{ filteredRows.length }} users</span>
        <span
          class="text-xs font-medium text-neutral-500 whitespace-nowrap"
          role="status"
          aria-live="polite"
        >
          {{ selectedVisibleCount }} selected
        </span>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <div class="btn-group btn-group-sm" role="group" aria-label="Filter status">
          <button
            v-for="st in statusOptions"
            :key="st"
            type="button"
            :class="['btn-group-item', statusFilter === st && 'is-active']"
            :aria-pressed="statusFilter === st"
            @click="statusFilter = st"
          >
            {{ st }}
          </button>
        </div>
        <div class="input-control input-sm px-3 gap-2 w-60 max-w-full">
          <Icon name="general/search-lg" size="sm" class="text-neutral-400 shrink-0" />
          <input
            :id="searchInputId"
            v-model="query"
            type="search"
            placeholder="Search name or role..."
            aria-label="Search members"
            class="input-native text-sm min-w-0 flex-1"
          />
        </div>
        <button
          type="button"
          class="btn btn-sm btn-destructive-secondary"
          :disabled="selectedVisibleCount === 0"
          @click="deleteSelected"
        >
          Delete selected
        </button>
        <button
          type="button"
          class="btn btn-sm btn-secondary"
          @click="resetTable"
        >
          Reset
        </button>
      </div>
    </div>

    <div class="overflow-x-auto w-full min-w-0">
      <table class="w-full border-collapse text-left">
        <thead class="border-b border-neutral-200 bg-neutral-50 text-xs font-semibold text-neutral-500">
          <tr>
            <th scope="col" class="w-10 py-3 pl-6 pr-3">
              <input
                ref="selectAllRef"
                type="checkbox"
                class="checkbox-input checkbox-sm"
                aria-label="Select all visible rows"
                :checked="allVisibleSelected"
                :indeterminate.prop="isIndeterminate"
                :aria-checked="isIndeterminate ? 'mixed' : allVisibleSelected ? 'true' : 'false'"
                @change="toggleAll"
              />
            </th>
            <th scope="col" class="px-4 py-3 whitespace-nowrap" :aria-sort="ariaSortFor('name')">
              <button
                type="button"
                class="table-sort-btn"
                @click="toggleSort('name')"
              >
                <span>Name</span>
                <Icon
                  v-if="sortKey === 'name'"
                  :name="sortAsc ? 'arrows/arrows-30' : 'arrows/arrows-25'"
                  size="xs"
                />
                <span v-else class="text-neutral-400 leading-none" aria-hidden="true">↕</span>
              </button>
            </th>
            <th scope="col" class="px-4 py-3 whitespace-nowrap">Status</th>
            <th scope="col" class="px-4 py-3 whitespace-nowrap" :aria-sort="ariaSortFor('role')">
              <button
                type="button"
                class="table-sort-btn"
                @click="toggleSort('role')"
              >
                <span>Role</span>
                <Icon
                  v-if="sortKey === 'role'"
                  :name="sortAsc ? 'arrows/arrows-30' : 'arrows/arrows-25'"
                  size="xs"
                />
                <span v-else class="text-neutral-400 leading-none" aria-hidden="true">↕</span>
              </button>
            </th>
            <th scope="col" class="px-4 py-3 whitespace-nowrap">Email address</th>
            <th scope="col" class="py-3 pr-6 pl-4 whitespace-nowrap">Progress</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-neutral-200 text-sm text-neutral-600">
          <tr v-for="row in filteredRows" :key="row.id" class="table-row">
            <td class="py-3.5 pl-6 pr-3">
              <input
                type="checkbox"
                class="checkbox-input checkbox-sm"
                :aria-label="`Select ${row.name}`"
                :checked="selectedIds.includes(row.id)"
                @change="toggleRow(row.id)"
              />
            </td>
            <td class="px-4 py-3.5 whitespace-nowrap">
              <div class="flex items-center gap-3">
                <span class="avatar avatar-md shrink-0">
                  <img :src="row.avatarSrc" :alt="row.name" class="avatar-img" />
                </span>
                <span class="font-medium text-neutral-900">{{ row.name }}</span>
              </div>
            </td>
            <td class="px-4 py-3.5 whitespace-nowrap">
              <span :class="['badge badge-sm badge-pill', row.status === 'Active' ? 'badge-success' : 'badge-gray']">
                <span class="badge-dot" aria-hidden="true" />
                {{ row.status }}
              </span>
            </td>
            <td class="px-4 py-3.5 whitespace-nowrap">{{ row.role }}</td>
            <td class="px-4 py-3.5 whitespace-nowrap">{{ row.email }}</td>
            <td class="py-3.5 pr-6 pl-4 whitespace-nowrap">
              <div class="flex items-center gap-2 w-32">
                <div
                  class="progress-track flex-1"
                  role="progressbar"
                  :aria-valuenow="row.progress"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  :aria-label="`${row.name} progress: ${row.progress}%`"
                >
                  <div class="progress-fill" :style="{ width: `${row.progress}%` }" />
                </div>
                <span class="body-xs text-neutral-600 tabular-nums">{{ row.progress }}%</span>
              </div>
            </td>
          </tr>
          <tr v-if="filteredRows.length === 0">
            <td colspan="6" class="px-6 py-12 text-center">
              <div class="mx-auto max-w-sm space-y-3">
                <div class="text-sm font-semibold text-neutral-900">No members found</div>
                <p class="body-sm text-neutral-600">
                  Your search or filter did not match any team members. Try clearing the filters or resetting the table.
                </p>
                <div class="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    class="btn btn-sm btn-secondary"
                    @click="clearFilters"
                  >
                    Clear filters
                  </button>
                  <button
                    v-if="deletedIds.length > 0"
                    type="button"
                    class="btn btn-sm btn-primary"
                    @click="resetTable"
                  >
                    Reset table
                  </button>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </article>
</template>
