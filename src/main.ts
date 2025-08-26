import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import { initialStores } from '@/domain/stores/store'
import { router } from './app.router'
import { setupGuard } from './app.guard'

const app = createApp(App)

initialStores(app)
setupGuard(router)

app.use(createPinia())
app.use(router)

app.mount('#app')
