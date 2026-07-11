<template>
  <div class="max-w-4xl mx-auto px-4 py-8">

    <!-- Loading -->
    <div v-if="loading" class="flex justify-center py-16">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-cyan-500"></div>
    </div>

    <div v-else-if="receita">

      <!-- Header -->
      <div class="mb-6">
        <router-link to="/receitas" class="text-blue-600 text-sm hover:underline mb-4 inline-block">
          &larr; Voltar para receitas
        </router-link>

        <div class="flex flex-wrap gap-2 mb-4">
          <span class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {{ dificuldadeLabel(receita.dificuldade) }}
          </span>
          <span class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {{ receita.tempoPreparo }} min
          </span>
          <span class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {{ receita.porcoes }} porcoes
          </span>
          <span v-if="receita.category?.nome" class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {{ receita.category.nome }}
          </span>
        </div>

        <div class="flex items-start justify-between gap-4">
          <div class="flex-1">
            <h1 class="text-3xl font-bold text-gray-800 mb-3">{{ receita.nome }}</h1>
            <p class="text-gray-600 text-lg">{{ receita.descricaoCurta }}</p>
          </div>

          <!-- Botao PDF (visivel apenas com acesso) -->
          <button
            v-if="temAcesso && receita.id"
            @click="downloadPdf"
            :disabled="downloadingPdf"
            class="flex-shrink-0 flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors disabled:opacity-50 mt-1"
          >
            <span v-if="downloadingPdf">Gerando...</span>
            <span v-else>📄 Baixar PDF</span>
          </button>
        </div>
      </div>

      <!-- Imagem -->
      <div class="relative mb-8">
        <div class="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl flex items-center justify-center overflow-hidden">
          <img
            v-if="receita.fotoUrl"
            :src="fixImageUrl(receita.fotoUrl)"
            :alt="receita.nome"
            class="w-full max-h-96 object-contain rounded-xl"
          />
          <span v-else class="text-8xl py-16">🍳</span>
        </div>

        <!-- Trocar foto (admin) -->
        <div v-if="authStore.isAdmin && receita.id" class="mt-3">
          <button
            @click="mostrarUpload = !mostrarUpload"
            class="text-sm text-gray-500 hover:text-red-600 transition-colors"
          >
            📸 {{ receita.fotoUrl ? 'Trocar foto' : 'Adicionar foto' }}
          </button>
          <div v-if="mostrarUpload" class="mt-3">
            <UploadFotoReceita
              :receita-id="receita.id"
              @uploaded="(url: string) => { receita.fotoUrl = url; mostrarUpload = false }"
            />
          </div>
        </div>
      </div>

      <!-- Custo / Preco / Lucro -->
      <div
        v-if="receita.custoEstimado || receita.precoVendaSugerido || receita.lucroEstimado"
        class="grid grid-cols-3 gap-3 mb-6"
      >
        <div v-if="receita.custoEstimado" class="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <p class="text-xs text-blue-500 mb-1">Custo estimado</p>
          <p class="text-lg font-bold text-blue-700">R$ {{ Number(receita.custoEstimado).toFixed(2) }}</p>
        </div>
        <div v-if="receita.precoVendaSugerido" class="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <p class="text-xs text-green-500 mb-1">Preco de venda</p>
          <p class="text-lg font-bold text-green-700">R$ {{ Number(receita.precoVendaSugerido).toFixed(2) }}</p>
        </div>
        <div v-if="receita.lucroEstimado" class="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center">
          <p class="text-xs text-yellow-600 mb-1">Lucro estimado</p>
          <p class="text-lg font-bold text-yellow-700">R$ {{ Number(receita.lucroEstimado).toFixed(2) }}</p>
        </div>
      </div>

      <!-- Ingredientes (sempre visivel) -->
      <div class="bg-white rounded-xl border p-6 mb-6">
        <h2 class="text-xl font-bold text-gray-800 mb-4">Ingredientes</h2>
        <ul class="space-y-2">
          <li
            v-for="ing in receita.ingredients"
            :key="ing.id"
            class="flex items-center gap-2 text-gray-700"
          >
            <span class="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0"></span>
            <span class="font-medium">{{ ing.quantidade }} {{ ing.unidade }}</span>
            <span>de {{ ing.nome }}</span>
          </li>
        </ul>
      </div>

      <!-- Modo de preparo -->
      <div class="bg-white rounded-xl border p-6 mb-6">
        <h2 class="text-xl font-bold text-gray-800 mb-4">Modo de Preparo</h2>

        <!-- Com acesso -->
        <div v-if="temAcesso && receita.steps?.length">
          <div
            v-for="(step, index) in (receita.steps as any[])"
            :key="step.id"
            class="flex gap-4 mb-5"
          >
            <div class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
              {{ (index as number) + 1 }}
            </div>
            <div class="flex-1">
              <h3 class="font-semibold text-gray-800 mb-1">{{ step.titulo }}</h3>
              <p class="text-gray-600 text-sm leading-relaxed">{{ step.descricao }}</p>
              <div class="flex gap-3 mt-1">
                <span v-if="step.tempoMinutos" class="text-xs text-gray-400">{{ step.tempoMinutos }} min</span>
                <span v-if="step.temperatura"  class="text-xs text-gray-400">{{ step.temperatura }}</span>
              </div>
              <p v-if="step.dica" class="text-xs text-yellow-600 mt-1 italic">Dica: {{ step.dica }}</p>
            </div>
          </div>
        </div>

        <!-- Paywall -->
        <div v-else class="text-center py-10">
          <div class="text-5xl mb-4">🔒</div>

          <!-- Caso 1: Nao esta logado -->
          <template v-if="!authStore.isAuthenticated">
            <h3 class="text-lg font-bold text-gray-800 mb-2">Faca login para desbloquear</h3>
            <p class="text-gray-500 mb-1">Cadastre-se gratis e escolha</p>
            <p class="text-gray-500 mb-5"><strong>5 receitas completas permanentes</strong> sem pagar nada.</p>
            <a
              :href="GOOGLE_AUTH_URL"
              class="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-lg hover:opacity-90 transition-opacity inline-block font-medium"
            >
              Entrar com Google — e gratis
            </a>
          </template>

          <!-- Caso 2: Logado + tem vagas gratis -->
          <template v-else-if="podeEscolherGratis">
            <h3 class="text-lg font-bold text-gray-800 mb-2">Desbloquear esta receita</h3>
            <p class="text-gray-500 mb-1">
              Voce ainda tem <strong>{{ 5 - receitasGratisUsadas }} receita(s) gratis</strong> disponiveis.
            </p>
            <p class="text-xs text-gray-400 mb-6">{{ receitasGratisUsadas }}/5 usadas — acesso permanente</p>
            <button
              @click="escolherGratis"
              :disabled="escolhendo"
              class="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold disabled:opacity-50 text-base"
            >
              <span v-if="escolhendo">Desbloqueando...</span>
              <span v-else>Usar 1 receita gratis</span>
            </button>
            <p v-if="erroEscolha" class="text-red-500 text-sm mt-4">{{ erroEscolha }}</p>
            <p class="text-xs text-gray-400 mt-4">
              Quer acesso ilimitado?
              <router-link to="/planos" class="text-blue-600 hover:underline">Ver planos</router-link>
            </p>
          </template>

          <!-- Caso 3: Logado + 5/5 usadas -->
          <template v-else>
            <h3 class="text-lg font-bold text-gray-800 mb-3">Voce ja usou suas 5 receitas gratis</h3>

            <!-- Opcao 1: Tem creditos -->
            <div v-if="creditosSaldo > 0" class="mb-4 bg-purple-50 border border-purple-200 rounded-xl p-5">
              <p class="text-sm font-medium text-purple-800 mb-1">
                Voce tem <strong>{{ creditosSaldo }} credito(s)</strong> disponivel(is)
              </p>
              <p class="text-xs text-purple-600 mb-4">
                1 credito = 1 receita desbloqueada permanentemente.
              </p>
              <button
                @click="desbloquearComCredito"
                :disabled="desbloqueando"
                class="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors font-semibold disabled:opacity-50 w-full"
              >
                <span v-if="desbloqueando">Desbloqueando...</span>
                <span v-else>Usar 1 credito para desbloquear</span>
              </button>
              <p v-if="erroDesbloqueio" class="text-red-500 text-sm mt-3">{{ erroDesbloqueio }}</p>
            </div>

            <div v-if="creditosSaldo > 0" class="flex items-center gap-3 my-4">
              <div class="flex-1 h-px bg-gray-200"></div>
              <span class="text-xs text-gray-400">ou</span>
              <div class="flex-1 h-px bg-gray-200"></div>
            </div>

            <!-- Opcao 2: Comprar avulso (R$2) -->
            <div class="mb-4 bg-cyan-50 border border-cyan-200 rounded-xl p-5">
              <p class="text-sm font-bold text-cyan-800 mb-1">So quero esta receita</p>
              <p class="text-xs text-cyan-600 mb-4">
                Desbloqueie apenas esta receita por R$2,00 — acesso permanente, sem assinatura.
              </p>
              <router-link
                :to="`/checkout?plano=avulso`"
                class="block w-full text-center bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-lg hover:opacity-90 transition-opacity font-bold"
              >
                Desbloquear por R$2,00
              </router-link>
            </div>

            <div class="flex items-center gap-3 my-4">
              <div class="flex-1 h-px bg-gray-200"></div>
              <span class="text-xs text-gray-400">ou</span>
              <div class="flex-1 h-px bg-gray-200"></div>
            </div>

            <!-- Opcao 3: Ver planos -->
            <p class="text-gray-500 text-sm mb-1">Precisa de mais receitas? Escolha um plano.</p>
            <p class="text-xs text-gray-400 mb-4">20 receitas por R$9,90 ou 100 receitas por R$19,90</p>
            <router-link
              to="/planos"
              class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block font-semibold"
            >
              Ver planos e precos
            </router-link>

            <div class="mt-4">
              <p class="text-xs text-gray-400">
                Ou
                <router-link to="/contribuir" class="text-purple-600 hover:underline font-medium">
                  contribua com uma receita
                </router-link>
                para ganhar 1 credito gratis.
              </p>
            </div>
          </template>
        </div>
      </div>

      <!-- Dicas de venda (somente com acesso) -->
      <div v-if="temAcesso && receita.dicasVenda" class="bg-yellow-50 rounded-xl border border-yellow-200 p-6 mb-6">
        <h2 class="text-lg font-bold text-yellow-800 mb-2">Dicas de Venda</h2>
        <p class="text-yellow-700 leading-relaxed">{{ receita.dicasVenda }}</p>
      </div>

      <!-- Acao PDF (repetida no final para conveniencia) -->
      <div v-if="temAcesso && receita.id" class="flex justify-center">
        <button
          @click="downloadPdf"
          :disabled="downloadingPdf"
          class="flex items-center gap-2 border border-gray-300 text-gray-600 px-5 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors disabled:opacity-50"
        >
          <span v-if="downloadingPdf">Gerando PDF...</span>
          <span v-else>📄 Baixar receita em PDF</span>
        </button>
      </div>

    </div>

    <!-- Receita nao encontrada -->
    <div v-else class="text-center py-16 text-gray-500">
      Receita nao encontrada.
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import { useAuthStore } from '@/stores/auth'
import UploadFotoReceita from '@/components/UploadFotoReceita.vue'
import { fixImageUrl } from '@/utils/image'
import { GOOGLE_AUTH_URL } from '@/config/auth'

const route     = useRoute()
const authStore = useAuthStore()

const receita              = ref<any>(null)
const temAcesso            = ref(false)
const receitasGratisUsadas = ref(0)
const podeEscolherGratis   = ref(false)
const creditosSaldo        = ref(0)
const loading              = ref(true)
const mostrarUpload        = ref(false)

const escolhendo      = ref(false)
const erroEscolha     = ref('')
const desbloqueando   = ref(false)
const erroDesbloqueio = ref('')
const downloadingPdf  = ref(false)

function dificuldadeLabel(d: string) {
  return ({ FACIL: 'Facil', MEDIO: 'Medio', DIFICIL: 'Dificil' } as Record<string, string>)[d] ?? d
}

async function carregarReceita() {
  const { data } = await axios.get(`/api/receitas/${route.params.slug}`)
  receita.value              = data.receita
  temAcesso.value            = data.temAcesso
  receitasGratisUsadas.value = data.receitasGratisUsadas ?? 0
  podeEscolherGratis.value   = data.podeEscolherGratis   ?? false
  creditosSaldo.value        = data.creditosSaldo         ?? 0
}

async function escolherGratis() {
  if (!receita.value?.id) return
  escolhendo.value  = true
  erroEscolha.value = ''
  try {
    await axios.post(`/api/receitas/${receita.value.id}/escolher-gratis`)
    await carregarReceita()
  } catch (e: any) {
    erroEscolha.value = e.response?.data?.error ?? 'Erro ao desbloquear a receita.'
  } finally {
    escolhendo.value = false
  }
}

async function desbloquearComCredito() {
  if (!receita.value?.id) return
  desbloqueando.value   = true
  erroDesbloqueio.value = ''
  try {
    await axios.post(`/api/receitas/${receita.value.id}/desbloquear`)
    await carregarReceita()
  } catch (e: any) {
    erroDesbloqueio.value = e.response?.data?.error ?? 'Erro ao desbloquear a receita.'
  } finally {
    desbloqueando.value = false
  }
}

async function downloadPdf() {
  if (!receita.value?.id) return
  downloadingPdf.value = true
  try {
    const { data } = await axios.get(`/api/receitas/${receita.value.id}/pdf`, {
      responseType: 'blob',
    })
    const url = URL.createObjectURL(new Blob([data], { type: 'application/pdf' }))
    const a   = document.createElement('a')
    a.href    = url
    a.download = `${receita.value.slug ?? receita.value.id}.pdf`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  } catch {
    alert('Erro ao gerar o PDF. Tente novamente.')
  } finally {
    downloadingPdf.value = false
  }
}

onMounted(async () => {
  try {
    await carregarReceita()
  } finally {
    loading.value = false
  }
})
</script>