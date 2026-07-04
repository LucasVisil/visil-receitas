<template>
  <div class="max-w-3xl mx-auto px-4 py-8">

    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-800">Minha Conta</h1>
      <p class="text-gray-500 text-sm mt-1">Gerencie seu perfil, creditos e convites.</p>
    </div>

    <!-- Tabs -->
    <div class="flex gap-1 mb-8 bg-gray-100 p-1 rounded-xl w-fit">
      <button
        v-for="t in tabs" :key="t.key"
        @click="abaAtiva = t.key"
        class="px-5 py-2 rounded-lg text-sm font-medium transition-colors"
        :class="abaAtiva === t.key
          ? 'bg-white text-gray-800 shadow-sm'
          : 'text-gray-500 hover:text-gray-700'"
      >
        {{ t.label }}
      </button>
    </div>

    <!-- Loading geral -->
    <div v-if="loading" class="flex justify-center py-16">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500"></div>
    </div>

    <template v-else>

      <!-- ===== ABA PERFIL ===== -->
      <div v-if="abaAtiva === 'perfil'" class="space-y-6">

        <!-- Card principal -->
        <div class="bg-white rounded-2xl border p-6">
          <div class="flex items-center gap-5 mb-6">
            <!-- Avatar com iniciais -->
            <div class="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center flex-shrink-0">
              <span class="text-white text-2xl font-bold">{{ iniciais }}</span>
            </div>
            <div class="flex-1">
              <h2 class="text-xl font-bold text-gray-800">{{ perfil?.nome }}</h2>
              <p class="text-gray-500 text-sm">{{ perfil?.email }}</p>
              <div class="flex gap-2 mt-2">
                <span
                  class="text-xs px-2 py-0.5 rounded-full font-medium"
                  :class="perfil?.status === 'ACTIVE'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'"
                >
                  {{ perfil?.status === 'ACTIVE' ? 'Conta ativa' : 'Conta pendente' }}
                </span>
                <span v-if="perfil?.role === 'ADMIN'" class="text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 font-medium">
                  Admin
                </span>
              </div>
            </div>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-3">
            <div class="bg-gray-50 rounded-xl p-4 text-center">
              <p class="text-2xl font-bold text-gray-800">{{ perfil?.stats?.receitasDesbloqueadas ?? 0 }}</p>
              <p class="text-xs text-gray-500 mt-1">Receitas desbloqueadas</p>
            </div>
            <div class="bg-purple-50 rounded-xl p-4 text-center">
              <p class="text-2xl font-bold text-purple-700">{{ perfil?.creditosSaldo ?? 0 }}</p>
              <p class="text-xs text-purple-500 mt-1">Creditos disponiveis</p>
            </div>
            <div class="bg-green-50 rounded-xl p-4 text-center">
              <p class="text-2xl font-bold text-green-700">{{ perfil?.stats?.pedidosPagos ?? 0 }}</p>
              <p class="text-xs text-green-500 mt-1">Compras realizadas</p>
            </div>
          </div>

          <!-- Dias gratis restantes -->
          <div
            v-if="perfil?.stats?.diasGratisRestantes > 0"
            class="mt-4 bg-cyan-50 border border-cyan-200 rounded-xl p-3 text-center"
          >
            <p class="text-sm font-medium text-cyan-800">
              Acesso completo ativo —
              <strong>{{ perfil.stats.diasGratisRestantes }} dia(s) restante(s)</strong>
            </p>
            <p class="text-xs text-cyan-600 mt-0.5">Conquistado por convites aceitos</p>
          </div>
        </div>

        <!-- Acoes rapidas -->
        <div class="grid grid-cols-2 gap-3">
          <router-link
            to="/receitas"
            class="bg-white border rounded-xl p-4 hover:border-cyan-300 transition-colors text-center"
          >
            <p class="text-2xl mb-1">🍳</p>
            <p class="text-sm font-medium text-gray-700">Explorar receitas</p>
          </router-link>
          <router-link
            to="/contribuir"
            class="bg-white border rounded-xl p-4 hover:border-purple-300 transition-colors text-center"
          >
            <p class="text-2xl mb-1">✍️</p>
            <p class="text-sm font-medium text-gray-700">Contribuir e ganhar creditos</p>
          </router-link>
          <router-link
            to="/minha-biblioteca"
            class="bg-white border rounded-xl p-4 hover:border-green-300 transition-colors text-center"
          >
            <p class="text-2xl mb-1">📚</p>
            <p class="text-sm font-medium text-gray-700">Minha biblioteca</p>
          </router-link>
          <router-link
            to="/planos"
            class="bg-white border rounded-xl p-4 hover:border-blue-300 transition-colors text-center"
          >
            <p class="text-2xl mb-1">🚀</p>
            <p class="text-sm font-medium text-gray-700">Ver planos</p>
          </router-link>
        </div>

        <!-- Logout -->
        <div class="bg-white border rounded-xl p-4 flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-700">Sair da conta</p>
            <p class="text-xs text-gray-400">Voce precisara fazer login novamente.</p>
          </div>
          <button
            @click="sair"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Sair
          </button>
        </div>
      </div>

      <!-- ===== ABA CREDITOS ===== -->
      <div v-if="abaAtiva === 'creditos'" class="space-y-6">

        <!-- Saldo -->
        <div class="bg-white rounded-2xl border p-6 text-center">
          <p class="text-xs font-medium text-purple-500 uppercase tracking-widest mb-2">Saldo de creditos</p>
          <p class="text-6xl font-bold text-purple-700 mb-1">{{ creditos.saldo }}</p>
          <p class="text-gray-500 text-sm">1 credito = 1 receita desbloqueada permanentemente</p>
        </div>

        <!-- Como ganhar -->
        <div class="bg-purple-50 border border-purple-200 rounded-xl p-5">
          <p class="font-semibold text-purple-800 mb-3">Como ganhar creditos</p>
          <div class="space-y-2">
            <div class="flex items-start gap-3">
              <span class="text-green-500 font-bold mt-0.5">✓</span>
              <div>
                <p class="text-sm font-medium text-gray-800">Contribua com uma receita</p>
                <p class="text-xs text-gray-500">Cada receita aprovada = +1 credito</p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <span class="text-green-500 font-bold mt-0.5">✓</span>
              <div>
                <p class="text-sm font-medium text-gray-800">Convide amigos</p>
                <p class="text-xs text-gray-500">Cada convite aceito = +5 dias de acesso completo</p>
              </div>
            </div>
          </div>
          <router-link
            to="/contribuir"
            class="mt-4 block w-full py-2.5 bg-purple-600 text-white rounded-lg text-sm font-medium text-center hover:bg-purple-700 transition-colors"
          >
            Contribuir com uma receita agora
          </router-link>
        </div>

        <!-- Historico -->
        <div class="bg-white rounded-2xl border overflow-hidden">
          <div class="p-4 border-b">
            <h3 class="font-semibold text-gray-800">Historico de movimentacoes</h3>
          </div>
          <div v-if="loadingCreditos" class="flex justify-center py-8">
            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600"></div>
          </div>
          <div v-else-if="creditos.transacoes.length === 0" class="text-center py-8 text-gray-400 text-sm">
            Nenhuma movimentacao ainda.
          </div>
          <div v-else>
            <div
              v-for="t in creditos.transacoes" :key="t.id"
              class="flex items-center justify-between px-4 py-3 border-b last:border-0 hover:bg-gray-50"
            >
              <div class="flex-1">
                <p class="text-sm font-medium text-gray-800">{{ tipoLabel(t.tipo) }}</p>
                <p class="text-xs text-gray-400 mt-0.5">{{ t.descricao }}</p>
                <p class="text-xs text-gray-300">{{ formatarData(t.createdAt) }}</p>
              </div>
              <span
                class="text-sm font-bold ml-4 flex-shrink-0"
                :class="t.quantidade > 0 ? 'text-green-600' : 'text-red-500'"
              >
                {{ t.quantidade > 0 ? '+' : '' }}{{ t.quantidade }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- ===== ABA CONVITES ===== -->
      <div v-if="abaAtiva === 'convites'" class="space-y-6">

        <!-- Explicacao -->
        <div class="bg-white rounded-2xl border p-5">
          <h3 class="font-semibold text-gray-800 mb-2">Como funciona</h3>
          <p class="text-sm text-gray-600 mb-3">
            Convide amigos para o Visil Receitas. A cada convite aceito, voce ganha
            <strong>5 dias de acesso completo</strong> a todas as receitas — sem pagar nada.
          </p>
          <div class="space-y-1.5 text-sm text-gray-500">
            <p>1. Clique em "Gerar novo convite"</p>
            <p>2. Copie e compartilhe o link</p>
            <p>3. Quando seu amigo criar a conta pelo link, voce recebe os 5 dias</p>
          </div>
        </div>

        <!-- Gerar convite -->
        <div class="bg-white rounded-2xl border p-5">
          <button
            @click="gerarConvite"
            :disabled="gerando"
            class="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {{ gerando ? 'Gerando...' : '+ Gerar novo convite' }}
          </button>

          <!-- Link gerado -->
          <div v-if="linkGerado" class="mt-4">
            <p class="text-sm font-medium text-gray-700 mb-2">Seu link de convite:</p>
            <div class="flex gap-2">
              <input
                :value="linkGerado"
                readonly
                class="flex-1 text-sm border rounded-lg px-3 py-2 bg-gray-50 text-gray-700 font-mono truncate"
              />
              <button
                @click="copiarLink"
                class="px-4 py-2 rounded-lg font-medium text-sm transition-colors flex-shrink-0"
                :class="copiado ? 'bg-green-500 text-white' : 'bg-gray-800 text-white hover:bg-gray-700'"
              >
                {{ copiado ? 'Copiado!' : 'Copiar' }}
              </button>
            </div>
          </div>
          <p v-if="erroConvite" class="text-red-500 text-sm mt-2">{{ erroConvite }}</p>
        </div>

        <!-- Lista de convites -->
        <div class="bg-white rounded-2xl border overflow-hidden">
          <div class="p-4 border-b flex items-center justify-between">
            <h3 class="font-semibold text-gray-800">Seus convites</h3>
            <span class="text-xs text-gray-400">{{ totalAceitos }} aceito(s)</span>
          </div>
          <div v-if="loadingConvites" class="flex justify-center py-8">
            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-cyan-500"></div>
          </div>
          <div v-else-if="convites.length === 0" class="text-center py-8 text-gray-400 text-sm">
            Nenhum convite gerado ainda.
          </div>
          <div v-else>
            <div
              v-for="c in convites" :key="c.id"
              class="flex items-center justify-between px-4 py-3 border-b last:border-0 hover:bg-gray-50"
            >
              <div class="flex-1">
                <p class="text-sm font-mono text-gray-600">{{ c.codigo }}</p>
                <p class="text-xs text-gray-400">{{ formatarData(c.createdAt) }}</p>
              </div>
              <div class="flex items-center gap-2 ml-4">
                <span
                  class="text-xs px-2 py-0.5 rounded-full font-medium"
                  :class="{
                    'bg-green-100 text-green-700':  c.status === 'ACEITO',
                    'bg-yellow-100 text-yellow-700': c.status === 'PENDENTE',
                    'bg-gray-100 text-gray-500':    c.status === 'EXPIRADO',
                  }"
                >
                  {{ c.status === 'ACEITO' ? 'Aceito' : c.status === 'PENDENTE' ? 'Pendente' : 'Expirado' }}
                </span>
                <!-- Botao copiar link individual -->
                <button
                  v-if="c.status === 'PENDENTE'"
                  @click="copiarLinkConvite(c.codigo)"
                  class="text-xs text-gray-400 hover:text-gray-600 transition-colors"
                  title="Copiar link"
                >
                  📋
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { useAuthStore } from '@/stores/auth'

const router    = useRouter()
const authStore = useAuthStore()

const loading         = ref(true)
const loadingCreditos = ref(false)
const loadingConvites = ref(false)
const abaAtiva        = ref('perfil')

const tabs = [
  { key: 'perfil',   label: 'Perfil'   },
  { key: 'creditos', label: 'Creditos' },
  { key: 'convites', label: 'Convites' },
]

// Perfil
const perfil = ref<any>(null)

// Creditos
const creditos = ref<{ saldo: number; transacoes: any[] }>({ saldo: 0, transacoes: [] })

// Convites
const convites     = ref<any[]>([])
const totalAceitos = ref(0)
const gerando      = ref(false)
const copiado      = ref(false)
const linkGerado   = ref('')
const erroConvite  = ref('')

const iniciais = computed(() => {
  const nome = perfil.value?.nome ?? ''
  return nome.split(' ').slice(0, 2).map((n: string) => n[0]).join('').toUpperCase() || '?'
})

function tipoLabel(tipo: string) {
  return ({
    GANHO_RECEITA:    'Receita aprovada',
    GANHO_CONVITE:    'Convite aceito',
    USADO_DESBLOQUEIO:'Receita desbloqueada',
  } as Record<string, string>)[tipo] ?? tipo
}

function formatarData(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  })
}

async function carregarPerfil() {
  const { data } = await axios.get('/api/usuario/perfil')
  perfil.value = data.perfil
}

async function carregarCreditos() {
  loadingCreditos.value = true
  try {
    const { data } = await axios.get('/api/usuario/creditos')
    creditos.value = data
  } finally {
    loadingCreditos.value = false
  }
}

async function carregarConvites() {
  loadingConvites.value = true
  try {
    const { data } = await axios.get('/api/convites')
    convites.value     = data.convites
    totalAceitos.value = data.totalAceitos
  } finally {
    loadingConvites.value = false
  }
}

async function gerarConvite() {
  gerando.value     = true
  erroConvite.value = ''
  linkGerado.value  = ''
  try {
    const { data } = await axios.post('/api/convites')
    const codigo    = data.convite.codigo
    linkGerado.value = `${window.location.origin}/convite/${codigo}`
    await carregarConvites()
  } catch (e: any) {
    erroConvite.value = e.response?.data?.error ?? 'Erro ao gerar convite.'
  } finally {
    gerando.value = false
  }
}

async function copiarLink() {
  try {
    await navigator.clipboard.writeText(linkGerado.value)
    copiado.value = true
    setTimeout(() => { copiado.value = false }, 2500)
  } catch { /* fallback */ }
}

async function copiarLinkConvite(codigo: string) {
  const link = `${window.location.origin}/convite/${codigo}`
  try { await navigator.clipboard.writeText(link) } catch { /* fallback */ }
}

function sair() {
  authStore.logout()
  router.push('/')
}

onMounted(async () => {
  try {
    await Promise.all([
      carregarPerfil(),
      carregarCreditos(),
      carregarConvites(),
    ])
  } finally {
    loading.value = false
  }
})
</script>
