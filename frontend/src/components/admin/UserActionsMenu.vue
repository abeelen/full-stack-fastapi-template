<script setup lang="ts">
import { mdiDeleteOutline, mdiDotsVertical, mdiPencilOutline } from "@mdi/js"
import { ref } from "vue"

import type { UserPublic } from "@/client"
import DeleteUserDialog from "./DeleteUserDialog.vue"
import EditUserDialog from "./EditUserDialog.vue"

defineProps<{ user: UserPublic }>()

const editOpen = ref(false)
const deleteOpen = ref(false)
</script>

<template>
  <v-menu>
    <template #activator="{ props: activator }">
      <v-btn
        v-bind="activator"
        :icon="mdiDotsVertical"
        variant="text"
        size="small"
        aria-label="User actions"
      />
    </template>
    <v-list role="menu" density="compact">
      <v-list-item
        role="menuitem"
        :prepend-icon="mdiPencilOutline"
        title="Edit User"
        @click="editOpen = true"
      />
      <v-list-item
        role="menuitem"
        :prepend-icon="mdiDeleteOutline"
        title="Delete User"
        base-color="error"
        @click="deleteOpen = true"
      />
    </v-list>
  </v-menu>
  <EditUserDialog v-model="editOpen" :user="user" />
  <DeleteUserDialog :id="user.id" v-model="deleteOpen" />
</template>
