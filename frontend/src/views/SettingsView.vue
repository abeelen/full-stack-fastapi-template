<script setup lang="ts">
import { ref } from "vue"

import ChangePassword from "@/components/settings/ChangePassword.vue"
import DeleteAccount from "@/components/settings/DeleteAccount.vue"
import UserInformation from "@/components/settings/UserInformation.vue"
import { useAuth } from "@/composables/useAuth"

const { user } = useAuth()
const tab = ref("my-profile")

const tabs = [
  { value: "my-profile", title: "My profile" },
  { value: "password", title: "Password" },
  { value: "danger-zone", title: "Danger zone" },
]
</script>

<template>
  <div v-if="user" class="d-flex flex-column ga-6">
    <div>
      <h1 class="text-h5 font-weight-bold">User Settings</h1>
      <p class="text-medium-emphasis">Manage your account settings and preferences</p>
    </div>

    <div>
      <v-tabs v-model="tab">
        <v-tab v-for="item in tabs" :key="item.value" :value="item.value">{{ item.title }}</v-tab>
      </v-tabs>
      <v-tabs-window v-model="tab">
        <v-tabs-window-item value="my-profile"><UserInformation /></v-tabs-window-item>
        <v-tabs-window-item value="password"><ChangePassword /></v-tabs-window-item>
        <v-tabs-window-item value="danger-zone"><DeleteAccount /></v-tabs-window-item>
      </v-tabs-window>
    </div>
  </div>
</template>
