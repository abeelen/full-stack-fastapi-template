<script setup lang="ts">
import { mdiPlus } from "@mdi/js"
import { useMutation, useQueryClient } from "@tanstack/vue-query"
import { toTypedSchema } from "@vee-validate/zod"
import { useForm } from "vee-validate"
import { ref, watch } from "vue"
import { z } from "zod"

import { queryKeys } from "@/api/queries"
import { type UserCreate, UsersService } from "@/client"
import FormCheckbox from "@/components/common/FormCheckbox.vue"
import FormDialog from "@/components/common/FormDialog.vue"
import FormPasswordField from "@/components/common/FormPasswordField.vue"
import FormTextField from "@/components/common/FormTextField.vue"
import { useToast } from "@/composables/useToast"
import { extractErrorMessage } from "@/utils"

const schema = toTypedSchema(
  z
    .object({
      email: z.string().email({ message: "Invalid email address" }),
      full_name: z.string().optional(),
      password: z
        .string()
        .min(1, { message: "Password is required" })
        .min(8, { message: "Password must be at least 8 characters" }),
      confirm_password: z.string().min(1, { message: "Please confirm your password" }),
      is_superuser: z.boolean(),
      is_active: z.boolean(),
    })
    .refine((data) => data.password === data.confirm_password, {
      message: "The passwords don't match",
      path: ["confirm_password"],
    }),
)

const initialValues = {
  email: "",
  full_name: "",
  password: "",
  confirm_password: "",
  is_superuser: false,
  is_active: false,
}

const open = ref(false)
const queryClient = useQueryClient()
const { showSuccessToast, showErrorToast } = useToast()
const { handleSubmit, resetForm } = useForm({ validationSchema: schema, initialValues })

watch(open, (isOpen) => {
  if (!isOpen) resetForm({ values: initialValues })
})

const mutation = useMutation({
  mutationFn: (data: UserCreate) => UsersService.createUser({ body: data }),
  onSuccess: () => {
    showSuccessToast("User created successfully")
    open.value = false
  },
  onError: (error) => showErrorToast(extractErrorMessage(error)),
  onSettled: () => queryClient.invalidateQueries({ queryKey: queryKeys.users }),
})

const onSubmit = handleSubmit(({ confirm_password: _, ...data }) => mutation.mutate(data))
</script>

<template>
  <v-btn color="primary" :prepend-icon="mdiPlus" @click="open = true">Add User</v-btn>
  <FormDialog
    v-model="open"
    title="Add User"
    description="Fill in the form below to add a new user to the system."
    :loading="mutation.isPending.value"
    @submit="onSubmit"
  >
    <FormTextField name="email" label="Email *" type="email" placeholder="Email" required />
    <FormTextField name="full_name" label="Full Name" placeholder="Full name" />
    <FormPasswordField name="password" label="Set Password *" placeholder="Password" required />
    <FormPasswordField
      name="confirm_password"
      label="Confirm Password *"
      placeholder="Password"
      required
    />
    <FormCheckbox name="is_superuser" label="Is superuser?" />
    <FormCheckbox name="is_active" label="Is active?" />
  </FormDialog>
</template>
