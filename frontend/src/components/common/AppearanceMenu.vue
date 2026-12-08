<script setup lang="ts">
import { mdiMonitor, mdiWeatherNight, mdiWhiteBalanceSunny } from "@mdi/js"
import { computed } from "vue"

import { type ThemeName, useThemeStore } from "@/stores/theme"

const props = defineProps<{ variant?: "sidebar" | "icon" }>()

const themeStore = useThemeStore()

const options: { name: ThemeName; label: string; icon: string }[] = [
  { name: "light", label: "Light", icon: mdiWhiteBalanceSunny },
  { name: "dark", label: "Dark", icon: mdiWeatherNight },
  { name: "system", label: "System", icon: mdiMonitor },
]

const currentIcon = computed(() => options.find((o) => o.name === themeStore.theme)?.icon)
</script>

<template>
  <v-menu location="top">
    <template #activator="{ props: activator }">
      <v-list-item
        v-if="props.variant === 'sidebar'"
        v-bind="activator"
        :prepend-icon="currentIcon"
        title="Appearance"
        data-testid="theme-button"
        rounded="lg"
      />
      <v-btn
        v-else
        v-bind="activator"
        :icon="currentIcon"
        variant="outlined"
        size="small"
        aria-label="Toggle theme"
        data-testid="theme-button"
      />
    </template>
    <v-list role="menu" density="compact">
      <v-list-item
        v-for="option in options"
        :key="option.name"
        role="menuitem"
        :prepend-icon="option.icon"
        :title="option.label"
        :active="themeStore.theme === option.name"
        :data-testid="`${option.name}-mode`"
        @click="themeStore.theme = option.name"
      />
    </v-list>
  </v-menu>
</template>
