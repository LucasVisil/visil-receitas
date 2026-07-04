<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="text-center">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
      <p class="text-gray-600 text-lg">Autenticando...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import axios from 'axios'

const router    = useRouter()
const route     = useRoute()
const authStore = useAuthStore()

const INVITE_KEY = 'visil_invite_code'

onMounted(async () => {
  const token = route.query.token as string

  if (token) {
    authStore.setToken(token)
    await authStore.fetchUser()

    // Verifica se ha um convite pendente no localStorage
    const inviteCode = localStorage.getItem(INVITE_KEY)
    if (inviteCode) {
      localStorage.removeItem(INVITE_KEY) // limpa independente do resultado
      try {
        await axios.post(`/api/convites/${inviteCode}/aceitar`)
        // Recarrega o usuario (status mudou para ACTIVE)
        await authStore.fetchUser()
      } catch {
        // Convite invalido ou ja usado — ignora silenciosamente
      }
    }
  }

  router.push('/')
})
</script>
