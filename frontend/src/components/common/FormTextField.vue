<script setup lang="ts">
import { useField } from "vee-validate"
import { onMounted, useTemplateRef } from "vue"

const props = defineProps<{
  name: string
  label: string
  type?: string
  placeholder?: string
  /** Rendered as `data-testid` on the native <input> (Vuetify puts `data-*` on its wrapper). */
  testid?: string
  required?: boolean
  autocomplete?: string
}>()

// Validate on blur, then keep the error fresh while the user fixes it
const { value, errorMessage, handleBlur, validate } = useField<string | undefined>(
  () => props.name,
  undefined,
  { validateOnValueUpdate: false },
)

const field = useTemplateRef("field")
onMounted(() => {
  if (props.testid) {
    field.value?.$el.querySelector("input")?.setAttribute("data-testid", props.testid)
  }
})

function onInput(next: string) {
  value.value = next
  if (errorMessage.value) void validate()
}
</script>

<template>
  <v-text-field
    ref="field"
    :model-value="value"
    :name="name"
    :label="label"
    :type="type ?? 'text'"
    :placeholder="placeholder"
    :autocomplete="autocomplete"
    :error-messages="errorMessage"
    :required="required"
    persistent-placeholder
    @update:model-value="onInput"
    @blur="handleBlur($event, true)"
  >
    <template v-if="$slots['append-inner']" #append-inner>
      <slot name="append-inner" />
    </template>
  </v-text-field>
</template>
