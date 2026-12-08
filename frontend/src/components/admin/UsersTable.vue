<script setup lang="ts">
import { useQuery } from "@tanstack/vue-query"

import { usersQuery } from "@/api/queries"
import { useAuth } from "@/composables/useAuth"
import UserActionsMenu from "./UserActionsMenu.vue"

const { user: currentUser } = useAuth()
const { data, isPending } = useQuery(usersQuery())

const headers = [
  { title: "Full Name", key: "full_name" },
  { title: "Email", key: "email" },
  { title: "Role", key: "is_superuser" },
  { title: "Status", key: "is_active" },
  { title: "Actions", key: "actions", sortable: false, align: "end" as const },
]
</script>

<template>
  <v-skeleton-loader v-if="isPending" type="table" />

  <v-data-table
    v-else
    :headers="headers"
    :items="data?.data ?? []"
    :items-per-page="5"
    :items-per-page-options="[5, 10, 25, 50]"
    item-value="id"
  >
    <template #item.full_name="{ item }">
      <div class="d-flex align-center ga-2">
        <span :class="['font-weight-medium', { 'text-medium-emphasis': !item.full_name }]">
          {{ item.full_name || "N/A" }}
        </span>
        <v-chip v-if="currentUser?.id === item.id" size="x-small" variant="outlined">You</v-chip>
      </div>
    </template>
    <template #item.email="{ item }">
      <span class="text-medium-emphasis">{{ item.email }}</span>
    </template>
    <template #item.is_superuser="{ item }">
      <v-chip size="small" :color="item.is_superuser ? 'primary' : undefined" label>
        {{ item.is_superuser ? "Superuser" : "User" }}
      </v-chip>
    </template>
    <template #item.is_active="{ item }">
      <div class="d-flex align-center ga-2">
        <v-icon icon="$circle" size="8" :color="item.is_active ? 'success' : 'grey'" />
        <span :class="{ 'text-medium-emphasis': !item.is_active }">
          {{ item.is_active ? "Active" : "Inactive" }}
        </span>
      </div>
    </template>
    <template #item.actions="{ item }">
      <!-- A user can't edit or delete themselves from here -->
      <UserActionsMenu v-if="currentUser?.id !== item.id" :user="item" />
    </template>
  </v-data-table>
</template>
