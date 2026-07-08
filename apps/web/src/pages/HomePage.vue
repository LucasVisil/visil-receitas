<template>
  <div>
    <section class="bg-gradient-to-br from-cyan-500 to-blue-700 text-white py-24 px-4">
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">
          Receitas que simplificam sua vida e geram renda
        </h1>
        <p class="text-xl text-cyan-100 mb-8">
          Receitas organizadas com custo estimado, preco de venda e dicas de lucro.
        </p>
        <a :href="googleAuthUrl" class="bg-white text-blue-700 font-bold px-8 py-3 rounded-full hover:bg-cyan-50 transition-colors inline-block">
          Comecar gratis — 5 receitas
        </a>
      </div>
    </section>
    <section class="py-16 px-4">
      <div class="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
        <div class="p-6">
          <div class="text-4xl mb-3">🍳</div>
          <h3 class="text-xl font-bold text-gray-800 mb-2">Receitas Curadas</h3>
          <p class="text-gray-600">Conteudo organizado por categoria, dificuldade e objetivo.</p>
        </div>
        <div class="p-6">
          <div class="text-4xl mb-3">💰</div>
          <h3 class="text-xl font-bold text-gray-800 mb-2">Gere Renda</h3>
          <p class="text-gray-600">Cada receita vem com custo estimado e preco de venda sugerido.</p>
        </div>
        <div class="p-6">
          <div class="text-4xl mb-3">📚</div>
          <h3 class="text-xl font-bold text-gray-800 mb-2">Sua Biblioteca</h3>
          <p class="text-gray-600">Salve suas receitas favoritas e acesse quando quiser.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { GOOGLE_AUTH_URL } from '@/config/auth'
const googleAuthUrl = GOOGLE_AUTH_URL
</script>
