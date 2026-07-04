<template>
  <div class="max-w-5xl mx-auto px-4 py-8">

    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-800 mb-1">Minha Biblioteca</h1>
      <p class="text-gray-500">Suas receitas desbloqueadas, sempre disponiveis.</p>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="flex justify-center py-16">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-cyan-500"></div>
    </div>

    <!-- Nao logado -->
    <div v-else-if="!authStore.user" class="text-center py-16">
      <div class="text-6xl mb-4">🔒</div>
      <h2 class="text-xl font-bold text-gray-800 mb-2">Faca login para ver sua biblioteca</h2>
      <p class="text-gray-500 mb-6">Suas receitas desbloqueadas ficam salvas na sua conta.</p>
      <a
        href="/api/auth/google"
        class="bg-gradient-to-r from-cyan-400 to-blue-600 text-white px-6 py-3 rounded-lg hover:opacity-90 transition-opacity font-medium inline-block"
      >
        Entrar com Google
      </a>
    </div>

    <template v-else>

      <!-- Cards de resumo -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <!-- Receitas gratis usadas -->
        <div class="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <p class="text-2xl font-bold text-green-700">{{ receitasGratisUsadas }}/5</p>
          <p class="text-xs text-green-600 mt-1">Receitas gratis usadas</p>
          <div class="w-full bg-green-200 rounded-full h-1.5 mt-2">
            <div
              class="bg-green-600 h-1.5 rounded-full transition-all"
              :style="{ width: `${(receitasGratisUsadas / 5) * 100}%` }"
            ></div>
          </div>
        </div>

        <!-- Total desbloqueado -->
        <div class="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <p class="text-2xl font-bold text-blue-700">{{ receitas.length }}</p>
          <p class="text-xs text-blue-600 mt-1">Total desbloqueado</p>
        </div>

        <!-- Creditos -->
        <div class="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center">
          <p class="text-2xl font-bold text-yellow-700">{{ creditosSaldo }}</p>
          <p class="text-xs text-yellow-600 mt-1">Creditos disponiveis</p>
        </div>

        <!-- Acesso total -->
        <div
          class="rounded-xl p-4 text-center border"
          :class="temAcessoTotal
            ? 'bg-purple-50 border-purple-200'
            : 'bg-gray-50 border-gray-200'"
        >
          <p class="text-2xl font-bold" :class="temAcessoTotal ? 'text-purple-700' : 'text-gray-400'">
            {{ temAcessoTotal ? '✓' : '—' }}
          </p>
          <p class="text-xs mt-1" :class="temAcessoTotal ? 'text-purple-600' : 'text-gray-400'">
            {{ temAcessoTotal ? 'Acesso total ativo' : 'Sem acesso total' }}
          </p>
        </div>
      </div>

      <!-- Biblioteca vazia -->
      <div v-if="receitas.length === 0" class="text-center py-16 bg-gray-50 rounded-xl border border-dashed border-gray-300">
        <div class="text-6xl mb-4">🍽️</div>
        <h2 class="text-xl font-bold text-gray-800 mb-2">Sua biblioteca esta vazia</h2>
        <p class="text-gray-500 mb-2">Voce ainda tem <strong>{{ gratisDisponiveis }} receita(s) gratis</strong> para escolher.</p>
        <p class="text-gray-400 text-sm mb-6">Navegue pelo catalogo e desbloqueie as que mais te interessam.</p>
        <router-link
          to="/receitas"
          class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium inline-block"
        >
          Explorar receitas
        </router-link>
      </div>

      <!-- Grid de receitas -->
      <div v-else>
        <!-- Filtro rapido por tipo -->
        <div class="flex gap-2 flex-wrap mb-6">
          <button
            @click="filtroAtivo = ''"
            :class="filtroAtivo === ''
              ? 'bg-gray-800 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
            class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
          >
            Todas ({{ receitas.length }})
          </button>
          <button
            v-for="tipo in tiposDisponiveis"
            :key="tipo"
            @click="filtroAtivo = tipo"
            :class="filtroAtivo === tipo
              ? 'text-white ' + badgeBg(tipo)
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
            class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
          >
            {{ badgeLabel(tipo) }} ({{ contarPorTipo(tipo) }})
          </button>
        </div>

        <!-- Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <router-link
            v-for="r in receitasFiltradas"
            :key="r.id"
            :to="`/receitas/${r.slug}`"
            class="bg-white rounded-xl border hover:shadow-md transition-shadow overflow-hidden group"
          >
            <!-- Foto -->
            <div class="bg-gradient-to-br from-cyan-50 to-blue-50 h-40 flex items-center justify-center overflow-hidden relative">
              <img
                v-if="r.fotoUrl"
                :src="r.fotoUrl"
                :alt="r.nome"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span v-else class="text-5xl">🍳</span>

              <!-- Badge tipo de acesso -->
              <span
                class="absolute top-2 right-2 text-xs font-semibold px-2 py-0.5 rounded-full text-white"
                :class="badgeBg(r.tipoAcesso)"
              >
                {{ badgeLabel(r.tipoAcesso) }}
              </span>
            </div>

            <!-- Info -->
            <div class="p-4">
              <p class="text-xs text-gray-400 mb-1">{{ r.category?.nome }}</p>
              <h3 class="font-bold text-gray-800 mb-1 line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">
                {{ r.nome }}
              </h3>
              <p class="text-xs text-gray-500 line-clamp-2 mb-3">{{ r.descricaoCurta }}</p>

              <div class="flex items-center gap-3 text-xs text-gray-400">
                <span>{{ r.tempoPreparo }}min</span>
                <span>{{ r.porcoes }} porcoes</span>
                <span>{{ dificuldadeLabel(r.dificuldade) }}</span>
              </div>

              <!-- Custo / Lucro se disponivel -->
              <div v-if="r.custoEstimado || r.lucroEstimado" class="flex gap-2 mt-3 pt-3 border-t">
                <span v-if="r.custoEstimado" class="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded">
                  Custo R${{ Number(r.custoEstimado).toFixed(2) }}
                </span>
                <span v-if="r.lucroEstimado" class="text-xs bg-green-50 text-green-600 px-2 py-0.5 rounded">
                  Lucro R${{ Number(r.lucroEstimado).toFixed(2) }}
                </span>
              </div>

              <!-- Expiracao se houver -->
              <p v-if="r.expiraEm" class="text-xs text-orange-500 mt-2">
                Expira em {{ formatarData(r.expiraEm) }}
              </p>
            </div>
          </router-link>
        </div>

        <!-- CTA para mais receitas -->
        <div v-if="gratisDisponiveis > 0" class="mt-8 text-center bg-green-50 border border-green-200 rounded-xl p-6">
          <p class="text-green-800 font-medium mb-1">
            Voce ainda tem {{ gratisDisponiveis }} receita(s) gratis disponiveis!
          </p>
          <p class="text-green-600 text-sm mb-4">Explore o catalogo e escolha as proximas.</p>
          <router-link
            to="/receitas"
            class="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium inline-block text-sm"
          >
            Explorar receitas
          </router-link>
        </div>
      </div>

    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

const receitas             = ref<any[]>([])
const receitasGratisUsadas = ref(0)
const gratisDisponiveis    = ref(5)
const temAcessoTotal       = ref(false)
const creditosSaldo        = ref(0)
const loading              = ref(true)
const filtroAtivo          = ref('')

// Tipos de acesso que o usuario possui (para filtros)
const tiposDisponiveis = computed(() => {
  const tipos = new Set(receitas.value.map((r: any) => r.tipoAcesso))
  return [...tipos]
})

const receitasFiltradas = computed(() =>
  filtroAtivo.value
    ? receitas.value.filter((r: any) => r.tipoAcesso === filtroAtivo.value)
    : receitas.value
)

function contarPorTipo(tipo: string) {
  return receitas.value.filter((r: any) => r.tipoAcesso === tipo).length
}

function dificuldadeLabel(d: string) {
  return ({ FACIL: 'Facil', MEDIO: 'Medio', DIFICIL: 'Dificil' } as Record<string, string>)[d] ?? d
}

function badgeLabel(tipo: string) {
  return ({
    GRATIS:     'Gratis',
    AVULSO:     'Avulso',
    PACOTE:     'Pacote',
    ASSINATURA: 'Assinatura',
    CREDITO:    'Credito',
  } as Record<string, string>)[tipo] ?? tipo
}

function badgeBg(tipo: string) {
  return ({
    GRATIS:     'bg-green-500',
    AVULSO:     'bg-blue-500',
    PACOTE:     'bg-cyan-500',
    ASSINATURA: 'bg-purple-500',
    CREDITO:    'bg-yellow-500',
  } as Record<string, string>)[tipo] ?? 'bg-gray-500'
}

function formatarData(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric'
  })
}

onMounted(async () => {
  if (!authStore.user) {
    loading.value = false
    return
  }
  try {
    const { data } = await axios.get('/api/biblioteca')
    receitas.value             = data.receitas
    receitasGratisUsadas.value = data.receitasGratisUsadas
    gratisDisponiveis.value    = data.gratisDisponiveis
    temAcessoTotal.value       = data.temAcessoTotal
    creditosSaldo.value        = data.creditosSaldo
  } catch {
    // silently fail — authStore ja cuida de 401
  } finally {
    loading.value = false
  }
})
</script>
