<script setup lang="ts">
import { mdiEye, mdiEyeOff } from "@mdi/js"
import { ref } from "vue"

import FormTextField from "./FormTextField.vue"

defineProps<{
  name: string
  label: string
  placeholder?: string
  testid?: string
  required?: boolean
  autocomplete?: string
}>()

const visible = ref(false)
</script>

<template>
  <FormTextField
    :name="name"
    :label="label"
    :placeholder="placeholder"
    :testid="testid"
    :required="required"
    :autocomplete="autocomplete"
    :type="visible ? 'text' : 'password'"
  >
    <template #append-inner>
      <v-btn
        :icon="visible ? mdiEyeOff : mdiEye"
        :aria-label="visible ? 'Hide password' : 'Show password'"
        variant="text"
        size="small"
        tabindex="-1"
        @click="visible = !visible"
      />
    </template>
  </FormTextField>
</template>
