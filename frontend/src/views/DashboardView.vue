<script setup lang="ts">
import { useAuth } from "@/composables/useAuth"

const { user } = useAuth()
</script>

<template>
  <div>
    <h1 class="text-h5 text-truncate" style="max-width: 24rem">
      Hi, {{ user?.full_name || user?.email }} 👋
    </h1>
    <p class="text-medium-emphasis">Welcome back, nice to see you again!!!</p>
  </div>
</template>
