<script setup lang="ts">
import { mdiPlus } from "@mdi/js"
import { useMutation, useQueryClient } from "@tanstack/vue-query"
import { toTypedSchema } from "@vee-validate/zod"
import { useForm } from "vee-validate"
import { ref, watch } from "vue"
import { z } from "zod"

import { queryKeys } from "@/api/queries"
import { type ItemCreate, ItemsService } from "@/client"
import FormDialog from "@/components/common/FormDialog.vue"
import FormTextField from "@/components/common/FormTextField.vue"
import { useToast } from "@/composables/useToast"
import { extractErrorMessage } from "@/utils"

const schema = toTypedSchema(
  z.object({
    title: z.string().min(1, { message: "Title is required" }),
    description: z.string().optional(),
  }),
)

const open = ref(false)
const queryClient = useQueryClient()
const { showSuccessToast, showErrorToast } = useToast()
const initialValues = { title: "", description: "" }
const { handleSubmit, resetForm } = useForm({ validationSchema: schema, initialValues })

watch(open, (isOpen) => {
  if (!isOpen) resetForm({ values: initialValues })
})

const mutation = useMutation({
  mutationFn: (data: ItemCreate) => ItemsService.createItem({ body: data }),
  onSuccess: () => {
    showSuccessToast("Item created successfully")
    open.value = false
  },
  onError: (error) => showErrorToast(extractErrorMessage(error)),
  onSettled: () => queryClient.invalidateQueries({ queryKey: queryKeys.items }),
})

const onSubmit = handleSubmit((values) => mutation.mutate(values))
</script>

<template>
  <v-btn color="primary" :prepend-icon="mdiPlus" @click="open = true">Add Item</v-btn>
  <FormDialog
    v-model="open"
    title="Add Item"
    description="Fill in the details to add a new item."
    :loading="mutation.isPending.value"
    @submit="onSubmit"
  >
    <FormTextField name="title" label="Title *" placeholder="Title" required />
    <FormTextField name="description" label="Description" placeholder="Description" />
  </FormDialog>
</template>
