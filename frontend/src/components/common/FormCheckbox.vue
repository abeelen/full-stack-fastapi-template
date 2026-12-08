<script setup lang="ts">
import { useField } from "vee-validate"

const props = defineProps<{ name: string; label: string }>()

const { value } = useField<boolean | undefined>(() => props.name)
</script>

<template>
  <v-checkbox v-model="value" :label="label" :name="name" density="compact" hide-details />
</template>
