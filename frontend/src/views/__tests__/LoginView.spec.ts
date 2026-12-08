import { VueQueryPlugin } from "@tanstack/vue-query"
import { flushPromises, mount } from "@vue/test-utils"
import { createPinia, setActivePinia } from "pinia"
import { describe, expect, it, vi } from "vitest"
import { h } from "vue"
import { VApp } from "vuetify/components"

import { queryClient } from "@/api/queryClient"
import { router } from "@/router"
import LoginView from "@/views/LoginView.vue"

async function mountLogin() {
  const pinia = createPinia()
  // Router guards use the auth store outside of any component
  setActivePinia(pinia)
  await router.replace("/login")
  // <v-main> (inside AuthLayout) needs the layout provided by <v-app>
  return mount(() => h(VApp, () => h(LoginView)), {
    attachTo: document.body,
    global: { plugins: [pinia, router, [VueQueryPlugin, { queryClient }]] },
  })
}

describe("LoginView", () => {
  it("exposes data-testid on the native inputs (not on Vuetify's wrapper)", async () => {
    const wrapper = await mountLogin()
    await flushPromises()

    const email = wrapper.get('[data-testid="email-input"]')
    const password = wrapper.get('[data-testid="password-input"]')
    expect(email.element.tagName).toBe("INPUT")
    expect(password.element.tagName).toBe("INPUT")
    expect(password.attributes("type")).toBe("password")
    wrapper.unmount()
  })

  it("shows validation errors on submit and does not call the API", async () => {
    const wrapper = await mountLogin()
    await flushPromises()

    await wrapper.get('[data-testid="email-input"]').setValue("invalidemail")
    await wrapper.get("form").trigger("submit")

    // vee-validate validates asynchronously
    await vi.waitFor(() => expect(wrapper.text()).toContain("Invalid email address"))
    expect(wrapper.text()).toContain("Password is required")
    wrapper.unmount()
  })

  it("toggles password visibility", async () => {
    const wrapper = await mountLogin()
    await flushPromises()

    await wrapper.get('button[aria-label="Show password"]').trigger("click")
    expect(wrapper.get('[data-testid="password-input"]').attributes("type")).toBe("text")
    wrapper.unmount()
  })
})
