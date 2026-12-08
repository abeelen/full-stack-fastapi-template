import { defineStore } from "pinia"
import { ref, watch } from "vue"

export type ThemeName = "light" | "dark" | "system"

// Same key as the original template, so the preference survives a migration
const STORAGE_KEY = "vite-ui-theme"
const THEMES: ThemeName[] = ["light", "dark", "system"]

export function getStoredTheme(): ThemeName {
  const stored = localStorage.getItem(STORAGE_KEY)
  return THEMES.includes(stored as ThemeName) ? (stored as ThemeName) : "dark"
}

export const useThemeStore = defineStore("theme", () => {
  const theme = ref<ThemeName>(getStoredTheme())

  watch(theme, (value) => localStorage.setItem(STORAGE_KEY, value))

  return { theme }
})
