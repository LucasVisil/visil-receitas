<template>
  <div class="max-w-7xl mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold text-gray-800 mb-2">Receitas</h1>
    <p class="text-gray-500 mb-6">Encontre a receita perfeita para o seu dia</p>

    <!-- Filtros -->
    <div class="flex flex-wrap gap-3 mb-8">
      <input
        v-model="busca"
        type="text"
        placeholder="Buscar receita..."
        class="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 w-full sm:w-64"
      />
      <select v-model="categoriaFiltro" class="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
        <option value="">Todas as categorias</option>
        <option v-for="cat in categorias" :key="cat.id" :value="cat.slug">{{ cat.nome }}</option>
      </select>
      <select v-model="dificuldadeFiltro" class="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
        <option value="">Qualquer dificuldade</option>
        <option value="FACIL">Facil</option>
        <option value="MEDIO">Medio</option>
        <option value="DIFICIL">Dificil</option>
      </select>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="flex justify-center py-16">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-cyan-500"></div>
    </div>

    <!-- Sem resultados -->
    <div v-else-if="receitas.length === 0" class="text-center py-16 text-gray-500">
      Nenhuma receita encontrada.
    </div>

    <!-- Grid de receitas -->
    <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <router-link
        v-for="receita in receitas"
        :key="receita.id"
        :to="`/receitas/${receita.slug}`"
        class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100"
      >
        <!-- Imagem -->
        <div class="h-40 bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center">
          <img v-if="receita.fotoUrl" :src="fixImageUrl(receita.fotoUrl)" :alt="receita.nome" class="w-full h-full object-cover" />
          <span v-else class="text-5xl">🍳</span>
        </div>

        <div class="p-4">
          <!-- Badge categoria -->
          <span class="text-xs font-medium text-blue-700 bg-cyan-50 px-2 py-1 rounded-full">
            {{ receita.category.nome }}
          </span>

          <h3 class="font-bold text-gray-800 mt-2 mb-1 line-clamp-2 text-sm">{{ receita.nome }}</h3>
          <p class="text-xs text-gray-500 line-clamp-2 mb-3">{{ receita.descricaoCurta }}</p>

          <!-- Infos -->
          <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
            <span>{{ receita.tempoPreparo }}min</span>
            <span>{{ receita.porcoes }} porcoes</span>
            <span :class="dificuldadeClass(receita.dificuldade)">{{ dificuldadeLabel(receita.dificuldade) }}</span>
          </div>

          <!-- Lucro -->
          <div v-if="receita.lucroEstimado" class="bg-green-50 rounded-lg p-2 text-xs">
            <span class="text-green-700 font-medium">Lucro estimado: R$ {{ receita.lucroEstimado }}</span>
          </div>

          <!-- Gratuita badge -->
          <div v-if="receita.gratuita" class="mt-2">
            <span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">Gratuita</span>
          </div>
        </div>
      </router-link>
    </div>

    <!-- Paginacao -->
    <div v-if="totalPages > 1" class="flex justify-center gap-2 mt-8">
      <button
        v-for="p in totalPages"
        :key="p"
        @click="pagina = p"
        :class="['px-3 py-1 rounded-lg text-sm', pagina === p ? 'bg-blue-600 text-white' : 'bg-white border text-gray-600 hover:bg-gray-50']"
      >{{ p }}</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import axios from 'axios'
import { fixImageUrl } from '@/utils/image'

const receitas = ref<any[]>([])
const categorias = ref<any[]>([])
const loading = ref(true)
const busca = ref('')
const categoriaFiltro = ref('')
const dificuldadeFiltro = ref('')
const pagina = ref(1)
const totalPages = ref(1)

async function carregarCategorias() {
  const { data } = await axios.get('/api/categorias')
  categorias.value = data.categorias
}

async function carregarReceitas() {
  loading.value = true
  try {
    const { data } = await axios.get('/api/receitas', {
      params: {
        page: pagina.value,
        busca: busca.value || undefined,
        categoria: categoriaFiltro.value || undefined,
        dificuldade: dificuldadeFiltro.value || undefined,
      },
    })
    receitas.value = data.receitas
    totalPages.value = data.totalPages
  } finally {
    loading.value = false
  }
}

function dificuldadeLabel(d: string) {
  return ({ FACIL: 'Facil', MEDIO: 'Medio', DIFICIL: 'Dificil' } as Record<string, string>)[d] ?? d
}

function dificuldadeClass(d: string) {
  return ({
    FACIL:   'text-green-600',
    MEDIO:   'text-yellow-600',
    DIFICIL: 'text-red-600',
  } as Record<string, string>)[d] ?? ''
}

watch([busca, categoriaFiltro, dificuldadeFiltro, pagina], carregarReceitas)
onMounted(() => { carregarCategorias(); carregarReceitas() })
</script>
