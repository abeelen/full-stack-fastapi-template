<script setup lang="ts">
const open = defineModel<boolean>({ required: true })

defineProps<{
  title: string
  description?: string
  loading?: boolean
  submitLabel?: string
  submitDisabled?: boolean
}>()

const emit = defineEmits<{ submit: [] }>()
</script>

<template>
  <v-dialog v-model="open" max-width="448">
    <v-card>
      <form novalidate @submit.prevent="emit('submit')">
        <v-card-title class="pt-4">{{ title }}</v-card-title>
        <v-card-subtitle v-if="description" class="text-wrap">{{ description }}</v-card-subtitle>
        <v-card-text class="pb-0">
          <slot />
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn variant="outlined" :disabled="loading" @click="open = false">Cancel</v-btn>
          <v-btn
            type="submit"
            color="primary"
            variant="flat"
            :loading="loading"
            :disabled="submitDisabled"
          >
            {{ submitLabel ?? "Save" }}
          </v-btn>
        </v-card-actions>
      </form>
    </v-card>
  </v-dialog>
</template>
