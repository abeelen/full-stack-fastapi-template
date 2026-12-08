import { createPinia, setActivePinia } from "pinia"
import { beforeEach, describe, expect, it } from "vitest"

import { useAuthStore } from "@/stores/auth"

describe("auth store", () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it("starts logged out without a stored token", () => {
    expect(useAuthStore().isLoggedIn).toBe(false)
  })

  it("restores the session from localStorage", () => {
    localStorage.setItem("access_token", "abc")
    setActivePinia(createPinia())
    const auth = useAuthStore()
    expect(auth.isLoggedIn).toBe(true)
    expect(auth.token).toBe("abc")
  })

  it("persists the token on login and removes it on logout", () => {
    const auth = useAuthStore()
    auth.setToken("jwt")
    expect(localStorage.getItem("access_token")).toBe("jwt")
    expect(auth.isLoggedIn).toBe(true)

    auth.clearSession()
    expect(localStorage.getItem("access_token")).toBeNull()
    expect(auth.isLoggedIn).toBe(false)
  })
})
