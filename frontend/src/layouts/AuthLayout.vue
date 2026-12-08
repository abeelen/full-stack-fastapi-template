<script setup lang="ts">
import AppearanceMenu from "@/components/common/AppearanceMenu.vue"
import AppFooter from "@/components/common/AppFooter.vue"
import Logo from "@/components/common/Logo.vue"
</script>

<template>
  <v-main>
    <v-row no-gutters class="min-vh-100">
      <v-col lg="6" class="d-none d-lg-flex align-center justify-center bg-surface-variant">
        <Logo variant="full" class="auth-logo" />
      </v-col>
      <v-col cols="12" lg="6" class="d-flex flex-column pa-6 pa-md-10 ga-4">
        <div class="d-flex justify-end">
          <AppearanceMenu variant="icon" />
        </div>
        <div class="d-flex flex-grow-1 align-center justify-center">
          <div class="auth-content">
            <slot />
          </div>
        </div>
        <AppFooter />
      </v-col>
    </v-row>
  </v-main>
</template>

<style scoped>
.min-vh-100 {
  min-height: 100vh;
}
.auth-content {
  width: 100%;
  max-width: 320px;
}
.auth-logo {
  height: 64px;
}
</style>
