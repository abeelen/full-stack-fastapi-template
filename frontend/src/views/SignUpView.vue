<script setup lang="ts">
import { toTypedSchema } from "@vee-validate/zod"
import { useForm } from "vee-validate"
import { z } from "zod"

import FormPasswordField from "@/components/common/FormPasswordField.vue"
import FormTextField from "@/components/common/FormTextField.vue"
import { useAuth } from "@/composables/useAuth"
import AuthLayout from "@/layouts/AuthLayout.vue"

const schema = toTypedSchema(
  z
    .object({
      email: z.string().email({ message: "Invalid email address" }),
      full_name: z.string().min(1, { message: "Full Name is required" }),
      password: z
        .string()
        .min(1, { message: "Password is required" })
        .min(8, { message: "Password must be at least 8 characters" }),
      confirm_password: z.string().min(1, { message: "Password confirmation is required" }),
    })
    .refine((data) => data.password === data.confirm_password, {
      message: "The passwords don't match",
      path: ["confirm_password"],
    }),
)

const { signUpMutation } = useAuth()
const { handleSubmit } = useForm({
  validationSchema: schema,
  initialValues: { email: "", full_name: "", password: "", confirm_password: "" },
})

const onSubmit = handleSubmit(({ confirm_password: _, ...data }) => {
  if (signUpMutation.isPending.value) return
  signUpMutation.mutate(data)
})
</script>

<template>
  <AuthLayout>
    <form novalidate class="d-flex flex-column ga-6" @submit.prevent="onSubmit">
      <h1 class="text-h5 font-weight-bold text-center">Create an account</h1>

      <div class="d-flex flex-column ga-1">
        <FormTextField
          name="full_name"
          label="Full Name"
          placeholder="User"
          testid="full-name-input"
        />
        <FormTextField
          name="email"
          label="Email"
          type="email"
          placeholder="user@example.com"
          testid="email-input"
          autocomplete="username"
        />
        <FormPasswordField
          name="password"
          label="Password"
          placeholder="Password"
          testid="password-input"
          autocomplete="new-password"
        />
        <FormPasswordField
          name="confirm_password"
          label="Confirm Password"
          placeholder="Confirm Password"
          testid="confirm-password-input"
          autocomplete="new-password"
        />
        <v-btn
          type="submit"
          color="primary"
          size="large"
          block
          :loading="signUpMutation.isPending.value"
        >
          Sign Up
        </v-btn>
      </div>

      <p class="text-center text-body-2">
        Already have an account?
        <router-link :to="{ name: 'login' }">Log in</router-link>
      </p>
    </form>
  </AuthLayout>
</template>
