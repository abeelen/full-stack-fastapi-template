<script setup lang="ts">
import AddItemDialog from "@/components/items/AddItemDialog.vue"
import ItemsTable from "@/components/items/ItemsTable.vue"
</script>

<template>
  <div class="d-flex flex-column ga-6">
    <div class="d-flex align-center justify-space-between">
      <div>
        <h1 class="text-h5 font-weight-bold">Items</h1>
        <p class="text-medium-emphasis">Create and manage your items</p>
      </div>
      <AddItemDialog />
    </div>
    <ItemsTable />
  </div>
</template>
