import "vuetify/styles"

import { createVuetify } from "vuetify"
import { aliases, mdi } from "vuetify/iconsets/mdi-svg"

import { getStoredTheme } from "@/stores/theme"

export const vuetify = createVuetify({
  icons: { defaultSet: "mdi", aliases, sets: { mdi } },
  theme: {
    // "system" follows the OS preference; the user's choice is persisted (see stores/theme.ts)
    defaultTheme: getStoredTheme(),
  },
  defaults: {
    VTextField: { variant: "outlined", density: "comfortable" },
    VBtn: { rounded: "lg" },
  },
})
