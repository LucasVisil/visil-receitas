<template>
  <div class="max-w-lg mx-auto px-4 py-12">

    <!-- Loading inicial -->
    <div v-if="etapa === 'carregando'" class="flex justify-center py-16">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-cyan-500"></div>
    </div>

    <!-- Plano invalido -->
    <div v-else-if="etapa === 'invalido'" class="text-center py-16">
      <div class="text-5xl mb-4">❌</div>
      <h2 class="text-xl font-bold text-gray-800 mb-2">Plano nao encontrado</h2>
      <router-link to="/planos" class="text-blue-600 hover:underline">Voltar para planos</router-link>
    </div>

    <!-- Resumo do plano + selecao de metodo -->
    <div v-else-if="etapa === 'resumo'">
      <router-link to="/planos" class="text-blue-600 text-sm hover:underline mb-6 inline-block">
        &larr; Voltar para planos
      </router-link>
      <h1 class="text-2xl font-bold text-gray-800 mb-6">Finalizar compra</h1>

      <!-- Card do plano -->
      <div class="bg-white rounded-2xl border-2 border-gray-200 p-6 mb-6">
        <div class="flex items-center justify-between mb-4">
          <div>
            <p class="text-sm text-gray-500">Voce esta comprando</p>
            <h2 class="text-xl font-bold text-gray-800">{{ planoInfo.label }}</h2>
          </div>
          <span class="text-3xl font-bold text-blue-600">
            R$ {{ planoInfo.valor.toFixed(2).replace('.', ',') }}
          </span>
        </div>
        <div class="border-t pt-4 space-y-2 text-sm text-gray-600">
          <div v-if="planoInfo.receitas > 0 && planoInfo.receitas < 9999" class="flex items-center gap-2">
            <span class="text-green-500 font-bold">✓</span>
            <span>{{ planoInfo.receitas }} receitas completas desbloqueadas</span>
          </div>
          <div v-if="planoInfo.receitas === 9999" class="flex items-center gap-2">
            <span class="text-green-500 font-bold">✓</span>
            <span>Acesso ilimitado a todas as receitas</span>
          </div>
          <div v-if="planoInfo.dias" class="flex items-center gap-2">
            <span class="text-green-500 font-bold">✓</span>
            <span>Valido por {{ planoInfo.dias }} dias</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-green-500 font-bold">✓</span>
            <span>Acesso imediato apos pagamento</span>
          </div>
        </div>
      </div>

      <!-- Seletor de metodo de pagamento -->
      <p class="text-sm font-medium text-gray-700 mb-3">Forma de pagamento</p>
      <div class="flex gap-2 mb-5">
        <button
          @click="metodo = 'pix'"
          class="flex-1 py-3 rounded-xl font-medium text-sm transition-all border-2"
          :class="metodo === 'pix'
            ? 'border-cyan-500 bg-cyan-50 text-cyan-700'
            : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'"
        >
          Pix
        </button>
        <button
          @click="metodo = 'cartao'"
          class="flex-1 py-3 rounded-xl font-medium text-sm transition-all border-2"
          :class="metodo === 'cartao'
            ? 'border-gray-800 bg-gray-800 text-white'
            : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'"
        >
          Cartao de Credito
        </button>
      </div>

      <!-- Info Pix -->
      <div v-if="metodo === 'pix'" class="bg-cyan-50 border border-cyan-200 rounded-xl p-4 mb-6">
        <p class="font-semibold text-cyan-800">Pix — aprovacao imediata</p>
        <p class="text-sm text-cyan-600 mt-0.5">QR Code valido por 30 minutos. Pague pelo app do seu banco.</p>
      </div>

      <!-- Info Cartao -->
      <div v-else class="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
        <p class="font-semibold text-gray-800">Cartao de Credito ou Debito</p>
        <p class="text-sm text-gray-500 mt-0.5">Aprovacao imediata. Formulario seguro pelo Mercado Pago.</p>
      </div>

      <p v-if="erro" class="text-red-500 text-sm mb-4 bg-red-50 border border-red-200 rounded-lg p-3">
        {{ erro }}
      </p>

      <button
        v-if="metodo === 'pix'"
        @click="gerarPix"
        :disabled="gerando"
        class="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
      >
        {{ gerando ? 'Gerando Pix...' : 'Gerar QR Code Pix' }}
      </button>

      <button
        v-else
        @click="iniciarCartao"
        :disabled="gerando"
        class="w-full py-4 bg-gray-800 text-white rounded-xl font-bold text-lg hover:bg-gray-700 transition-colors disabled:opacity-50"
      >
        {{ gerando ? 'Aguarde...' : 'Pagar com Cartao' }}
      </button>
    </div>

    <!-- QR Code Pix -->
    <div v-else-if="etapa === 'pix'">
      <h1 class="text-2xl font-bold text-gray-800 mb-2">Pague com Pix</h1>
      <p class="text-gray-500 mb-6">Escaneie o QR Code ou copie o codigo no seu banco.</p>

      <!-- Timer -->
      <div
        class="flex items-center gap-2 mb-6 px-4 py-2 rounded-lg text-sm font-medium"
        :class="timerCritico ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'"
      >
        <span>Expira em {{ timerFormatado }}</span>
        <span v-if="timerCritico"> — Menos de 5 minutos!</span>
      </div>

      <!-- QR Code -->
      <div class="bg-white rounded-2xl border p-6 mb-4 text-center">
        <img
          v-if="pixData.qrCodeBase64"
          :src="`data:image/png;base64,${pixData.qrCodeBase64}`"
          alt="QR Code Pix"
          class="w-56 h-56 mx-auto mb-4"
        />
        <div v-else class="w-56 h-56 mx-auto mb-4 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
          <div class="text-center">
            <p class="text-gray-400 text-sm font-medium">QR Code</p>
            <p class="text-gray-300 text-xs mt-1">{{ isDevMode ? '(simulacao)' : 'indisponivel' }}</p>
          </div>
        </div>
        <p class="text-sm font-bold text-gray-800 mb-1">
          R$ {{ pixData.valor?.toFixed(2).replace('.', ',') }}
        </p>
        <p class="text-xs text-gray-500">{{ pixData.descricao }}</p>
      </div>

      <!-- Copia e cola -->
      <div class="mb-4">
        <p class="text-sm font-medium text-gray-700 mb-2">Codigo Pix (copia e cola):</p>
        <div class="flex gap-2">
          <input
            :value="pixData.qrCode"
            readonly
            class="flex-1 text-xs border rounded-lg px-3 py-2.5 bg-gray-50 text-gray-600 font-mono truncate"
          />
          <button
            @click="copiarCodigo"
            class="px-4 py-2.5 rounded-lg font-medium text-sm transition-colors flex-shrink-0"
            :class="copiado ? 'bg-green-500 text-white' : 'bg-gray-800 text-white hover:bg-gray-700'"
          >
            {{ copiado ? 'Copiado!' : 'Copiar' }}
          </button>
        </div>
      </div>

      <!-- Aguardando -->
      <div class="bg-gray-50 border rounded-xl p-4 text-center text-sm mb-4">
        <div class="flex items-center justify-center gap-2 text-gray-500">
          <div class="w-3 h-3 rounded-full bg-yellow-400 animate-pulse"></div>
          <span>Aguardando pagamento... verificando a cada 3s</span>
        </div>
      </div>

      <!-- Simulacao DEV -->
      <div v-if="isDevMode" class="mt-2">
        <div class="bg-yellow-50 border border-yellow-300 rounded-xl p-4 mb-3 text-center">
          <p class="text-yellow-800 text-xs font-bold mb-1">MODO DESENVOLVIMENTO</p>
          <p class="text-yellow-700 text-xs">Use o botao abaixo para simular o pagamento aprovado.</p>
        </div>
        <button
          @click="simularPagamento"
          :disabled="simulando"
          class="w-full py-3 bg-yellow-500 text-white rounded-xl font-bold hover:bg-yellow-600 transition-colors disabled:opacity-50"
        >
          {{ simulando ? 'Simulando...' : 'Simular Pagamento Aprovado (DEV)' }}
        </button>
        <p v-if="erroSimulacao" class="text-red-500 text-sm mt-2">{{ erroSimulacao }}</p>
      </div>
    </div>

    <!-- Formulario Cartao (MP Brick) -->
    <div v-else-if="etapa === 'cartao'">
      <button @click="etapa = 'resumo'" class="text-blue-600 text-sm hover:underline mb-6 inline-block">
        &larr; Voltar
      </button>
      <h1 class="text-2xl font-bold text-gray-800 mb-1">Pagamento com Cartao</h1>
      <p class="text-gray-500 text-sm mb-6">
        {{ planoInfo.label }} — R$ {{ planoInfo.valor.toFixed(2).replace('.', ',') }}
      </p>

      <!-- Loading do Brick -->
      <div v-if="loadingBrick" class="flex flex-col items-center py-10 text-gray-400 gap-3">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600"></div>
        <span class="text-sm">Carregando formulario seguro...</span>
      </div>

      <!-- Container do MP Brick -->
      <div id="mp-card-payment-brick" class="min-h-[200px]"></div>

      <!-- Erro do cartao -->
      <p
        v-if="erroCartao"
        class="text-red-600 text-sm mt-4 bg-red-50 border border-red-200 rounded-lg p-3"
      >
        {{ erroCartao }}
      </p>

      <!-- Nota de seguranca -->
      <p class="text-xs text-gray-400 text-center mt-4">
        Pagamento processado com seguranca pelo Mercado Pago. Seus dados de cartao nunca passam pelo nosso servidor.
      </p>
    </div>

    <!-- Sucesso -->
    <div v-else-if="etapa === 'sucesso'" class="text-center py-8">
      <div class="text-6xl mb-4">🎉</div>
      <h2 class="text-2xl font-bold text-gray-800 mb-2">Pagamento confirmado!</h2>
      <p class="text-gray-500 mb-2">Seu acesso foi liberado com sucesso.</p>
      <p class="text-green-600 font-medium mb-8">{{ planoInfo.label }} ativado</p>
      <div class="space-y-3">
        <router-link
          to="/minha-biblioteca"
          class="block w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
        >
          Ver Minha Biblioteca
        </router-link>
        <router-link
          to="/receitas"
          class="block w-full py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
        >
          Explorar receitas
        </router-link>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

const route     = useRoute()
const isDevMode = import.meta.env.DEV

const PLANO_MAP: Record<string, string> = {
  avulso:     'AVULSO',
  pratico:    'PACOTE_PRATICO',
  premium:    'PACOTE_PREMIUM',
  chef_total: 'ASSINATURA',
}

const PLANO_INFO: Record<string, { label: string; valor: number; receitas: number; dias: number | null }> = {
  AVULSO:         { label: 'Receita Avulsa', valor: 2.00,  receitas: 1,    dias: null },
  PACOTE_PRATICO: { label: 'Plano Pratico',  valor: 9.90,  receitas: 20,   dias: 30 },
  PACOTE_PREMIUM: { label: 'Plano Premium',  valor: 19.90, receitas: 100,  dias: 30 },
  ASSINATURA:     { label: 'Chef Total',     valor: 49.90, receitas: 9999, dias: 30 },
}

type Etapa = 'carregando' | 'invalido' | 'resumo' | 'pix' | 'cartao' | 'sucesso'

const etapa         = ref<Etapa>('carregando')
const metodo        = ref<'pix' | 'cartao'>('pix')
const gerando       = ref(false)
const simulando     = ref(false)
const copiado       = ref(false)
const loadingBrick  = ref(false)
const erro          = ref('')
const erroSimulacao = ref('')
const erroCartao    = ref('')

const pedidoId = ref('')
const pixData  = ref<{
  qrCode: string; qrCodeBase64: string; expiraEm: string
  valor: number; descricao: string; simulacao: boolean
}>({ qrCode: '', qrCodeBase64: '', expiraEm: '', valor: 0, descricao: '', simulacao: false })

const segundosRestantes = ref(0)
let timerInterval:   ReturnType<typeof setInterval> | null = null
let pollingInterval: ReturnType<typeof setInterval> | null = null
let mpBrickController: any = null

const timerFormatado = computed(() => {
  const m = Math.floor(segundosRestantes.value / 60).toString().padStart(2, '0')
  const s = (segundosRestantes.value % 60).toString().padStart(2, '0')
  return `${m}:${s}`
})
const timerCritico = computed(() => segundosRestantes.value < 300)

const planoKey  = computed(() => PLANO_MAP[String(route.query.plano ?? '')] ?? '')
const planoInfo = computed(() => PLANO_INFO[planoKey.value] ?? PLANO_INFO['PACOTE_PREMIUM'])

// ===========================
// METODOS PIX
// ===========================
async function gerarPix() {
  gerando.value = true
  erro.value    = ''
  try {
    const { data: orderData } = await axios.post('/api/pedidos', { tipo: planoKey.value })
    pedidoId.value = orderData.pedido.id
    const { data: pix } = await axios.post(`/api/pedidos/${pedidoId.value}/pix`)
    pixData.value = pix
    const expira = new Date(pix.expiraEm).getTime()
    segundosRestantes.value = Math.max(0, Math.floor((expira - Date.now()) / 1000))
    iniciarTimer()
    iniciarPolling()
    etapa.value = 'pix'
  } catch (e: any) {
    erro.value = e.response?.data?.error ?? 'Erro ao gerar Pix. Tente novamente.'
  } finally {
    gerando.value = false
  }
}

async function simularPagamento() {
  simulando.value     = true
  erroSimulacao.value = ''
  try {
    await axios.post(`/api/pedidos/${pedidoId.value}/simular-pagamento`)
    pararPolling()
    pararTimer()
    etapa.value = 'sucesso'
  } catch (e: any) {
    erroSimulacao.value = e.response?.data?.error ?? 'Erro ao simular pagamento.'
  } finally {
    simulando.value = false
  }
}

function iniciarTimer() {
  timerInterval = setInterval(() => {
    if (segundosRestantes.value > 0) segundosRestantes.value--
    else pararTimer()
  }, 1000)
}
function pararTimer() {
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null }
}

function iniciarPolling() {
  pollingInterval = setInterval(async () => {
    try {
      const { data } = await axios.get(`/api/pedidos/${pedidoId.value}`)
      if (data.status === 'PAGO') {
        pararPolling()
        pararTimer()
        etapa.value = 'sucesso'
      }
    } catch { /* silencioso */ }
  }, 3000)
}
function pararPolling() {
  if (pollingInterval) { clearInterval(pollingInterval); pollingInterval = null }
}

async function copiarCodigo() {
  try {
    await navigator.clipboard.writeText(pixData.value.qrCode)
    copiado.value = true
    setTimeout(() => { copiado.value = false }, 2500)
  } catch { /* fallback */ }
}

// ===========================
// METODOS CARTAO
// ===========================
function loadMpSdk(): Promise<void> {
  return new Promise((resolve, reject) => {
    if ((window as any).MercadoPago) { resolve(); return }
    const script    = document.createElement('script')
    script.src      = 'https://sdk.mercadopago.com/js/v2'
    script.onload   = () => resolve()
    script.onerror  = () => reject(new Error('Falha ao carregar o SDK do Mercado Pago.'))
    document.head.appendChild(script)
  })
}

async function montarBrickCartao() {
  const publicKey = (import.meta.env.VITE_MP_PUBLIC_KEY as string) ?? ''
  if (!publicKey) {
    erroCartao.value = 'Chave publica do Mercado Pago nao configurada (VITE_MP_PUBLIC_KEY).'
    loadingBrick.value = false
    return
  }

  try {
    await loadMpSdk()

    const mp           = new (window as any).MercadoPago(publicKey, { locale: 'pt-BR' })
    const bricksBuilder = mp.bricks()

    mpBrickController = await bricksBuilder.create(
      'cardPayment',
      'mp-card-payment-brick',
      {
        initialization: { amount: planoInfo.value.valor },
        customization: {
          paymentMethods: { creditCard: 'all', debitCard: 'all' },
          visual: {
            style: {
              customVariables: {
                baseColor:       '#2563eb',
                buttonTextColor: '#ffffff',
              },
            },
          },
        },
        callbacks: {
          onReady: () => {
            loadingBrick.value = false
          },
          onSubmit: async (formData: any) => {
            erroCartao.value = ''
            try {
              await axios.post(`/api/pedidos/${pedidoId.value}/cartao`, {
                token:           formData.token,
                paymentMethodId: formData.payment_method_id,
                installments:    formData.installments,
                issuerId:        formData.issuer_id,
              })
              // Desmonta o brick antes de trocar etapa
              try { mpBrickController?.unmount() } catch {}
              etapa.value = 'sucesso'
            } catch (e: any) {
              erroCartao.value = e.response?.data?.error ?? 'Pagamento recusado. Verifique os dados e tente novamente.'
              // Retorna sem throw para o Brick reativar o formulario
            }
          },
          onError: (error: any) => {
            if (error?.cause !== 'ALREADY_INITIALIZED') {
              erroCartao.value = 'Erro no formulario de pagamento. Recarregue a pagina.'
              loadingBrick.value = false
            }
          },
        },
      },
    )
  } catch (e: any) {
    erroCartao.value   = e.message ?? 'Erro ao carregar formulario de cartao.'
    loadingBrick.value = false
  }
}

async function iniciarCartao() {
  gerando.value    = true
  erro.value       = ''
  erroCartao.value = ''
  try {
    const { data: orderData } = await axios.post('/api/pedidos', { tipo: planoKey.value })
    pedidoId.value     = orderData.pedido.id
    loadingBrick.value = true
    etapa.value        = 'cartao'
    await nextTick()       // aguarda o div do Brick existir no DOM
    await montarBrickCartao()
  } catch (e: any) {
    erro.value = e.response?.data?.error ?? 'Erro ao criar pedido. Tente novamente.'
  } finally {
    gerando.value = false
  }
}

onMounted(() => {
  etapa.value = planoKey.value ? 'resumo' : 'invalido'
})

onUnmounted(() => {
  pararTimer()
  pararPolling()
  try { mpBrickController?.unmount() } catch {}
})
</script>
