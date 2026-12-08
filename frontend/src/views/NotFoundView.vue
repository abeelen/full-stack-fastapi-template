<script setup lang="ts">
import { useAuthStore } from "@/stores/auth"

const auth = useAuthStore()
</script>

<template>
  <v-main>
    <div
      class="d-flex flex-column align-center justify-center pa-4 text-center"
      style="min-height: 100vh"
      data-testid="not-found"
    >
      <span class="text-h1 font-weight-bold mb-4">404</span>
      <span class="text-h5 font-weight-bold mb-2">Oops!</span>
      <span class="text-body-1 text-medium-emphasis mb-6">
        The page you are looking for was not found.
      </span>
      <v-btn color="primary" :to="{ name: auth.isLoggedIn ? 'dashboard' : 'login' }">Go Back</v-btn>
    </div>
  </v-main>
</template>
