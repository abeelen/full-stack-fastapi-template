import pluginQuery from "@tanstack/eslint-plugin-query"
import skipFormatting from "@vue/eslint-config-prettier/skip-formatting"
import {
  defineConfigWithVueTs,
  vueTsConfigs,
} from "@vue/eslint-config-typescript"
import { globalIgnores } from "eslint/config"
import pluginVue from "eslint-plugin-vue"

export default defineConfigWithVueTs(
  globalIgnores([
    "**/dist/**",
    "**/node_modules/**",
    "src/client/**",
    "playwright/**",
    "playwright-report/**",
    "test-results/**",
    "blob-report/**",
  ]),
  pluginVue.configs["flat/recommended"],
  vueTsConfigs.recommended,
  ...pluginQuery.configs["flat/recommended"],
  skipFormatting,
  {
    rules: {
      // Vuetify components are auto-imported by vite-plugin-vuetify
      "vue/multi-word-component-names": "off",
      // Vuetify's data-table slots are named `item.<key>`
      "vue/valid-v-slot": ["error", { allowModifiers: true }],
      // `const { confirm_password: _, ...rest } = values` is the idiomatic way to omit a key
      "@typescript-eslint/no-unused-vars": [
        "error",
        { ignoreRestSiblings: true, varsIgnorePattern: "^_" },
      ],
    },
  },
)
