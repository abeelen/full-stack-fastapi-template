<script setup lang="ts">
import { computed } from "vue"
import { useTheme } from "vuetify"

const props = defineProps<{ variant?: "full" | "icon" }>()

const theme = useTheme()
const suffix = computed(() => (theme.current.value.dark ? "-light" : ""))
const src = computed(
  () => `/assets/images/fastapi-${props.variant === "icon" ? "icon" : "logo"}${suffix.value}.svg`,
)
</script>

<template>
  <img :src="src" alt="FastAPI" :class="variant === 'icon' ? 'logo-icon' : 'logo-full'" />
</template>

<style scoped>
.logo-full {
  height: 32px;
}
.logo-icon {
  height: 24px;
}
</style>
