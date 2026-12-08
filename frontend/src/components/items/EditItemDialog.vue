<script setup lang="ts">
import { useMutation, useQueryClient } from "@tanstack/vue-query"
import { toTypedSchema } from "@vee-validate/zod"
import { useForm } from "vee-validate"
import { watch } from "vue"
import { z } from "zod"

import { queryKeys } from "@/api/queries"
import { type ItemPublic, ItemsService, type ItemUpdate } from "@/client"
import FormDialog from "@/components/common/FormDialog.vue"
import FormTextField from "@/components/common/FormTextField.vue"
import { useToast } from "@/composables/useToast"
import { extractErrorMessage } from "@/utils"

const props = defineProps<{ item: ItemPublic }>()
const open = defineModel<boolean>({ required: true })

const schema = toTypedSchema(
  z.object({
    title: z.string().min(1, { message: "Title is required" }),
    description: z.string().optional(),
  }),
)

const queryClient = useQueryClient()
const { showSuccessToast, showErrorToast } = useToast()
const { handleSubmit, resetForm } = useForm({
  validationSchema: schema,
  initialValues: { title: props.item.title, description: props.item.description ?? undefined },
})

// Start from the item's current values every time the dialog opens
watch(open, (isOpen) => {
  if (isOpen) {
    resetForm({
      values: { title: props.item.title, description: props.item.description ?? undefined },
    })
  }
})

const mutation = useMutation({
  mutationFn: (data: ItemUpdate) =>
    ItemsService.updateItem({ path: { id: props.item.id }, body: data }),
  onSuccess: () => {
    showSuccessToast("Item updated successfully")
    open.value = false
  },
  onError: (error) => showErrorToast(extractErrorMessage(error)),
  onSettled: () => queryClient.invalidateQueries({ queryKey: queryKeys.items }),
})

const onSubmit = handleSubmit((values) => mutation.mutate(values))
</script>

<template>
  <FormDialog
    v-model="open"
    title="Edit Item"
    description="Update the item details below."
    :loading="mutation.isPending.value"
    @submit="onSubmit"
  >
    <FormTextField name="title" label="Title *" placeholder="Title" required />
    <FormTextField name="description" label="Description" placeholder="Description" />
  </FormDialog>
</template>
