<script setup lang="ts">
import { useMutation } from "@tanstack/vue-query"
import { toTypedSchema } from "@vee-validate/zod"
import { useForm } from "vee-validate"
import { z } from "zod"

import { LoginService } from "@/client"
import FormTextField from "@/components/common/FormTextField.vue"
import { useToast } from "@/composables/useToast"
import AuthLayout from "@/layouts/AuthLayout.vue"
import { extractErrorMessage } from "@/utils"

const schema = toTypedSchema(
  z.object({ email: z.string().email({ message: "Invalid email address" }) }),
)

const { showSuccessToast, showErrorToast } = useToast()
const { handleSubmit, resetForm } = useForm({
  validationSchema: schema,
  initialValues: { email: "" },
})

const mutation = useMutation({
  mutationFn: (data: { email: string }) =>
    LoginService.recoverPassword({ path: { email: data.email } }),
  onSuccess: () => {
    showSuccessToast("Password recovery email sent successfully")
    resetForm()
  },
  onError: (error) => showErrorToast(extractErrorMessage(error)),
})

const onSubmit = handleSubmit((values) => {
  if (mutation.isPending.value) return
  mutation.mutate(values)
})
</script>

<template>
  <AuthLayout>
    <form novalidate class="d-flex flex-column ga-6" @submit.prevent="onSubmit">
      <h1 class="text-h5 font-weight-bold text-center">Password Recovery</h1>

      <div class="d-flex flex-column ga-1">
        <FormTextField
          name="email"
          label="Email"
          type="email"
          placeholder="user@example.com"
          testid="email-input"
        />
        <v-btn type="submit" color="primary" size="large" block :loading="mutation.isPending.value">
          Continue
        </v-btn>
      </div>

      <p class="text-center text-body-2">
        Remember your password?
        <router-link :to="{ name: 'login' }">Log in</router-link>
      </p>
    </form>
  </AuthLayout>
</template>
