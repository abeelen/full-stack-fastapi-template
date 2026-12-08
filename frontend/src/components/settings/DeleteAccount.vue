<script setup lang="ts">
import { useMutation, useQueryClient } from "@tanstack/vue-query"
import { ref } from "vue"

import { UsersService } from "@/client"
import ConfirmDialog from "@/components/common/ConfirmDialog.vue"
import { useAuth } from "@/composables/useAuth"
import { useToast } from "@/composables/useToast"
import { extractErrorMessage } from "@/utils"

const open = ref(false)
const queryClient = useQueryClient()
const { logout } = useAuth()
const { showSuccessToast, showErrorToast } = useToast()

const mutation = useMutation({
  mutationFn: () => UsersService.deleteUserMe(),
  onSuccess: () => {
    showSuccessToast("Your account has been successfully deleted")
    open.value = false
    logout()
  },
  onError: (error) => showErrorToast(extractErrorMessage(error)),
  onSettled: () => queryClient.invalidateQueries({ queryKey: ["currentUser"] }),
})
</script>

<template>
  <v-card variant="outlined" border="error md" class="mt-4 pa-4" style="max-width: 448px">
    <h3 class="text-subtitle-1 font-weight-bold text-error">Delete Account</h3>
    <p class="mt-1 text-body-2 text-medium-emphasis">
      Permanently delete your account and all associated data.
    </p>
    <v-btn color="error" class="mt-3" @click="open = true">Delete Account</v-btn>
  </v-card>

  <ConfirmDialog
    v-model="open"
    title="Confirmation Required"
    :loading="mutation.isPending.value"
    @confirm="mutation.mutate()"
  >
    All your account data will be <strong>permanently deleted.</strong> If you are sure, please
    click <strong>"Confirm"</strong> to proceed. This action cannot be undone.
  </ConfirmDialog>
</template>
