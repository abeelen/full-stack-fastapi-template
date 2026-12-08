<script setup lang="ts">
import { useMutation } from "@tanstack/vue-query"
import { toTypedSchema } from "@vee-validate/zod"
import { useForm } from "vee-validate"
import { useRoute, useRouter } from "vue-router"
import { z } from "zod"

import { LoginService } from "@/client"
import FormPasswordField from "@/components/common/FormPasswordField.vue"
import { useToast } from "@/composables/useToast"
import AuthLayout from "@/layouts/AuthLayout.vue"
import { extractErrorMessage } from "@/utils"

const schema = toTypedSchema(
  z
    .object({
      new_password: z
        .string()
        .min(1, { message: "Password is required" })
        .min(8, { message: "Password must be at least 8 characters" }),
      confirm_password: z.string().min(1, { message: "Password confirmation is required" }),
    })
    .refine((data) => data.new_password === data.confirm_password, {
      message: "The passwords don't match",
      path: ["confirm_password"],
    }),
)

const route = useRoute()
const router = useRouter()
const { showSuccessToast, showErrorToast } = useToast()
const { handleSubmit, resetForm } = useForm({
  validationSchema: schema,
  initialValues: { new_password: "", confirm_password: "" },
})

const mutation = useMutation({
  mutationFn: (data: { new_password: string; token: string }) =>
    LoginService.resetPassword({ body: data }),
  onSuccess: () => {
    showSuccessToast("Password updated successfully")
    resetForm()
    void router.push({ name: "login" })
  },
  onError: (error) => showErrorToast(extractErrorMessage(error)),
})

const onSubmit = handleSubmit((values) => {
  mutation.mutate({ new_password: values.new_password, token: String(route.query.token ?? "") })
})
</script>

<template>
  <AuthLayout>
    <form novalidate class="d-flex flex-column ga-6" @submit.prevent="onSubmit">
      <h1 class="text-h5 font-weight-bold text-center">Reset Password</h1>

      <div class="d-flex flex-column ga-1">
        <FormPasswordField
          name="new_password"
          label="New Password"
          placeholder="New Password"
          testid="new-password-input"
          autocomplete="new-password"
        />
        <FormPasswordField
          name="confirm_password"
          label="Confirm Password"
          placeholder="Confirm Password"
          testid="confirm-password-input"
          autocomplete="new-password"
        />
        <v-btn type="submit" color="primary" size="large" block :loading="mutation.isPending.value">
          Reset Password
        </v-btn>
      </div>

      <p class="text-center text-body-2">
        Remember your password?
        <router-link :to="{ name: 'login' }">Log in</router-link>
      </p>
    </form>
  </AuthLayout>
</template>
