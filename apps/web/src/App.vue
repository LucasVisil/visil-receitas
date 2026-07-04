<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

// Ao abrir o app: se ha token salvo mas o usuario ainda nao foi carregado,
// busca os dados do usuario. Isso garante que role/status/creditos
// estejam disponiveis em qualquer pagina apos um reload.
onMounted(() => {
  if (authStore.token && !authStore.user) {
    authStore.fetchUser()
  }
})
</script>
