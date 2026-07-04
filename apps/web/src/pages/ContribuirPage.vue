<template>
  <div class="max-w-2xl mx-auto px-4 py-8">

    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-800">Contribuir com Receita</h1>
      <p class="text-gray-500 text-sm mt-1">
        Compartilhe sua receita e ganhe 1 credito ao ser aprovada.
      </p>
    </div>

    <!-- Barra de progresso -->
    <div class="mb-8">
      <div class="flex justify-between mb-2">
        <span
          v-for="s in steps" :key="s.num"
          class="text-xs font-medium"
          :class="currentStep === s.num ? 'text-blue-600' : currentStep > s.num ? 'text-green-600' : 'text-gray-400'"
        >
          {{ s.label }}
        </span>
      </div>
      <div class="h-2 bg-gray-200 rounded-full">
        <div
          class="h-2 bg-blue-600 rounded-full transition-all duration-300"
          :style="{ width: ((currentStep - 1) / 4 * 100) + '%' }"
        ></div>
      </div>
      <p class="text-xs text-gray-400 mt-1 text-right">Etapa {{ currentStep }} de 5</p>
    </div>

    <!-- Erros gerais -->
    <div v-if="errosSubmissao.length" class="mb-6 bg-red-50 border border-red-200 rounded-xl p-4">
      <p class="font-medium text-red-700 mb-2">Corrija os problemas abaixo:</p>
      <ul class="list-disc list-inside space-y-1">
        <li v-for="(e, i) in errosSubmissao" :key="i" class="text-sm text-red-600">{{ e }}</li>
      </ul>
    </div>

    <!-- ===== ETAPA 1 — Informacoes basicas ===== -->
    <div v-if="currentStep === 1" class="space-y-5">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Nome da receita *</label>
        <input
          v-model="form.nome"
          type="text"
          placeholder="Ex: Frango Assado com Batatas"
          class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />
        <p class="text-xs text-gray-400 mt-1">Minimo 5 caracteres.</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Descricao breve *</label>
        <textarea
          v-model="form.descricaoCurta"
          rows="3"
          placeholder="Descreva a receita em poucas palavras. Esta descricao aparece na listagem publica. Ex: Um frango suculento assado com batatas douradas, temperado com ervas frescas e azeite. Perfeito para o almoco de domingo."
          class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
        ></textarea>
        <p class="text-xs mt-1" :class="form.descricaoCurta.length >= 100 ? 'text-green-600' : 'text-gray-400'">
          {{ form.descricaoCurta.length }}/100 caracteres minimos
        </p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Categoria *</label>
        <select
          v-model="form.categoryId"
          class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
        >
          <option value="">Selecione uma categoria</option>
          <option v-for="c in categorias" :key="c.id" :value="c.id">{{ c.nome }}</option>
        </select>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Porcoes *</label>
          <input
            v-model.number="form.porcoes"
            type="number"
            min="1"
            max="50"
            class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Dificuldade *</label>
          <select
            v-model="form.dificuldade"
            class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <option value="FACIL">Facil</option>
            <option value="MEDIO">Medio</option>
            <option value="DIFICIL">Dificil</option>
          </select>
        </div>
      </div>
    </div>

    <!-- ===== ETAPA 2 — Ingredientes ===== -->
    <div v-if="currentStep === 2" class="space-y-5">
      <p class="text-sm text-gray-500">Adicione os ingredientes um por vez. Minimo 3.</p>

      <!-- Formulario de adicao -->
      <div class="bg-gray-50 rounded-xl p-4 space-y-3">
        <div class="grid grid-cols-3 gap-2">
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">Quantidade</label>
            <input
              v-model="novoIngrediente.quantidade"
              type="text"
              placeholder="Ex: 2"
              class="w-full border rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
              @keydown.enter="adicionarIngrediente"
            />
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">Unidade</label>
            <select
              v-model="novoIngrediente.unidade"
              class="w-full border rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              <option v-for="u in unidades" :key="u.value" :value="u.value">{{ u.label }}</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">Ingrediente</label>
            <input
              v-model="novoIngrediente.nome"
              type="text"
              placeholder="Ex: Alho"
              class="w-full border rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
              @keydown.enter="adicionarIngrediente"
            />
          </div>
        </div>
        <button
          @click="adicionarIngrediente"
          class="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          + Adicionar Ingrediente
        </button>
      </div>

      <!-- Lista de ingredientes adicionados -->
      <div v-if="form.ingredientes.length" class="space-y-2">
        <p class="text-sm font-medium text-gray-700">
          Ingredientes ({{ form.ingredientes.length }})
          <span :class="form.ingredientes.length >= 3 ? 'text-green-600' : 'text-yellow-600'" class="text-xs ml-1">
            {{ form.ingredientes.length >= 3 ? 'OK' : 'Minimo 3' }}
          </span>
        </p>
        <div
          v-for="(ing, i) in form.ingredientes" :key="i"
          class="flex items-center justify-between bg-white border rounded-lg px-3 py-2 text-sm"
        >
          <span class="text-gray-700">
            <span class="font-medium">{{ ing.quantidade }} {{ ing.unidade }}</span>
            {{ ing.nome }}
          </span>
          <button @click="removerIngrediente(i)" class="text-red-400 hover:text-red-600 ml-2">
            x
          </button>
        </div>
      </div>
      <p v-else class="text-sm text-gray-400 text-center py-4">
        Nenhum ingrediente adicionado ainda.
      </p>
    </div>

    <!-- ===== ETAPA 3 — Modo de preparo ===== -->
    <div v-if="currentStep === 3" class="space-y-5">
      <p class="text-sm text-gray-500">
        Descreva cada etapa do preparo. Minimo 3 etapas.
      </p>

      <!-- Formulario de adicao de etapa -->
      <div class="bg-gray-50 rounded-xl p-4 space-y-3">
        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Titulo da etapa *</label>
          <input
            v-model="novaEtapa.titulo"
            type="text"
            placeholder="Ex: Refogar os temperos"
            class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Descricao detalhada *</label>
          <textarea
            v-model="novaEtapa.descricao"
            rows="3"
            placeholder="Descreva o que fazer nesta etapa. Dicas: vai cozinhar, fritar ou assar? Qual a temperatura? Por quanto tempo? Tempera antes ou depois? Precisa descansar?"
            class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          ></textarea>
          <p class="text-xs mt-1" :class="novaEtapa.descricao.length >= 20 ? 'text-green-600' : 'text-gray-400'">
            {{ novaEtapa.descricao.length }}/20 caracteres minimos
          </p>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">Temperatura (opcional)</label>
            <input
              v-model="novaEtapa.temperatura"
              type="text"
              placeholder="Ex: Fogo medio, 180 graus"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">Tempo (minutos)</label>
            <input
              v-model.number="novaEtapa.tempoMinutos"
              type="number"
              min="0"
              placeholder="Ex: 15"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Dica desta etapa (opcional)</label>
          <input
            v-model="novaEtapa.dica"
            type="text"
            placeholder="Ex: Nao mexa muito para nao perder o dourado."
            class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>
        <button
          @click="adicionarEtapa"
          class="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          + Adicionar Etapa
        </button>
      </div>

      <!-- Lista de etapas adicionadas -->
      <div v-if="form.etapas.length" class="space-y-2">
        <p class="text-sm font-medium text-gray-700">
          Etapas ({{ form.etapas.length }})
          <span :class="form.etapas.length >= 3 ? 'text-green-600' : 'text-yellow-600'" class="text-xs ml-1">
            {{ form.etapas.length >= 3 ? 'OK' : 'Minimo 3' }}
          </span>
        </p>
        <div
          v-for="(etapa, i) in form.etapas" :key="i"
          class="bg-white border rounded-lg p-3"
        >
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <p class="text-sm font-medium text-gray-800">{{ i + 1 }}. {{ etapa.titulo }}</p>
              <p class="text-xs text-gray-500 mt-0.5 line-clamp-2">{{ etapa.descricao }}</p>
              <div class="flex gap-3 mt-1">
                <span v-if="etapa.temperatura" class="text-xs text-blue-500">
                  {{ etapa.temperatura }}
                </span>
                <span v-if="etapa.tempoMinutos" class="text-xs text-gray-400">
                  {{ etapa.tempoMinutos }} min
                </span>
              </div>
            </div>
            <button @click="removerEtapa(i)" class="text-red-400 hover:text-red-600 ml-2 flex-shrink-0">
              x
            </button>
          </div>
        </div>
      </div>
      <p v-else class="text-sm text-gray-400 text-center py-4">
        Nenhuma etapa adicionada ainda.
      </p>
    </div>

    <!-- ===== ETAPA 4 — Finalizacao ===== -->
    <div v-if="currentStep === 4" class="space-y-5">

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Dica especial (opcional)</label>
        <textarea
          v-model="form.dicaEspecial"
          rows="2"
          placeholder="Ex: Deixe marinar por mais tempo para um sabor mais intenso."
          class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
        ></textarea>
      </div>

      <div class="flex items-center gap-3">
        <input
          id="podeCongelar"
          v-model="form.podeCongelar"
          type="checkbox"
          class="w-4 h-4 text-blue-600 rounded"
        />
        <label for="podeCongelar" class="text-sm text-gray-700">Pode ser congelado</label>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Custo estimado (R$)</label>
          <input
            v-model.number="form.custoEstimado"
            type="number"
            min="0"
            step="0.01"
            placeholder="Ex: 25.00"
            class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Preco de venda sugerido (R$)</label>
          <input
            v-model.number="form.precoVendaSugerido"
            type="number"
            min="0"
            step="0.01"
            placeholder="Ex: 50.00"
            class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>
      </div>

      <!-- Lucro estimado calculado -->
      <div v-if="lucroEstimado !== null" class="bg-green-50 border border-green-200 rounded-xl p-3 text-center">
        <p class="text-xs text-green-600">Lucro estimado</p>
        <p class="text-xl font-bold text-green-700">R$ {{ lucroEstimado.toFixed(2).replace('.', ',') }}</p>
      </div>

      <!-- Upload de foto -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Foto da receita</label>
        <div
          class="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-cyan-400 transition-colors"
          @click="($refs.inputFoto as HTMLInputElement)?.click()"
        >
          <div v-if="form.fotoUrl">
            <img :src="form.fotoUrl" alt="Preview" class="h-32 mx-auto rounded-lg object-cover mb-2" />
            <p class="text-xs text-green-600 font-medium">Foto carregada</p>
          </div>
          <div v-else-if="uploadandoFoto" class="text-gray-400 text-sm">
            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-cyan-500 mx-auto mb-2"></div>
            Enviando...
          </div>
          <div v-else>
            <p class="text-gray-400 text-sm">Clique para selecionar a foto</p>
            <p class="text-gray-300 text-xs mt-1">JPG ou PNG, maximo 5MB</p>
          </div>
        </div>
        <input
          ref="inputFoto"
          type="file"
          accept="image/jpeg,image/png"
          class="hidden"
          @change="uploadFoto"
        />
      </div>
    </div>

    <!-- ===== ETAPA 5 — Revisao ===== -->
    <div v-if="currentStep === 5" class="space-y-6">
      <p class="text-sm text-gray-500">Confira tudo antes de enviar.</p>

      <!-- Resumo -->
      <div class="bg-white border rounded-xl p-5 space-y-4">
        <div>
          <p class="text-xs text-gray-400 uppercase tracking-wide">Nome</p>
          <p class="font-bold text-gray-800 text-lg">{{ form.nome }}</p>
        </div>
        <div>
          <p class="text-xs text-gray-400 uppercase tracking-wide">Descricao</p>
          <p class="text-sm text-gray-600">{{ form.descricaoCurta }}</p>
        </div>
        <div class="grid grid-cols-3 gap-3 text-center">
          <div class="bg-gray-50 rounded-lg p-2">
            <p class="text-xs text-gray-400">Porcoes</p>
            <p class="font-bold text-gray-700">{{ form.porcoes }}</p>
          </div>
          <div class="bg-gray-50 rounded-lg p-2">
            <p class="text-xs text-gray-400">Dificuldade</p>
            <p class="font-bold text-gray-700">{{ form.dificuldade }}</p>
          </div>
          <div class="bg-gray-50 rounded-lg p-2">
            <p class="text-xs text-gray-400">Tempo total</p>
            <p class="font-bold text-gray-700">{{ tempoTotal }} min</p>
          </div>
        </div>
      </div>

      <!-- Ingredientes -->
      <div class="bg-white border rounded-xl p-5">
        <p class="font-medium text-gray-700 mb-3">Ingredientes ({{ form.ingredientes.length }})</p>
        <ul class="space-y-1">
          <li v-for="(ing, i) in form.ingredientes" :key="i" class="text-sm text-gray-600">
            {{ ing.quantidade }} {{ ing.unidade }} — {{ ing.nome }}
          </li>
        </ul>
      </div>

      <!-- Modo de preparo -->
      <div class="bg-white border rounded-xl p-5">
        <p class="font-medium text-gray-700 mb-3">Modo de Preparo ({{ form.etapas.length }} etapas)</p>
        <div class="space-y-3">
          <div v-for="(etapa, i) in form.etapas" :key="i">
            <p class="text-sm font-medium text-gray-800">{{ i + 1 }}. {{ etapa.titulo }}</p>
            <p class="text-sm text-gray-600 mt-0.5">{{ etapa.descricao }}</p>
            <div class="flex gap-3 mt-1">
              <span v-if="etapa.temperatura" class="text-xs text-blue-500">{{ etapa.temperatura }}</span>
              <span v-if="etapa.tempoMinutos" class="text-xs text-gray-400">{{ etapa.tempoMinutos }} min</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Finalizacao -->
      <div class="bg-white border rounded-xl p-5 space-y-2">
        <p class="font-medium text-gray-700 mb-2">Finalizacao</p>
        <p v-if="form.dicaEspecial" class="text-sm text-gray-600">
          <span class="font-medium">Dica:</span> {{ form.dicaEspecial }}
        </p>
        <p v-if="form.podeCongelar" class="text-sm text-green-600">Pode ser congelado</p>
        <div v-if="lucroEstimado !== null" class="flex gap-4 text-sm">
          <span class="text-gray-500">Custo: R$ {{ form.custoEstimado?.toFixed(2) }}</span>
          <span class="text-gray-500">Venda: R$ {{ form.precoVendaSugerido?.toFixed(2) }}</span>
          <span class="text-green-600 font-medium">Lucro: R$ {{ lucroEstimado.toFixed(2) }}</span>
        </div>
      </div>

      <!-- Botao enviar -->
      <button
        @click="enviarReceita"
        :disabled="enviando"
        class="w-full py-3 bg-blue-600 text-white rounded-xl font-bold text-base hover:bg-blue-700 transition-colors disabled:opacity-50"
      >
        <span v-if="enviando">Enviando...</span>
        <span v-else>Enviar Receita</span>
      </button>
    </div>

    <!-- ===== SUCESSO ===== -->
    <div v-if="sucesso" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-xl">
        <div class="text-5xl mb-4">🎉</div>
        <h2 class="text-xl font-bold text-gray-800 mb-2">Receita enviada!</h2>
        <p class="text-gray-500 text-sm mb-2">{{ mensagemSucesso }}</p>
        <p class="text-green-600 font-medium text-sm mb-6">+1 credito adicionado a sua conta</p>
        <div class="flex flex-col gap-2">
          <router-link to="/minha-biblioteca" class="w-full py-2 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700">
            Ver Minha Biblioteca
          </router-link>
          <button @click="reiniciarFormulario" class="w-full py-2 bg-gray-100 text-gray-600 rounded-lg text-sm hover:bg-gray-200">
            Enviar outra receita
          </button>
        </div>
      </div>
    </div>

    <!-- Navegacao entre etapas -->
    <div v-if="!sucesso" class="flex justify-between mt-8 pt-4 border-t">
      <button
        v-if="currentStep > 1"
        @click="currentStep--"
        class="px-5 py-2 border border-gray-300 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
      >
        Anterior
      </button>
      <div v-else></div>

      <button
        v-if="currentStep < 5"
        @click="avancar"
        class="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
      >
        Proximo
      </button>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()

const currentStep = ref(1)
const enviando    = ref(false)
const sucesso     = ref(false)
const mensagemSucesso = ref('')
const errosSubmissao  = ref<string[]>([])
const uploadandoFoto  = ref(false)
const inputFoto       = ref<HTMLInputElement | null>(null)

const steps = [
  { num: 1, label: 'Basico'     },
  { num: 2, label: 'Ingredientes' },
  { num: 3, label: 'Preparo'    },
  { num: 4, label: 'Detalhes'   },
  { num: 5, label: 'Revisao'    },
]

const unidades = [
  { value: 'unidade',     label: 'unidade(s)'  },
  { value: 'xicara',      label: 'xicara(s)'   },
  { value: 'colher_sopa', label: 'col. sopa'   },
  { value: 'colher_cha',  label: 'col. cha'    },
  { value: 'grama',       label: 'g (gramas)'  },
  { value: 'kg',          label: 'kg'          },
  { value: 'ml',          label: 'ml'          },
  { value: 'litro',       label: 'litro(s)'    },
  { value: 'pitada',      label: 'pitada(s)'   },
  { value: 'dente',       label: 'dente(s)'    },
  { value: 'fatia',       label: 'fatia(s)'    },
  { value: 'ramo',        label: 'ramo(s)'     },
]

const categorias = ref<any[]>([])

const form = reactive({
  nome:              '',
  descricaoCurta:    '',
  categoryId:        '',
  porcoes:           4,
  dificuldade:       'FACIL' as 'FACIL' | 'MEDIO' | 'DIFICIL',
  ingredientes:      [] as Array<{ nome: string; quantidade: string; unidade: string; ordem: number }>,
  etapas:            [] as Array<{ titulo: string; descricao: string; tempoMinutos: number | null; temperatura: string; dica: string; ordem: number }>,
  dicaEspecial:      '',
  podeCongelar:      false,
  custoEstimado:     null as number | null,
  precoVendaSugerido:null as number | null,
  fotoUrl:           '',
})

const novoIngrediente = reactive({ nome: '', quantidade: '', unidade: 'unidade' })
const novaEtapa       = reactive({ titulo: '', descricao: '', tempoMinutos: null as number | null, temperatura: '', dica: '' })

const tempoTotal = computed(() =>
  form.etapas.reduce((sum, e) => sum + (e.tempoMinutos || 0), 0)
)

const lucroEstimado = computed(() => {
  if (form.custoEstimado && form.precoVendaSugerido) {
    return form.precoVendaSugerido - form.custoEstimado
  }
  return null
})

onMounted(async () => {
  try {
    const { data } = await axios.get('/api/categorias')
    categorias.value = data.categorias ?? data
  } catch {
    categorias.value = []
  }
})

function adicionarIngrediente() {
  if (!novoIngrediente.nome.trim() || !novoIngrediente.quantidade.trim()) return
  form.ingredientes.push({
    nome:       novoIngrediente.nome.trim(),
    quantidade: novoIngrediente.quantidade.trim(),
    unidade:    novoIngrediente.unidade,
    ordem:      form.ingredientes.length + 1,
  })
  novoIngrediente.nome       = ''
  novoIngrediente.quantidade = ''
  novoIngrediente.unidade    = 'unidade'
}

function removerIngrediente(index: number) {
  form.ingredientes.splice(index, 1)
  form.ingredientes.forEach((ing, i) => { ing.ordem = i + 1 })
}

function adicionarEtapa() {
  if (!novaEtapa.titulo.trim() || novaEtapa.descricao.trim().length < 20) {
    alert('Preencha o titulo e a descricao com pelo menos 20 caracteres.')
    return
  }
  form.etapas.push({
    titulo:      novaEtapa.titulo.trim(),
    descricao:   novaEtapa.descricao.trim(),
    tempoMinutos:novaEtapa.tempoMinutos,
    temperatura: novaEtapa.temperatura.trim(),
    dica:        novaEtapa.dica.trim(),
    ordem:       form.etapas.length + 1,
  })
  novaEtapa.titulo       = ''
  novaEtapa.descricao    = ''
  novaEtapa.tempoMinutos = null
  novaEtapa.temperatura  = ''
  novaEtapa.dica         = ''
}

function removerEtapa(index: number) {
  form.etapas.splice(index, 1)
  form.etapas.forEach((e, i) => { e.ordem = i + 1 })
}

async function uploadFoto(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  uploadandoFoto.value = true
  try {
    const fd = new FormData()
    fd.append('file', file)
    const { data } = await axios.post('/api/upload/receita', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    form.fotoUrl = data.url ?? data.fotoUrl ?? ''
  } catch {
    alert('Erro ao fazer upload da foto. Tente novamente.')
  } finally {
    uploadandoFoto.value = false
  }
}

function validarEtapa(): string | null {
  if (currentStep.value === 1) {
    if (form.nome.trim().length < 5)     return 'Nome deve ter pelo menos 5 caracteres.'
    if (form.descricaoCurta.length < 100) return 'Descricao breve deve ter pelo menos 100 caracteres.'
    if (!form.categoryId)                 return 'Selecione uma categoria.'
    if (!form.porcoes || form.porcoes < 1) return 'Informe o numero de porcoes.'
  }
  if (currentStep.value === 2) {
    if (form.ingredientes.length < 3) return 'Adicione pelo menos 3 ingredientes.'
  }
  if (currentStep.value === 3) {
    if (form.etapas.length < 3) return 'Adicione pelo menos 3 etapas de preparo.'
  }
  return null
}

function avancar() {
  const erro = validarEtapa()
  if (erro) {
    alert(erro)
    return
  }
  currentStep.value++
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function enviarReceita() {
  enviando.value       = true
  errosSubmissao.value = []

  try {
    const { data } = await axios.post('/api/receitas/contribuir', {
      nome:               form.nome,
      descricaoCurta:     form.descricaoCurta,
      categoryId:         form.categoryId,
      porcoes:            form.porcoes,
      dificuldade:        form.dificuldade,
      ingredientes:       form.ingredientes,
      etapas:             form.etapas,
      dicaEspecial:       form.dicaEspecial || undefined,
      podeCongelar:       form.podeCongelar,
      custoEstimado:      form.custoEstimado   || undefined,
      precoVendaSugerido: form.precoVendaSugerido || undefined,
      fotoUrl:            form.fotoUrl || undefined,
    })

    mensagemSucesso.value = data.message
    sucesso.value         = true
  } catch (e: any) {
    if (e.response?.status === 422) {
      errosSubmissao.value = e.response.data.motivos ?? ['Erro na validacao.']
      currentStep.value    = 1
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      alert(e.response?.data?.error ?? 'Erro ao enviar receita. Tente novamente.')
    }
  } finally {
    enviando.value = false
  }
}

function reiniciarFormulario() {
  sucesso.value       = false
  currentStep.value   = 1
  errosSubmissao.value = []
  Object.assign(form, {
    nome: '', descricaoCurta: '', categoryId: '', porcoes: 4,
    dificuldade: 'FACIL', ingredientes: [], etapas: [],
    dicaEspecial: '', podeCongelar: false, custoEstimado: null,
    precoVendaSugerido: null, fotoUrl: '',
  })
}
</script>
