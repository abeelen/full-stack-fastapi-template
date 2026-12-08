import { createPinia, setActivePinia } from "pinia"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { queryClient } from "@/api/queryClient"
import { router } from "@/router"
import { useAuthStore } from "@/stores/auth"

async function goTo(path: string) {
  await router.push(path)
  return router.currentRoute.value
}

describe("router guards", () => {
  beforeEach(async () => {
    localStorage.clear()
    setActivePinia(createPinia())
    queryClient.clear()
    // Reset to a neutral, public location between tests (so that pushing /login is a real navigation)
    await router.replace("/neutral/location")
  })

  it("redirects anonymous users from protected pages to /login", async () => {
    expect((await goTo("/settings")).name).toBe("login")
    expect((await goTo("/items")).name).toBe("login")
  })

  it("redirects logged-in users away from guest-only pages", async () => {
    useAuthStore().setToken("jwt")
    expect((await goTo("/login")).name).toBe("dashboard")
    expect((await goTo("/signup")).name).toBe("dashboard")
  })

  it("requires a token to open /reset-password", async () => {
    expect((await goTo("/reset-password")).name).toBe("login")
    expect((await goTo("/reset-password?token=abc")).name).toBe("reset-password")
  })

  it("keeps non-superusers out of /admin", async () => {
    useAuthStore().setToken("jwt")
    vi.spyOn(queryClient, "ensureQueryData").mockResolvedValue({ is_superuser: false })
    expect((await goTo("/admin")).name).toBe("dashboard")
  })

  it("lets superusers into /admin", async () => {
    useAuthStore().setToken("jwt")
    vi.spyOn(queryClient, "ensureQueryData").mockResolvedValue({ is_superuser: true })
    expect((await goTo("/admin")).name).toBe("admin")
  })

  it("sets the document title from the route", async () => {
    await goTo("/signup")
    expect(document.title).toBe("Sign Up - FastAPI Template")
  })

  it("shows the not-found page for unknown routes", async () => {
    expect((await goTo("/does/not/exist")).name).toBe("not-found")
  })
})
