import { AxiosError } from "axios"
import type { Router } from "vue-router"

import { client } from "@/client/client.gen"
import { useAuthStore } from "@/stores/auth"

/**
 * Configures the generated API client: base URL, bearer token and
 * global handling of expired / invalid sessions (401 and 403).
 */
export function configureApiClient(router: Router) {
  client.setConfig({
    baseURL: import.meta.env.VITE_API_URL ?? "",
    auth: () => useAuthStore().token ?? "",
  })

  client.instance.interceptors.response.use(undefined, (error: unknown) => {
    if (error instanceof AxiosError && [401, 403].includes(error.response?.status ?? 0)) {
      const auth = useAuthStore()
      // Login failures also come back as 4xx: only react when a session existed
      if (auth.isLoggedIn) {
        auth.clearSession()
        void router.push({ name: "login" })
      }
    }
    return Promise.reject(error)
  })
}
