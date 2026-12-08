<script setup lang="ts">
import { useMutation } from "@tanstack/vue-query"
import { toTypedSchema } from "@vee-validate/zod"
import { useForm } from "vee-validate"
import { z } from "zod"

import { type UpdatePassword, UsersService } from "@/client"
import FormPasswordField from "@/components/common/FormPasswordField.vue"
import { useToast } from "@/composables/useToast"
import { extractErrorMessage } from "@/utils"

const password = z
  .string()
  .min(1, { message: "Password is required" })
  .min(8, { message: "Password must be at least 8 characters" })

const schema = toTypedSchema(
  z
    .object({
      current_password: password,
      new_password: password,
      confirm_password: z.string().min(1, { message: "Password confirmation is required" }),
    })
    .refine((data) => data.new_password === data.confirm_password, {
      message: "The passwords don't match",
      path: ["confirm_password"],
    }),
)

const { showSuccessToast, showErrorToast } = useToast()
const { handleSubmit, resetForm } = useForm({
  validationSchema: schema,
  initialValues: { current_password: "", new_password: "", confirm_password: "" },
})

const mutation = useMutation({
  mutationFn: (data: UpdatePassword) => UsersService.updatePasswordMe({ body: data }),
  onSuccess: () => {
    showSuccessToast("Password updated successfully")
    resetForm()
  },
  onError: (error) => showErrorToast(extractErrorMessage(error)),
})

const onSubmit = handleSubmit(({ confirm_password: _, ...data }) => mutation.mutate(data))
</script>

<template>
  <div style="max-width: 448px">
    <h3 class="text-h6 py-4">Change Password</h3>
    <form novalidate class="d-flex flex-column ga-1" @submit.prevent="onSubmit">
      <FormPasswordField
        name="current_password"
        label="Current Password"
        placeholder="••••••••"
        testid="current-password-input"
        autocomplete="current-password"
      />
      <FormPasswordField
        name="new_password"
        label="New Password"
        placeholder="••••••••"
        testid="new-password-input"
        autocomplete="new-password"
      />
      <FormPasswordField
        name="confirm_password"
        label="Confirm Password"
        placeholder="••••••••"
        testid="confirm-password-input"
        autocomplete="new-password"
      />
      <div>
        <v-btn type="submit" color="primary" :loading="mutation.isPending.value">
          Update Password
        </v-btn>
      </div>
    </form>
  </div>
</template>
