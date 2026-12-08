<script setup lang="ts">
import { useMutation, useQueryClient } from "@tanstack/vue-query"
import { toTypedSchema } from "@vee-validate/zod"
import { useForm } from "vee-validate"
import { ref } from "vue"
import { z } from "zod"

import { type UserUpdateMe, UsersService } from "@/client"
import FormTextField from "@/components/common/FormTextField.vue"
import { useAuth } from "@/composables/useAuth"
import { useToast } from "@/composables/useToast"
import { extractErrorMessage } from "@/utils"

const schema = toTypedSchema(
  z.object({
    full_name: z.string().max(30).optional(),
    email: z.string().email({ message: "Invalid email address" }),
  }),
)

const { user } = useAuth()
const queryClient = useQueryClient()
const { showSuccessToast, showErrorToast } = useToast()

const editMode = ref(false)
const { handleSubmit, resetForm, meta } = useForm({
  validationSchema: schema,
  initialValues: { full_name: user.value?.full_name ?? "", email: user.value?.email ?? "" },
})

const mutation = useMutation({
  mutationFn: (data: UserUpdateMe) => UsersService.updateUserMe({ body: data }),
  onSuccess: () => {
    showSuccessToast("User updated successfully")
    editMode.value = false
  },
  onError: (error) => showErrorToast(extractErrorMessage(error)),
  onSettled: () => queryClient.invalidateQueries(),
})

const onSubmit = handleSubmit((data) => {
  // Only send the fields that changed
  const update: UserUpdateMe = {}
  if (data.full_name !== (user.value?.full_name ?? "")) update.full_name = data.full_name
  if (data.email !== user.value?.email) update.email = data.email
  mutation.mutate(update)
})

function startEdit() {
  // Start from the latest server values (the user query may have resolved after mount)
  resetForm({
    values: { full_name: user.value?.full_name ?? "", email: user.value?.email ?? "" },
  })
  editMode.value = true
}

function onCancel() {
  editMode.value = false
}
</script>

<template>
  <div style="max-width: 448px">
    <h3 class="text-h6 py-4">User Information</h3>
    <form novalidate class="d-flex flex-column ga-4" @submit.prevent="onSubmit">
      <template v-if="editMode">
        <FormTextField name="full_name" label="Full name" />
        <FormTextField name="email" label="Email" type="email" />
      </template>
      <template v-else>
        <div>
          <div class="text-body-2 font-weight-medium">Full name</div>
          <p :class="['py-2 text-truncate', { 'text-medium-emphasis': !user?.full_name }]">
            {{ user?.full_name || "N/A" }}
          </p>
        </div>
        <div>
          <div class="text-body-2 font-weight-medium">Email</div>
          <p class="py-2 text-truncate">{{ user?.email }}</p>
        </div>
      </template>

      <div class="d-flex ga-3">
        <template v-if="editMode">
          <v-btn
            type="submit"
            color="primary"
            :loading="mutation.isPending.value"
            :disabled="!meta.dirty"
          >
            Save
          </v-btn>
          <v-btn variant="outlined" :disabled="mutation.isPending.value" @click="onCancel">
            Cancel
          </v-btn>
        </template>
        <v-btn v-else color="primary" @click="startEdit">Edit</v-btn>
      </div>
    </form>
  </div>
</template>
