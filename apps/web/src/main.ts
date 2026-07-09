import { createApp } from 'vue'
import { createPinia } from 'pinia'
import axios from 'axios'
import type { InternalAxiosRequestConfig } from 'axios'
import router from './router'
import App from './App.vue'
import './style.css'

// Em producao, redireciona todas as chamadas /api/* direto para o Railway
// sem depender do proxy do Netlify (que e instavel com certas respostas)
if (import.meta.env.PROD) {
  axios.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    if (config.url?.startsWith('/api/')) {
      config.baseURL = 'https://visil-receitas-production.up.railway.app'
      config.url = config.url.replace('/api/', '/')
    }
    return config
  })
}

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
