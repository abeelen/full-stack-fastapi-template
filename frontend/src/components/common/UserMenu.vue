<script setup lang="ts">
import { mdiCogOutline, mdiLogout, mdiUnfoldMoreHorizontal } from "@mdi/js"
import { computed } from "vue"

import { useAuth } from "@/composables/useAuth"
import { getInitials } from "@/utils"

const { user, logout } = useAuth()

const displayName = computed(() => user.value?.full_name || "User")
const initials = computed(() => getInitials(displayName.value))
</script>

<template>
  <v-menu location="top">
    <template #activator="{ props: activator }">
      <v-list-item
        v-bind="activator"
        data-testid="user-menu"
        rounded="lg"
        :title="displayName"
        :subtitle="user?.email"
      >
        <template #prepend>
          <v-avatar color="primary" size="32" class="text-caption">{{ initials }}</v-avatar>
        </template>
        <template #append>
          <v-icon :icon="mdiUnfoldMoreHorizontal" size="small" />
        </template>
      </v-list-item>
    </template>
    <v-list role="menu" density="compact" min-width="224">
      <v-list-item
        role="menuitem"
        :prepend-icon="mdiCogOutline"
        title="User Settings"
        :to="{ name: 'settings' }"
      />
      <v-list-item role="menuitem" :prepend-icon="mdiLogout" title="Log Out" @click="logout" />
    </v-list>
  </v-menu>
</template>
