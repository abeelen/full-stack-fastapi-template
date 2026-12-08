<script setup lang="ts">
import { useMutation, useQueryClient } from "@tanstack/vue-query"

import { UsersService } from "@/client"
import ConfirmDialog from "@/components/common/ConfirmDialog.vue"
import { useToast } from "@/composables/useToast"
import { extractErrorMessage } from "@/utils"

const props = defineProps<{ id: string }>()
const open = defineModel<boolean>({ required: true })

const queryClient = useQueryClient()
const { showSuccessToast, showErrorToast } = useToast()

const mutation = useMutation({
  mutationFn: () => UsersService.deleteUser({ path: { user_id: props.id } }),
  onSuccess: () => {
    showSuccessToast("The user was deleted successfully")
    open.value = false
  },
  onError: (error) => showErrorToast(extractErrorMessage(error)),
  // Deleting a user also deletes their items
  onSettled: () => queryClient.invalidateQueries(),
})
</script>

<template>
  <ConfirmDialog
    v-model="open"
    title="Delete User"
    :loading="mutation.isPending.value"
    @confirm="mutation.mutate()"
  >
    All items associated with this user will also be <strong>permanently deleted.</strong> Are you
    sure? You will not be able to undo this action.
  </ConfirmDialog>
</template>
