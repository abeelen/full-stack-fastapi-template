import { config } from "@vue/test-utils"
import { createVuetify } from "vuetify"
import * as components from "vuetify/components"
import * as directives from "vuetify/directives"

// happy-dom has no ResizeObserver, which Vuetify relies on
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
}

config.global.plugins = [createVuetify({ components, directives })]
