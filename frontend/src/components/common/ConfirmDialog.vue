<script setup lang="ts">
const open = defineModel<boolean>({ required: true })

defineProps<{ title: string; loading?: boolean }>()

const emit = defineEmits<{ confirm: [] }>()
</script>

<template>
  <v-dialog v-model="open" max-width="448">
    <v-card>
      <v-card-title class="pt-4">{{ title }}</v-card-title>
      <v-card-text class="text-medium-emphasis">
        <slot />
      </v-card-text>
      <v-card-actions class="pa-4">
        <v-spacer />
        <v-btn variant="outlined" :disabled="loading" @click="open = false">Cancel</v-btn>
        <v-btn color="error" variant="flat" :loading="loading" @click="emit('confirm')">
          Delete
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
