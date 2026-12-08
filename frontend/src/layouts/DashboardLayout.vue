<script setup lang="ts">
import { mdiBriefcaseOutline, mdiHomeOutline, mdiMenu, mdiShieldAccountOutline } from "@mdi/js"
import { computed, ref } from "vue"
import { useDisplay } from "vuetify"

import AppearanceMenu from "@/components/common/AppearanceMenu.vue"
import AppFooter from "@/components/common/AppFooter.vue"
import Logo from "@/components/common/Logo.vue"
import UserMenu from "@/components/common/UserMenu.vue"
import { useAuth } from "@/composables/useAuth"

const { user } = useAuth()
const { mdAndUp } = useDisplay()

// Desktop: permanent drawer that collapses to a rail. Mobile: temporary drawer.
const drawerOpen = ref(mdAndUp.value)
const rail = ref(false)

function toggleDrawer() {
  if (mdAndUp.value) rail.value = !rail.value
  else drawerOpen.value = !drawerOpen.value
}

const items = computed(() => [
  { icon: mdiHomeOutline, title: "Dashboard", to: { name: "dashboard" } },
  { icon: mdiBriefcaseOutline, title: "Items", to: { name: "items" } },
  ...(user.value?.is_superuser
    ? [{ icon: mdiShieldAccountOutline, title: "Admin", to: { name: "admin" } }]
    : []),
])
</script>

<template>
  <v-navigation-drawer
    v-model="drawerOpen"
    :rail="mdAndUp && rail"
    :permanent="mdAndUp"
    :temporary="!mdAndUp"
  >
    <div class="d-flex align-center justify-center py-6">
      <Logo :variant="rail ? 'icon' : 'full'" />
    </div>
    <v-list nav density="comfortable">
      <v-list-item
        v-for="item in items"
        :key="item.title"
        :prepend-icon="item.icon"
        :title="item.title"
        :to="item.to"
        rounded="lg"
        exact
      />
    </v-list>
    <template #append>
      <v-list nav density="comfortable">
        <AppearanceMenu variant="sidebar" />
        <UserMenu />
      </v-list>
    </template>
  </v-navigation-drawer>

  <v-app-bar flat border="b">
    <v-btn :icon="mdiMenu" aria-label="Toggle sidebar" @click="toggleDrawer" />
  </v-app-bar>

  <v-main>
    <div class="d-flex flex-column main-wrapper">
      <div class="flex-grow-1 pa-6 pa-md-8">
        <div class="content">
          <router-view />
        </div>
      </div>
      <v-divider />
      <AppFooter />
    </div>
  </v-main>
</template>

<style scoped>
.main-wrapper {
  min-height: calc(100vh - 64px);
}
.content {
  max-width: 1280px;
  margin: 0 auto;
}
</style>
