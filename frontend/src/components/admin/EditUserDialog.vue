<script setup lang="ts">
import { useMutation, useQueryClient } from "@tanstack/vue-query"
import { toTypedSchema } from "@vee-validate/zod"
import { useForm } from "vee-validate"
import { watch } from "vue"
import { z } from "zod"

import { queryKeys } from "@/api/queries"
import { type UserPublic, UsersService, type UserUpdate } from "@/client"
import FormCheckbox from "@/components/common/FormCheckbox.vue"
import FormDialog from "@/components/common/FormDialog.vue"
import FormPasswordField from "@/components/common/FormPasswordField.vue"
import FormTextField from "@/components/common/FormTextField.vue"
import { useToast } from "@/composables/useToast"
import { extractErrorMessage } from "@/utils"

const props = defineProps<{ user: UserPublic }>()
const open = defineModel<boolean>({ required: true })

const schema = toTypedSchema(
  z
    .object({
      email: z.string().email({ message: "Invalid email address" }),
      full_name: z.string().optional(),
      password: z
        .string()
        .min(8, { message: "Password must be at least 8 characters" })
        .optional()
        .or(z.literal("")),
      confirm_password: z.string().optional(),
      is_superuser: z.boolean().optional(),
      is_active: z.boolean().optional(),
    })
    .refine((data) => !data.password || data.password === data.confirm_password, {
      message: "The passwords don't match",
      path: ["confirm_password"],
    }),
)

const currentValues = () => ({
  email: props.user.email,
  full_name: props.user.full_name ?? "",
  password: "",
  confirm_password: "",
  is_superuser: props.user.is_superuser,
  is_active: props.user.is_active,
})

const queryClient = useQueryClient()
const { showSuccessToast, showErrorToast } = useToast()
const { handleSubmit, resetForm } = useForm({
  validationSchema: schema,
  initialValues: currentValues(),
})

watch(open, (isOpen) => {
  if (isOpen) resetForm({ values: currentValues() })
})

const mutation = useMutation({
  mutationFn: (data: UserUpdate) =>
    UsersService.updateUser({ path: { user_id: props.user.id }, body: data }),
  onSuccess: () => {
    showSuccessToast("User updated successfully")
    open.value = false
  },
  onError: (error) => showErrorToast(extractErrorMessage(error)),
  onSettled: () => queryClient.invalidateQueries({ queryKey: queryKeys.users }),
})

const onSubmit = handleSubmit(({ confirm_password: _, ...data }) => {
  // An empty password means "keep the current one"
  mutation.mutate({ ...data, password: data.password || undefined })
})
</script>

<template>
  <FormDialog
    v-model="open"
    title="Edit User"
    description="Update the user details below."
    :loading="mutation.isPending.value"
    @submit="onSubmit"
  >
    <FormTextField name="email" label="Email *" type="email" placeholder="Email" required />
    <FormTextField name="full_name" label="Full Name" placeholder="Full name" />
    <FormPasswordField name="password" label="Set Password" placeholder="Password" />
    <FormPasswordField name="confirm_password" label="Confirm Password" placeholder="Password" />
    <FormCheckbox name="is_superuser" label="Is superuser?" />
    <FormCheckbox name="is_active" label="Is active?" />
  </FormDialog>
</template>
