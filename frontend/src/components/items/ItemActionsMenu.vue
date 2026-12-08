<script setup lang="ts">
import { mdiDeleteOutline, mdiDotsVertical, mdiPencilOutline } from "@mdi/js"
import { ref } from "vue"

import type { ItemPublic } from "@/client"
import DeleteItemDialog from "./DeleteItemDialog.vue"
import EditItemDialog from "./EditItemDialog.vue"

defineProps<{ item: ItemPublic }>()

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
        aria-label="Item actions"
      />
    </template>
    <v-list role="menu" density="compact">
      <v-list-item
        role="menuitem"
        :prepend-icon="mdiPencilOutline"
        title="Edit Item"
        @click="editOpen = true"
      />
      <v-list-item
        role="menuitem"
        :prepend-icon="mdiDeleteOutline"
        title="Delete Item"
        base-color="error"
        @click="deleteOpen = true"
      />
    </v-list>
  </v-menu>
  <EditItemDialog v-model="editOpen" :item="item" />
  <DeleteItemDialog :id="item.id" v-model="deleteOpen" />
</template>
