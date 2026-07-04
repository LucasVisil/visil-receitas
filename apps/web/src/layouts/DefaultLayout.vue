<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">

    <header class="bg-[#0a0a0f] shadow-sm sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">

          <!-- Logo + Branding -->
          <router-link to="/" @click="fecharMenu" class="flex items-center gap-3 flex-shrink-0">
            <img src="/logo.png" alt="Visil" class="h-10 w-10 rounded-lg" />
            <div class="flex flex-col leading-none select-none">
              <span
                class="text-base font-black uppercase tracking-tight"
                style="font-family: 'Montserrat', sans-serif; color: #666666; letter-spacing: -0.02em;"
              >
                VISIL
              </span>
              <span
                class="text-[10px] font-medium uppercase"
                style="font-family: 'Montserrat', sans-serif; color: #00E5FF; letter-spacing: 0.28em;"
              >
                RECEITAS
              </span>
            </div>
          </router-link>

          <!-- Nav desktop -->
          <nav class="hidden md:flex items-center gap-6">
            <router-link to="/receitas" class="text-gray-300 hover:text-cyan-400 font-medium transition-colors">Receitas</router-link>
            <router-link to="/planos"   class="text-gray-300 hover:text-cyan-400 font-medium transition-colors">Planos</router-link>
          </nav>

          <!-- Acoes desktop -->
          <div class="hidden md:flex items-center gap-3">
            <template v-if="authStore.isAuthenticated">
              <router-link to="/minha-biblioteca" class="text-gray-300 hover:text-cyan-400 font-medium text-sm transition-colors">Minha Biblioteca</router-link>
              <router-link to="/minha-conta"      class="text-gray-300 hover:text-cyan-400 font-medium text-sm transition-colors">Minha Conta</router-link>
              <router-link v-if="authStore.isAdmin" to="/admin" class="text-cyan-400 hover:text-cyan-300 font-medium text-sm transition-colors">Administracao</router-link>
              <button
                @click="authStore.logout()"
                class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Sair
              </button>
            </template>
            <template v-else>
              <a
                href="/api/auth/google"
                class="bg-gradient-to-r from-cyan-400 to-blue-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity font-medium text-sm"
              >
                Entrar com Google
              </a>
            </template>
          </div>

          <!-- Botao hamburguer (mobile) -->
          <button
            @click="menuAberto = !menuAberto"
            class="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg hover:bg-white/10 transition-colors gap-1.5"
            aria-label="Menu"
          >
            <span
              class="block w-6 h-0.5 bg-gray-300 transition-all duration-300"
              :class="menuAberto ? 'rotate-45 translate-y-2' : ''"
            ></span>
            <span
              class="block w-6 h-0.5 bg-gray-300 transition-all duration-300"
              :class="menuAberto ? 'opacity-0' : ''"
            ></span>
            <span
              class="block w-6 h-0.5 bg-gray-300 transition-all duration-300"
              :class="menuAberto ? '-rotate-45 -translate-y-2' : ''"
            ></span>
          </button>

        </div>
      </div>

      <!-- Drawer mobile -->
      <transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div v-if="menuAberto" class="md:hidden border-t border-gray-800 bg-[#0a0a0f]">
          <nav class="px-4 py-4 flex flex-col gap-1">

            <router-link
              to="/receitas"
              @click="fecharMenu"
              class="text-gray-300 hover:text-cyan-400 font-medium py-3 px-3 rounded-lg hover:bg-white/5 transition-colors"
            >
              Receitas
            </router-link>
            <router-link
              to="/planos"
              @click="fecharMenu"
              class="text-gray-300 hover:text-cyan-400 font-medium py-3 px-3 rounded-lg hover:bg-white/5 transition-colors"
            >
              Planos
            </router-link>

            <template v-if="authStore.isAuthenticated">
              <div class="border-t border-gray-800 my-2"></div>
              <router-link
                to="/minha-biblioteca"
                @click="fecharMenu"
                class="text-gray-300 hover:text-cyan-400 font-medium py-3 px-3 rounded-lg hover:bg-white/5 transition-colors"
              >
                Minha Biblioteca
              </router-link>
              <router-link
                to="/minha-conta"
                @click="fecharMenu"
                class="text-gray-300 hover:text-cyan-400 font-medium py-3 px-3 rounded-lg hover:bg-white/5 transition-colors"
              >
                Minha Conta
              </router-link>
              <router-link
                v-if="authStore.isAdmin"
                to="/admin"
                @click="fecharMenu"
                class="text-cyan-400 hover:text-cyan-300 font-medium py-3 px-3 rounded-lg hover:bg-white/5 transition-colors"
              >
                Administracao
              </router-link>
              <div class="border-t border-gray-800 my-2"></div>
              <button
                @click="authStore.logout(); fecharMenu()"
                class="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
              >
                Sair
              </button>
            </template>

            <template v-else>
              <div class="border-t border-gray-800 my-2"></div>
              <a
                href="/api/auth/google"
                class="block w-full text-center bg-gradient-to-r from-cyan-400 to-blue-600 text-white py-3 rounded-lg hover:opacity-90 transition-opacity font-medium text-sm"
              >
                Entrar com Google
              </a>
            </template>

          </nav>
        </div>
      </transition>
    </header>

    <!-- Overlay fecha o menu ao clicar fora -->
    <div
      v-if="menuAberto"
      class="fixed inset-0 z-40 md:hidden"
      @click="fecharMenu"
    ></div>

    <main class="flex-1">
      <router-view />
    </main>

    <footer class="bg-[#0a0a0f] border-t border-gray-800">
      <div class="max-w-7xl mx-auto px-4 py-6 text-center text-gray-400 text-sm">
        &copy; 2026 Visil Receitas. Todos os direitos reservados.
      </div>
    </footer>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore  = useAuthStore()
const menuAberto = ref(false)

function fecharMenu() {
  menuAberto.value = false
}
</script>
