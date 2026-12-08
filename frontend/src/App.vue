<script setup lang="ts">
import { watchEffect } from "vue"
import { useTheme } from "vuetify"

import ToastContainer from "@/components/common/ToastContainer.vue"
import { useThemeStore } from "@/stores/theme"

// Keep Vuetify's theme in sync with the persisted user choice
const theme = useTheme()
const themeStore = useThemeStore()
watchEffect(() => theme.change(themeStore.theme))
</script>

<template>
  <v-app>
    <router-view />
    <ToastContainer />
  </v-app>
</template>
