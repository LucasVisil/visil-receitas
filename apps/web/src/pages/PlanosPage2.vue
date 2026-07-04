<template>
  <div class="max-w-5xl mx-auto px-4 py-12">

    <!-- Header -->
    <div class="text-center mb-12">
      <h1 class="text-4xl font-bold text-gray-800 mb-3">Escolha seu plano</h1>
      <p class="text-gray-500 text-lg">Acesse receitas completas com modo de preparo, dicas de venda e muito mais.</p>
      <p class="text-green-600 font-medium mt-2">✅ Acesso imediato após o pagamento via Pix</p>
    </div>

    <!-- Cards de planos -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">

      <!-- Gratuito -->
      <div class="bg-white rounded-2xl border-2 border-gray-200 p-6 flex flex-col">
        <div class="mb-4">
          <span class="text-3xl">🎁</span>
          <h2 class="text-xl font-bold text-gray-800 mt-2">Gratuito</h2>
          <p class="text-gray-500 text-sm mt-1">Para conhecer a plataforma</p>
        </div>
        <div class="mb-6">
          <span class="text-4xl font-bold text-gray-800">R$0</span>
          <span class="text-gray-400 text-sm ml-1">para sempre</span>
        </div>
        <ul class="space-y-2 mb-6 flex-1">
          <li class="flex items-start gap-2 text-sm text-gray-600">
            <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
            <span>5 receitas completas à sua escolha</span>
          </li>
          <li class="flex items-start gap-2 text-sm text-gray-600">
            <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
            <span>Acesso permanente às escolhidas</span>
          </li>
          <li class="flex items-start gap-2 text-sm text-gray-600">
            <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
            <span>Ingredientes visíveis em todas as receitas</span>
          </li>
          <li class="flex items-start gap-2 text-sm text-gray-400 line-through">
            <span class="mt-0.5 flex-shrink-0">✗</span>
            <span>PDF para download</span>
          </li>
        </ul>
        <router-link
          to="/receitas"
          class="w-full text-center py-3 rounded-xl border-2 border-gray-300 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"
        >
          Explorar receitas
        </router-link>
      </div>

      <!-- Receita Avulsa -->
      <div class="bg-white rounded-2xl border-2 border-blue-200 p-6 flex flex-col">
        <div class="mb-4">
          <span class="text-3xl">🛒</span>
          <h2 class="text-xl font-bold text-gray-800 mt-2">Receita Avulsa</h2>
          <p class="text-gray-500 text-sm mt-1">Para quem quer só uma específica</p>
        </div>
        <div class="mb-6">
          <span class="text-4xl font-bold text-blue-600">R$2</span>
          <span class="text-gray-400 text-sm ml-1">por receita</span>
        </div>
        <ul class="space-y-2 mb-6 flex-1">
          <li class="flex items-start gap-2 text-sm text-gray-600">
            <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
            <span>1 receita completa de sua escolha</span>
          </li>
          <li class="flex items-start gap-2 text-sm text-gray-600">
            <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
            <span>Acesso permanente (sem prazo)</span>
          </li>
          <li class="flex items-start gap-2 text-sm text-gray-600">
            <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
            <span>PDF com marca d'água para download</span>
          </li>
          <li class="flex items-start gap-2 text-sm text-gray-600">
            <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
            <span>Dicas de venda e custo estimado</span>
          </li>
        </ul>
        <router-link
          to="/receitas"
          class="w-full text-center py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
        >
          Escolher uma receita
        </router-link>
      </div>

      <!-- Plano Prático -->
      <div class="bg-white rounded-2xl border-2 border-gray-200 p-6 flex flex-col">
        <div class="mb-4">
          <span class="text-3xl">📦</span>
          <h2 class="text-xl font-bold text-gray-800 mt-2">Plano Prático</h2>
          <p class="text-gray-500 text-sm mt-1">Para começar a explorar</p>
        </div>
        <div class="mb-1">
          <span class="text-4xl font-bold text-gray-800">R$9,90</span>
        </div>
        <p class="text-xs text-gray-400 mb-6">20 receitas · 30 dias · R$0,49/receita</p>
        <ul class="space-y-2 mb-6 flex-1">
          <li class="flex items-start gap-2 text-sm text-gray-600">
            <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
            <span>20 receitas completas à sua escolha</span>
          </li>
          <li class="flex items-start gap-2 text-sm text-gray-600">
            <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
            <span>Válido por 30 dias</span>
          </li>
          <li class="flex items-start gap-2 text-sm text-gray-600">
            <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
            <span>PDF com marca d'água</span>
          </li>
          <li class="flex items-start gap-2 text-sm text-gray-600">
            <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
            <span>Dicas de venda e custo estimado</span>
          </li>
        </ul>
        <button
          @click="irParaCheckout('pratico')"
          class="w-full py-3 rounded-xl border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
        >
          Escolher Prático
        </button>
      </div>

      <!-- Plano Premium — DESTAQUE -->
      <div class="bg-red-600 rounded-2xl border-2 border-red-600 p-6 flex flex-col relative md:col-span-2 lg:col-span-1">
        <div class="absolute -top-3 left-1/2 -translate-x-1/2">
          <span class="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow">
            ⭐ MAIS POPULAR
          </span>
        </div>
        <div class="mb-4">
          <span class="text-3xl">🏆</span>
          <h2 class="text-xl font-bold text-white mt-2">Plano Premium</h2>
          <p class="text-red-200 text-sm mt-1">O melhor custo-benefício</p>
        </div>
        <div class="mb-1">
          <span class="text-4xl font-bold text-white">R$19,90</span>
        </div>
        <p class="text-xs text-red-200 mb-6">100 receitas · 30 dias · R$0,19/receita</p>
        <ul class="space-y-2 mb-6 flex-1">
          <li class="flex items-start gap-2 text-sm text-white">
            <span class="text-yellow-300 mt-0.5 flex-shrink-0">✓</span>
            <span>100 receitas completas à sua escolha</span>
          </li>
          <li class="flex items-start gap-2 text-sm text-white">
            <span class="text-yellow-300 mt-0.5 flex-shrink-0">✓</span>
            <span>Válido por 30 dias</span>
          </li>
          <li class="flex items-start gap-2 text-sm text-white">
            <span class="text-yellow-300 mt-0.5 flex-shrink-0">✓</span>
            <span>PDF com marca d'água</span>
          </li>
          <li class="flex items-start gap-2 text-sm text-white">
            <span class="text-yellow-300 mt-0.5 flex-shrink-0">✓</span>
            <span>Dicas de venda e custo estimado</span>
          </li>
          <li class="flex items-start gap-2 text-sm text-white">
            <span class="text-yellow-300 mt-0.5 flex-shrink-0">✓</span>
            <span>Acesso a todas as categorias</span>
          </li>
        </ul>
        <button
          @click="irParaCheckout('premium')"
          class="w-full py-3 rounded-xl bg-white text-red-600 font-bold hover:bg-red-50 transition-colors text-base shadow"
        >
          Escolher Premium
        </button>
      </div>

      <!-- Chef Total -->
      <div class="bg-white rounded-2xl border-2 border-purple-200 p-6 flex flex-col md:col-span-2">
        <div class="flex items-start justify-between mb-4">
          <div>
            <span class="text-3xl">👨‍🍳</span>
            <h2 class="text-xl font-bold text-gray-800 mt-2">Chef Total</h2>
            <p class="text-gray-500 text-sm mt-1">Acesso completo ao catálogo</p>
          </div>
          <span class="bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full">ASSINATURA</span>
        </div>
        <div class="flex flex-col md:flex-row md:items-end gap-6">
          <div class="flex-1">
            <div class="mb-1">
              <span class="text-4xl font-bold text-purple-700">R$49,90</span>
              <span class="text-gray-400 text-sm ml-1">/mês</span>
            </div>
            <p class="text-xs text-gray-400 mb-4">Cancele quando quiser · Cobrado mensalmente</p>
            <ul class="grid grid-cols-1 md:grid-cols-2 gap-2">
              <li class="flex items-start gap-2 text-sm text-gray-600">
                <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                <span>Acesso ilimitado a todas as receitas</span>
              </li>
              <li class="flex items-start gap-2 text-sm text-gray-600">
                <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                <span>Novas receitas adicionadas toda semana</span>
              </li>
              <li class="flex items-start gap-2 text-sm text-gray-600">
                <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                <span>PDF ilimitado com marca d'água</span>
              </li>
              <li class="flex items-start gap-2 text-sm text-gray-600">
                <span class="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                <span>Cancele a qualquer momento</span>
              </li>
            </ul>
          </div>
          <div class="flex-shrink-0">
            <button
              @click="irParaCheckout('chef_total')"
              class="w-full md:w-48 py-3 px-6 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-700 transition-colors"
            >
              Assinar Chef Total
            </button>
          </div>
        </div>
      </div>

    </div>

    <!-- Formas de pagamento -->
    <div class="text-center mb-10">
      <p class="text-gray-400 text-sm mb-2">Formas de pagamento aceitas</p>
      <div class="flex justify-center gap-4 flex-wrap">
        <span class="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded-full font-medium">💠 Pix (aprovação imediata)</span>
        <span class="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded-full font-medium">💳 Cartão de crédito</span>
        <span class="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded-full font-medium">🔒 Mercado Pago</span>
      </div>
    </div>

    <!-- FAQ -->
    <div class="bg-gray-50 rounded-2xl p-6 border">
      <h2 class="text-lg font-bold text-gray-800 mb-4">Dúvidas frequentes</h2>
      <div class="space-y-4">
        <div>
          <p class="font-medium text-gray-700 text-sm">As receitas expiram?</p>
          <p class="text-gray-500 text-sm mt-1">Receitas avulsas e as 5 grátis são permanentes. Pacotes têm validade de 30 dias. A assinatura fica ativa enquanto você mantiver o pagamento.</p>
        </div>
        <div>
          <p class="font-medium text-gray-700 text-sm">Como funciona o Pix?</p>
          <p class="text-gray-500 text-sm mt-1">Você gera um QR Code, paga no seu banco e o acesso é liberado automaticamente em segundos.</p>
        </div>
        <div>
          <p class="font-medium text-gray-700 text-sm">Posso cancelar a assinatura?</p>
          <p class="text-gray-500 text-sm mt-1">Sim, a qualquer momento, sem multa. O acesso continua até o fim do período pago.</p>
        </div>
        <div>
          <p class="font-medium text-gray-700 text-sm">Precisa de conta para comprar?</p>
          <p class="text-gray-500 text-sm mt-1">Sim. O login é feito com sua conta Google — gratuito e sem precisar criar senha.</p>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router    = useRouter()
const authStore = useAuthStore()

function irParaCheckout(plano: string) {
  if (!authStore.user) {
    // Redireciona para login com retorno ao checkout
    window.location.href = '/api/auth/google'
    return
  }
  router.push(`/checkout?plano=${plano}`)
}
</script>
