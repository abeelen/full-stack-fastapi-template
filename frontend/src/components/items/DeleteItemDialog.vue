<script setup lang="ts">
import { useMutation, useQueryClient } from "@tanstack/vue-query"

import { ItemsService } from "@/client"
import ConfirmDialog from "@/components/common/ConfirmDialog.vue"
import { useToast } from "@/composables/useToast"
import { extractErrorMessage } from "@/utils"

const props = defineProps<{ id: string }>()
const open = defineModel<boolean>({ required: true })

const queryClient = useQueryClient()
const { showSuccessToast, showErrorToast } = useToast()

const mutation = useMutation({
  mutationFn: () => ItemsService.deleteItem({ path: { id: props.id } }),
  onSuccess: () => {
    showSuccessToast("The item was deleted successfully")
    open.value = false
  },
  onError: (error) => showErrorToast(extractErrorMessage(error)),
  onSettled: () => queryClient.invalidateQueries(),
})
</script>

<template>
  <ConfirmDialog
    v-model="open"
    title="Delete Item"
    :loading="mutation.isPending.value"
    @confirm="mutation.mutate()"
  >
    This item will be permanently deleted. Are you sure? You will not be able to undo this action.
  </ConfirmDialog>
</template>
