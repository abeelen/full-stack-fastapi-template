import { createRouter, createWebHistory } from "vue-router"

import { currentUserQuery } from "@/api/queries"
import { queryClient } from "@/api/queryClient"
import { useAuthStore } from "@/stores/auth"

declare module "vue-router" {
  interface RouteMeta {
    title?: string
    /** Only reachable while logged in. */
    requiresAuth?: boolean
    /** Only reachable while logged out (login, signup...). */
    guestOnly?: boolean
    requiresSuperuser?: boolean
  }
}

const APP_NAME = "FastAPI Template"

export const routes = [
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/LoginView.vue"),
    meta: { title: "Log In", guestOnly: true },
  },
  {
    path: "/signup",
    name: "signup",
    component: () => import("@/views/SignUpView.vue"),
    meta: { title: "Sign Up", guestOnly: true },
  },
  {
    path: "/recover-password",
    name: "recover-password",
    component: () => import("@/views/RecoverPasswordView.vue"),
    meta: { title: "Recover Password", guestOnly: true },
  },
  {
    path: "/reset-password",
    name: "reset-password",
    component: () => import("@/views/ResetPasswordView.vue"),
    meta: { title: "Reset Password", guestOnly: true },
    // The token comes from the e-mail link: without it the page is useless
    beforeEnter: (to) => (to.query.token ? true : { name: "login" }),
  },
  {
    path: "/",
    component: () => import("@/layouts/DashboardLayout.vue"),
    meta: { requiresAuth: true },
    children: [
      {
        path: "",
        name: "dashboard",
        component: () => import("@/views/DashboardView.vue"),
        meta: { title: "Dashboard" },
      },
      {
        path: "items",
        name: "items",
        component: () => import("@/views/ItemsView.vue"),
        meta: { title: "Items" },
      },
      {
        path: "admin",
        name: "admin",
        component: () => import("@/views/AdminView.vue"),
        meta: { title: "Admin", requiresSuperuser: true },
      },
      {
        path: "settings",
        name: "settings",
        component: () => import("@/views/SettingsView.vue"),
        meta: { title: "Settings" },
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import("@/views/NotFoundView.vue"),
    meta: { title: "Not Found" },
  },
] satisfies Parameters<typeof createRouter>[0]["routes"]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return { name: "login" }
  }
  if (to.meta.guestOnly && auth.isLoggedIn) {
    return { name: "dashboard" }
  }
  if (to.meta.requiresSuperuser) {
    try {
      const user = await queryClient.ensureQueryData(currentUserQuery())
      if (!user.is_superuser) return { name: "dashboard" }
    } catch {
      // Invalid session: the API client interceptor already redirected to /login
      return false
    }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} - ${APP_NAME}` : APP_NAME
})
