<template>
  <div class="max-w-5xl mx-auto px-4 py-12">

    <div class="text-center mb-12">
      <h1 class="text-4xl font-bold text-gray-800 mb-3">Escolha seu plano</h1>
      <p class="text-gray-500 text-lg">Acesse receitas completas com modo de preparo, dicas de venda e muito mais.</p>
      <p class="text-green-600 font-medium mt-2">Acesso imediato apos pagamento via Pix</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">

      <!-- Gratuito -->
      <div class="bg-white rounded-2xl border-2 border-gray-200 p-6 flex flex-col">
        <div class="mb-4">
          <h2 class="text-xl font-bold text-gray-800">Gratuito</h2>
          <p class="text-gray-500 text-sm mt-1">Para conhecer a plataforma</p>
        </div>
        <div class="mb-6">
          <span class="text-4xl font-bold text-gray-800">R$0</span>
          <span class="text-gray-400 text-sm ml-1">para sempre</span>
        </div>
        <ul class="space-y-2 mb-6 flex-1 text-sm text-gray-600">
          <li>5 receitas completas a sua escolha</li>
          <li>Acesso permanente as escolhidas</li>
          <li>Ingredientes visiveis em todas</li>
        </ul>
        <router-link
          to="/receitas"
          class="w-full text-center py-3 rounded-xl border-2 border-gray-300 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"
        >
          Explorar receitas
        </router-link>
      </div>

      <!-- Avulsa -->
      <div class="bg-white rounded-2xl border-2 border-cyan-200 p-6 flex flex-col">
        <div class="mb-4">
          <h2 class="text-xl font-bold text-gray-800">Receita Avulsa</h2>
          <p class="text-gray-500 text-sm mt-1">Para quem quer so uma especifica</p>
        </div>
        <div class="mb-6">
          <span class="text-4xl font-bold text-blue-600">R$2</span>
          <span class="text-gray-400 text-sm ml-1">por receita</span>
        </div>
        <ul class="space-y-2 mb-6 flex-1 text-sm text-gray-600">
          <li>1 receita completa de sua escolha</li>
          <li>Acesso permanente sem prazo</li>
          <li>Dicas de venda e custo estimado</li>
        </ul>
        <router-link
          to="/receitas"
          class="w-full text-center py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
        >
          Escolher uma receita
        </router-link>
      </div>

      <!-- Pratico -->
      <div class="bg-white rounded-2xl border-2 border-gray-200 p-6 flex flex-col">
        <div class="mb-4">
          <h2 class="text-xl font-bold text-gray-800">Plano Pratico</h2>
          <p class="text-gray-500 text-sm mt-1">Para comecar a explorar</p>
        </div>
        <div class="mb-1">
          <span class="text-4xl font-bold text-gray-800">R$9,90</span>
        </div>
        <p class="text-xs text-gray-400 mb-6">20 receitas - 30 dias - R$0,49/receita</p>
        <ul class="space-y-2 mb-6 flex-1 text-sm text-gray-600">
          <li>20 receitas completas a sua escolha</li>
          <li>Valido por 30 dias</li>
          <li>PDF com marca dagua</li>
          <li>Dicas de venda e custo estimado</li>
        </ul>
        <button
          @click="irParaCheckout('pratico')"
          class="w-full py-3 rounded-xl border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
        >
          Escolher Pratico
        </button>
      </div>

      <!-- Premium -->
      <div class="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl p-6 flex flex-col relative md:col-span-2 lg:col-span-1">
        <div class="absolute -top-3 left-1/2 -translate-x-1/2">
          <span class="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">
            MAIS POPULAR
          </span>
        </div>
        <div class="mb-4 mt-2">
          <h2 class="text-xl font-bold text-white">Plano Premium</h2>
          <p class="text-cyan-100 text-sm mt-1">O melhor custo-beneficio</p>
        </div>
        <div class="mb-1">
          <span class="text-4xl font-bold text-white">R$19,90</span>
        </div>
        <p class="text-xs text-cyan-100 mb-6">100 receitas - 30 dias - R$0,19/receita</p>
        <ul class="space-y-2 mb-6 flex-1 text-sm text-white">
          <li>100 receitas completas a sua escolha</li>
          <li>Valido por 30 dias</li>
          <li>PDF com marca dagua</li>
          <li>Dicas de venda e custo estimado</li>
          <li>Acesso a todas as categorias</li>
        </ul>
        <button
          @click="irParaCheckout('premium')"
          class="w-full py-3 rounded-xl bg-white text-blue-700 font-bold hover:bg-cyan-50 transition-colors shadow"
        >
          Escolher Premium
        </button>
      </div>

      <!-- Chef Total -->
      <div class="bg-white rounded-2xl border-2 border-purple-200 p-6 flex flex-col md:col-span-2">
        <div class="flex items-start justify-between mb-4">
          <div>
            <h2 class="text-xl font-bold text-gray-800">Chef Total</h2>
            <p class="text-gray-500 text-sm mt-1">Acesso completo ao catalogo</p>
          </div>
          <span class="bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full">ASSINATURA</span>
        </div>
        <div class="flex flex-col md:flex-row md:items-end gap-6">
          <div class="flex-1">
            <div class="mb-1">
              <span class="text-4xl font-bold text-purple-700">R$49,90</span>
              <span class="text-gray-400 text-sm ml-1">/mes</span>
            </div>
            <p class="text-xs text-gray-400 mb-4">Cancele quando quiser - Cobrado mensalmente</p>
            <ul class="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
              <li>Acesso ilimitado a todas as receitas</li>
              <li>Novas receitas toda semana</li>
              <li>PDF ilimitado com marca dagua</li>
              <li>Cancele a qualquer momento</li>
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

    <!-- FAQ -->
    <div class="bg-gray-50 rounded-2xl p-6 border">
      <h2 class="text-lg font-bold text-gray-800 mb-4">Duvidas frequentes</h2>
      <div class="space-y-4">
        <div>
          <p class="font-medium text-gray-700 text-sm">As receitas expiram?</p>
          <p class="text-gray-500 text-sm mt-1">Receitas avulsas e as 5 gratis sao permanentes. Pacotes tem validade de 30 dias.</p>
        </div>
        <div>
          <p class="font-medium text-gray-700 text-sm">Como funciona o Pix?</p>
          <p class="text-gray-500 text-sm mt-1">Voce gera um QR Code, paga no seu banco e o acesso e liberado automaticamente em segundos.</p>
        </div>
        <div>
          <p class="font-medium text-gray-700 text-sm">Posso cancelar a assinatura?</p>
          <p class="text-gray-500 text-sm mt-1">Sim, a qualquer momento, sem multa. O acesso continua ate o fim do periodo pago.</p>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { GOOGLE_AUTH_URL } from '@/config/auth'

const router    = useRouter()
const authStore = useAuthStore()

function irParaCheckout(plano: string) {
  if (!authStore.isAuthenticated) {
    window.location.href = GOOGLE_AUTH_URL
    return
  }
  router.push(`/checkout?plano=${plano}`)
}
</script>