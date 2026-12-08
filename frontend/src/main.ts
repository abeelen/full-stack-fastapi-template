import { VueQueryPlugin } from "@tanstack/vue-query"
import { createPinia } from "pinia"
import { createApp } from "vue"

import App from "./App.vue"
import { configureApiClient } from "./api/client"
import { queryClient } from "./api/queryClient"
import { router } from "./router"
import { vuetify } from "./plugins/vuetify"

const app = createApp(App)

app.use(createPinia())
configureApiClient(router)
app.use(router)
app.use(vuetify)
app.use(VueQueryPlugin, { queryClient })

app.mount("#app")
