<script setup lang="ts">
import { computed, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

interface MemberRow {
  id: string;
  name: string;
  email: string;
  avatarSrc: string;
  role: string;
  status: "Active" | "Inactive";
  progress: number;
}

const rows = ref<MemberRow[]>([
  { id: "1", name: "Olivia Rhye", email: "olivia@untitledui.com", avatarSrc: "/assets/avatars-users/Image-1.jpg", role: "Product Designer", status: "Active", progress: 80 },
  { id: "2", name: "Phoenix Baker", email: "phoenix@untitledui.com", avatarSrc: "/assets/avatars-users/Image-2.jpg", role: "Product Manager", status: "Active", progress: 65 },
  { id: "3", name: "Lana Steiner", email: "lana@untitledui.com", avatarSrc: "/assets/avatars-users/Image-3.jpg", role: "Frontend Developer", status: "Inactive", progress: 40 },
  { id: "4", name: "Demi Wilkinson", email: "demi@untitledui.com", avatarSrc: "/assets/avatars-users/Image-4.jpg", role: "Backend Developer", status: "Active", progress: 92 },
]);

const query = ref("");
const statusFilter = ref<"All" | "Active" | "Inactive">("All");
const sortAsc = ref(true);
const selectedIds = ref<string[]>([]);

const filteredRows = computed(() => {
  const q = query.value.trim().toLowerCase();
  return rows.value
    .filter((r) => (statusFilter.value === "All" ? true : r.status === statusFilter.value))
    .filter((r) => !q || r.name.toLowerCase().includes(q) || r.role.toLowerCase().includes(q))
    .sort((a, b) => (sortAsc.value ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));
});

function toggleAll(e: Event) {
  const checked = (e.target as HTMLInputElement).checked;
  selectedIds.value = checked ? filteredRows.value.map((r) => r.id) : [];
}

function toggleRow(id: string) {
  selectedIds.value = selectedIds.value.includes(id)
    ? selectedIds.value.filter((x) => x !== id)
    : [...selectedIds.value, id];
}
</script>

<template>
  <div class="rounded-xl border border-neutral-200 bg-white shadow-xs overflow-hidden">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-6 py-4">
      <div class="flex items-center gap-2">
        <h3 class="text-lg font-semibold text-neutral-900">Team members</h3>
        <span class="badge badge-sm badge-pill badge-brand">{{ filteredRows.length }} users</span>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <div class="btn-group btn-group-sm" role="group" aria-label="Filtruj status">
          <button
            v-for="st in (['All', 'Active', 'Inactive'] as const)"
            :key="st"
            type="button"
            :class="['btn-group-item', statusFilter === st && 'is-active']"
            :aria-pressed="statusFilter === st"
            @click="statusFilter = st"
          >
            {{ st }}
          </button>
        </div>
        <div class="input-control input-sm px-2.5 gap-2 w-52">
          <Icon name="general/search-lg" size="sm" class="text-neutral-500 shrink-0" />
          <input
            v-model="query"
            type="search"
            placeholder="Search members..."
            aria-label="Szukaj członków zespołu"
            class="input-native min-w-0 flex-1"
          />
        </div>
      </div>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full border-collapse text-left">
        <thead class="border-b border-neutral-200 bg-neutral-50">
          <tr>
            <th class="w-10 px-6 py-3">
              <input
                type="checkbox"
                class="checkbox-input checkbox-sm"
                aria-label="Zaznacz wszystkich"
                :checked="filteredRows.length > 0 && selectedIds.length === filteredRows.length"
                @change="toggleAll"
              />
            </th>
            <th class="px-4 py-3 body-xs font-medium text-neutral-600">
              <button
                type="button"
                class="table-sort-btn"
                @click="sortAsc = !sortAsc"
              >
                <span>Name</span>
                <Icon :name="sortAsc ? 'arrows/arrows-25' : 'arrows/arrows-30'" size="xs" />
              </button>
            </th>
            <th class="px-4 py-3 body-xs font-medium text-neutral-600">Status</th>
            <th class="px-4 py-3 body-xs font-medium text-neutral-600">Role</th>
            <th class="px-4 py-3 body-xs font-medium text-neutral-600">Progress</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-neutral-200">
          <tr v-for="row in filteredRows" :key="row.id" class="table-row">
            <td class="px-6 py-4">
              <input
                type="checkbox"
                class="checkbox-input checkbox-sm"
                :aria-label="`Zaznacz ${row.name}`"
                :checked="selectedIds.includes(row.id)"
                @change="toggleRow(row.id)"
              />
            </td>
            <td class="px-4 py-4">
              <div class="flex items-center gap-3">
                <span class="avatar avatar-md">
                  <img :src="row.avatarSrc" :alt="row.name" class="avatar-img" />
                </span>
                <div>
                  <div class="body-sm font-medium text-neutral-900">{{ row.name }}</div>
                  <div class="body-xs text-neutral-600">{{ row.email }}</div>
                </div>
              </div>
            </td>
            <td class="px-4 py-4">
              <span :class="['badge badge-sm badge-pill', row.status === 'Active' ? 'badge-success' : 'badge-gray']">
                <span class="badge-dot" />
                {{ row.status }}
              </span>
            </td>
            <td class="px-4 py-4 body-sm text-neutral-600">{{ row.role }}</td>
            <td class="px-4 py-4">
              <div class="flex items-center gap-2 w-32">
                <div class="progress-track flex-1">
                  <div class="progress-fill" :style="{ width: `${row.progress}%` }" />
                </div>
                <span class="body-xs text-neutral-600 tabular-nums">{{ row.progress }}%</span>
              </div>
            </td>
          </tr>
          <tr v-if="filteredRows.length === 0">
            <td colspan="5" class="px-6 py-12 text-center">
              <div class="mx-auto max-w-sm space-y-3">
                <div class="text-sm font-semibold text-neutral-900">No members found</div>
                <p class="body-sm text-neutral-600">Your search or filter did not match any team members. Try clearing the filters.</p>
                <button
                  type="button"
                  class="btn btn-sm btn-secondary"
                  @click="query = ''; statusFilter = 'All';"
                >
                  Clear filters
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
