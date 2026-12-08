<script setup lang="ts">
import AddUserDialog from "@/components/admin/AddUserDialog.vue"
import UsersTable from "@/components/admin/UsersTable.vue"
</script>

<template>
  <div class="d-flex flex-column ga-6">
    <div class="d-flex align-center justify-space-between">
      <div>
        <h1 class="text-h5 font-weight-bold">Users</h1>
        <p class="text-medium-emphasis">Manage user accounts and permissions</p>
      </div>
      <AddUserDialog />
    </div>
    <UsersTable />
  </div>
</template>
