import { useMutation, useQuery, useQueryClient } from "@tanstack/vue-query"
import { computed } from "vue"
import { useRouter } from "vue-router"

import { currentUserQuery, queryKeys } from "@/api/queries"
import {
  type Body_login_login_access_token as AccessToken,
  LoginService,
  type UserRegister,
  UsersService,
} from "@/client"
import { useToast } from "@/composables/useToast"
import { useAuthStore } from "@/stores/auth"
import { extractErrorMessage } from "@/utils"

export function useAuth() {
  const auth = useAuthStore()
  const router = useRouter()
  const queryClient = useQueryClient()
  const { showErrorToast } = useToast()

  const { data: user } = useQuery({
    ...currentUserQuery(),
    enabled: computed(() => auth.isLoggedIn),
  })

  const signUpMutation = useMutation({
    mutationFn: (data: UserRegister) => UsersService.registerUser({ body: data }),
    onSuccess: () => router.push({ name: "login" }),
    onError: (error) => showErrorToast(extractErrorMessage(error)),
    onSettled: () => queryClient.invalidateQueries({ queryKey: queryKeys.users }),
  })

  const loginMutation = useMutation({
    mutationFn: async (data: AccessToken) => {
      const response = await LoginService.loginAccessToken({ body: data })
      auth.setToken(response.data.access_token)
    },
    onSuccess: () => router.push({ name: "dashboard" }),
    onError: (error) => showErrorToast(extractErrorMessage(error)),
  })

  function logout() {
    auth.clearSession()
    // Never keep another user's cached data around
    queryClient.clear()
    void router.push({ name: "login" })
  }

  return { user, signUpMutation, loginMutation, logout }
}
