<script setup lang="ts">
import { toTypedSchema } from "@vee-validate/zod"
import { useForm } from "vee-validate"
import { z } from "zod"

import FormPasswordField from "@/components/common/FormPasswordField.vue"
import FormTextField from "@/components/common/FormTextField.vue"
import { useAuth } from "@/composables/useAuth"
import AuthLayout from "@/layouts/AuthLayout.vue"

const schema = toTypedSchema(
  z.object({
    username: z.string().email({ message: "Invalid email address" }),
    password: z
      .string()
      .min(1, { message: "Password is required" })
      .min(8, { message: "Password must be at least 8 characters" }),
  }),
)

const { loginMutation } = useAuth()
const { handleSubmit } = useForm({
  validationSchema: schema,
  initialValues: { username: "", password: "" },
})

const onSubmit = handleSubmit((values) => {
  if (loginMutation.isPending.value) return
  loginMutation.mutate(values)
})
</script>

<template>
  <AuthLayout>
    <form novalidate class="d-flex flex-column ga-6" @submit.prevent="onSubmit">
      <h1 class="text-h5 font-weight-bold text-center">Login to your account</h1>

      <div class="d-flex flex-column ga-1">
        <FormTextField
          name="username"
          label="Email"
          type="email"
          placeholder="user@example.com"
          testid="email-input"
          autocomplete="username"
        />
        <div>
          <div class="d-flex justify-end">
            <router-link :to="{ name: 'recover-password' }" class="text-body-2">
              Forgot your password?
            </router-link>
          </div>
          <FormPasswordField
            name="password"
            label="Password"
            placeholder="Password"
            testid="password-input"
            autocomplete="current-password"
          />
        </div>
        <v-btn
          type="submit"
          color="primary"
          size="large"
          block
          :loading="loginMutation.isPending.value"
        >
          Log In
        </v-btn>
      </div>

      <p class="text-center text-body-2">
        Don't have an account yet?
        <router-link :to="{ name: 'signup' }">Sign up</router-link>
      </p>
    </form>
  </AuthLayout>
</template>
