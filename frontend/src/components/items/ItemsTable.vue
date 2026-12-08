<script setup lang="ts">
import { mdiCheck, mdiContentCopy, mdiMagnify } from "@mdi/js"
import { useQuery } from "@tanstack/vue-query"
import { ref } from "vue"

import { itemsQuery } from "@/api/queries"
import ItemActionsMenu from "./ItemActionsMenu.vue"

const { data, isPending } = useQuery(itemsQuery())

const headers = [
  { title: "ID", key: "id", sortable: false },
  { title: "Title", key: "title" },
  { title: "Description", key: "description", sortable: false },
  { title: "Actions", key: "actions", sortable: false, align: "end" as const },
]

const copiedId = ref<string | null>(null)
async function copyId(id: string) {
  await navigator.clipboard.writeText(id)
  copiedId.value = id
  setTimeout(() => (copiedId.value = null), 2000)
}
</script>

<template>
  <v-skeleton-loader v-if="isPending" type="table" />

  <div
    v-else-if="data && data.data.length === 0"
    class="d-flex flex-column align-center text-center py-12"
  >
    <v-avatar size="64" color="surface-variant" class="mb-4">
      <v-icon :icon="mdiMagnify" size="32" />
    </v-avatar>
    <h3 class="text-h6">You don't have any items yet</h3>
    <p class="text-medium-emphasis">Add a new item to get started</p>
  </div>

  <v-data-table
    v-else
    :headers="headers"
    :items="data?.data ?? []"
    :items-per-page="5"
    :items-per-page-options="[5, 10, 25, 50]"
    item-value="id"
  >
    <template #item.id="{ item }">
      <span class="text-caption font-mono text-medium-emphasis">{{ item.id }}</span>
      <v-btn
        :icon="copiedId === item.id ? mdiCheck : mdiContentCopy"
        :color="copiedId === item.id ? 'success' : undefined"
        variant="text"
        size="x-small"
        aria-label="Copy ID"
        @click="copyId(item.id)"
      />
    </template>
    <template #item.description="{ item }">
      <span :class="{ 'text-medium-emphasis': !item.description }">
        {{ item.description || "No description" }}
      </span>
    </template>
    <template #item.actions="{ item }">
      <ItemActionsMenu :item="item" />
    </template>
  </v-data-table>
</template>

<style scoped>
.font-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}
</style>
