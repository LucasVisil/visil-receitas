<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">

    <!-- Loading -->
    <div v-if="loading" class="text-center">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-cyan-500 mx-auto mb-4"></div>
      <p class="text-gray-500 text-sm">Verificando convite...</p>
    </div>

    <!-- Convite invalido -->
    <div v-else-if="invalido" class="text-center max-w-sm">
      <div class="text-5xl mb-4">❌</div>
      <h1 class="text-xl font-bold text-gray-800 mb-2">Convite invalido</h1>
      <p class="text-gray-500 text-sm mb-6">Este convite nao existe ou ja foi utilizado.</p>
      <router-link
        to="/"
        class="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
      >
        Ir para o inicio
      </router-link>
    </div>

    <!-- Convite valido -->
    <div v-else-if="convite" class="bg-white rounded-2xl shadow-lg p-8 max-w-sm w-full text-center">
      <div class="text-5xl mb-4">🎉</div>
      <h1 class="text-2xl font-bold text-gray-800 mb-2">Voce foi convidado!</h1>
      <p class="text-gray-600 mb-1">
        <strong>{{ convite.nomeConvidador }}</strong> te convidou para o
      </p>
      <p class="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent font-bold text-lg mb-6">
        Visil Receitas
      </p>

      <div class="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
        <p class="text-green-700 text-sm font-medium">
          Ao criar sua conta, {{ convite.nomeConvidador }} ganha
        </p>
        <p class="text-green-800 text-2xl font-bold">{{ convite.diasBonus }} dias gratis</p>
        <p class="text-green-600 text-xs">de acesso completo a todas as receitas</p>
      </div>

      <p class="text-gray-500 text-sm mb-6">
        Voce tambem ganha <strong>5 receitas completas gratis</strong> ao se cadastrar.
      </p>

      <!-- Ja logado: aceitar diretamente -->
      <div v-if="authStore.user">
        <button
          @click="aceitarLogado"
          :disabled="aceitando"
          class="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          <span v-if="aceitando">Ativando...</span>
          <span v-else>Aceitar convite</span>
        </button>
        <p v-if="erro" class="text-red-500 text-sm mt-3">{{ erro }}</p>
      </div>

      <!-- Nao logado: salvar codigo e ir para OAuth -->
      <div v-else>
        <button
          @click="entrarComGoogle"
          class="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-xl font-bold hover:opacity-90 transition-opacity"
        >
          Criar conta com Google — e gratis
        </button>
        <p class="text-gray-400 text-xs mt-3">
          Ao continuar, voce concorda com os termos de uso.
        </p>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import { useAuthStore } from '@/stores/auth'

const route     = useRoute()
const router    = useRouter()
const authStore = useAuthStore()

const loading  = ref(true)
const invalido = ref(false)
const aceitando = ref(false)
const erro     = ref('')
const convite  = ref<{ codigo: string; nomeConvidador: string; diasBonus: number } | null>(null)

const INVITE_KEY = 'visil_invite_code'

onMounted(async () => {
  const codigo = route.params.codigo as string
  try {
    const { data } = await axios.get(`/api/convites/info/${codigo}`)
    convite.value = data.convite
  } catch {
    invalido.value = true
  } finally {
    loading.value = false
  }
})

function entrarComGoogle() {
  // Salva o codigo no localStorage para processar apos o login
  localStorage.setItem(INVITE_KEY, route.params.codigo as string)
  window.location.href = '/api/auth/google'
}

async function aceitarLogado() {
  if (!convite.value) return
  aceitando.value = true
  erro.value = ''
  try {
    await axios.post(`/api/convites/${convite.value.codigo}/aceitar`)
    // Recarrega o usuario (status pode ter mudado para ACTIVE)
    await authStore.fetchUser()
    router.push('/')
  } catch (e: any) {
    erro.value = e.response?.data?.error ?? 'Erro ao aceitar convite.'
  } finally {
    aceitando.value = false
  }
}
</script>
