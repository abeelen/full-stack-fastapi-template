<script setup lang="ts">
import { mdiGithub, mdiLinkedin, mdiTwitter } from "@mdi/js"

const links = [
  { icon: mdiGithub, href: "https://github.com/fastapi/fastapi", label: "GitHub" },
  { icon: mdiTwitter, href: "https://x.com/fastapi", label: "X" },
  { icon: mdiLinkedin, href: "https://linkedin.com/company/fastapi", label: "LinkedIn" },
]
const year = new Date().getFullYear()
</script>

<template>
  <footer class="d-flex flex-column flex-sm-row align-center justify-space-between ga-4 px-6 py-4">
    <p class="text-body-2 text-medium-emphasis">Full Stack FastAPI Template - {{ year }}</p>
    <div class="d-flex ga-1">
      <v-btn
        v-for="link in links"
        :key="link.label"
        :icon="link.icon"
        :href="link.href"
        :aria-label="link.label"
        target="_blank"
        rel="noopener noreferrer"
        variant="text"
        size="small"
      />
    </div>
  </footer>
</template>
