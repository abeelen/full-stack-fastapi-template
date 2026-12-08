<script setup lang="ts">
import { useToast } from "@/composables/useToast"

const { toasts, dismiss } = useToast()
</script>

<template>
  <div class="toast-container" role="region" aria-label="Notifications">
    <transition-group name="toast">
      <v-alert
        v-for="toast in toasts"
        :key="toast.id"
        :type="toast.kind"
        :title="toast.title"
        :text="toast.description"
        variant="flat"
        closable
        elevation="4"
        class="mb-2"
        role="status"
        @click:close="dismiss(toast.id)"
      />
    </transition-group>
  </div>
</template>

<style scoped>
.toast-container {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 3000;
  width: min(360px, calc(100vw - 32px));
}
.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(24px);
}
</style>
