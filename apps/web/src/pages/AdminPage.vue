<template>
  <div class="max-w-6xl mx-auto px-4 py-8">

    <!-- Header -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-800">Painel Admin</h1>
        <p class="text-gray-500 text-sm mt-1">Visil Receitas — gestao interna</p>
      </div>
      <div class="flex gap-2 flex-wrap justify-end">
        <button
          v-for="t in tabs" :key="t.key"
          @click="abaAtiva = t.key"
          class="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          :class="abaAtiva === t.key
            ? 'bg-red-600 text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
        >
          {{ t.label }}
          <span
            v-if="t.key === 'receitas' && dash.receitasPendentes > 0"
            class="ml-1 bg-yellow-400 text-yellow-900 text-xs rounded-full px-1.5 py-0.5"
          >
            {{ dash.receitasPendentes }}
          </span>
        </button>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="flex justify-center py-16">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-red-600"></div>
    </div>

    <!-- Acesso negado -->
    <div v-else-if="!isAdmin" class="text-center py-16">
      <div class="text-5xl mb-4">X</div>
      <h2 class="text-xl font-bold text-gray-800 mb-2">Acesso negado</h2>
      <router-link to="/" class="text-red-600 hover:underline">Voltar para o inicio</router-link>
    </div>

    <template v-else>

      <!-- ===== ABA DASHBOARD ===== -->
      <div v-if="abaAtiva === 'dashboard'">
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          <div class="bg-white border rounded-xl p-4 text-center">
            <p class="text-2xl font-bold text-gray-800">{{ dash.totalUsuarios }}</p>
            <p class="text-xs text-gray-500 mt-1">Usuarios</p>
          </div>
          <div class="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center">
            <p class="text-2xl font-bold text-yellow-700">{{ dash.usuariosPendentes }}</p>
            <p class="text-xs text-yellow-600 mt-1">Pendentes</p>
          </div>
          <div class="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
            <p class="text-2xl font-bold text-green-700">{{ dash.usuariosAtivos }}</p>
            <p class="text-xs text-green-600 mt-1">Ativos</p>
          </div>
          <div class="bg-white border rounded-xl p-4 text-center">
            <p class="text-2xl font-bold text-gray-800">{{ dash.totalReceitas }}</p>
            <p class="text-xs text-gray-500 mt-1">Receitas</p>
          </div>
          <div class="bg-white border rounded-xl p-4 text-center">
            <p class="text-2xl font-bold text-gray-800">{{ dash.totalPedidos }}</p>
            <p class="text-xs text-gray-500 mt-1">Pedidos</p>
          </div>
          <div class="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
            <p class="text-2xl font-bold text-blue-700">{{ dash.pedidosPagos }}</p>
            <p class="text-xs text-blue-600 mt-1">Pagos</p>
          </div>
          <div class="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center">
            <p class="text-2xl font-bold text-purple-700">R$ {{ dash.receitaTotal?.toFixed(2).replace('.', ',') }}</p>
            <p class="text-xs text-purple-600 mt-1">Faturamento</p>
          </div>
        </div>

        <!-- Ultimos pedidos -->
        <div class="bg-white border rounded-xl p-6">
          <h2 class="text-lg font-bold text-gray-800 mb-4">Ultimos pedidos pagos</h2>
          <div v-if="!dash.ultimosPedidos?.length" class="text-gray-400 text-sm text-center py-4">
            Nenhum pedido pago ainda.
          </div>
          <div v-else class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead>
                <tr class="text-left text-gray-500 border-b">
                  <th class="pb-2 font-medium">Usuario</th>
                  <th class="pb-2 font-medium">Plano</th>
                  <th class="pb-2 font-medium">Valor</th>
                  <th class="pb-2 font-medium">Data</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="p in dash.ultimosPedidos" :key="p.id" class="border-b last:border-0">
                  <td class="py-2">
                    <p class="font-medium text-gray-800">{{ p.user?.nome }}</p>
                    <p class="text-xs text-gray-400">{{ p.user?.email }}</p>
                  </td>
                  <td class="py-2">{{ planoLabel(p.tipo) }}</td>
                  <td class="py-2 font-medium text-green-600">R$ {{ Number(p.valor).toFixed(2).replace('.', ',') }}</td>
                  <td class="py-2 text-gray-400">{{ formatarData(p.createdAt) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- ===== ABA RECEITAS ===== -->
      <div v-if="abaAtiva === 'receitas'">
        <div class="flex gap-2 mb-4 flex-wrap">
          <button
            v-for="f in filtrosReceita" :key="f.value"
            @click="filtroReceita = f.value; carregarReceitas()"
            class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
            :class="filtroReceita === f.value
              ? 'bg-gray-800 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
          >
            {{ f.label }}
          </button>
        </div>

        <div class="bg-white border rounded-xl overflow-hidden">
          <div v-if="loadingReceitas" class="flex justify-center py-8">
            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-red-600"></div>
          </div>
          <div v-else-if="receitas.length === 0" class="text-center py-8 text-gray-400 text-sm">
            Nenhuma receita encontrada.
          </div>
          <div v-else class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead class="bg-gray-50">
                <tr class="text-left text-gray-500">
                  <th class="px-4 py-3 font-medium">Receita</th>
                  <th class="px-4 py-3 font-medium">Categoria</th>
                  <th class="px-4 py-3 font-medium">Autor</th>
                  <th class="px-4 py-3 font-medium">Status</th>
                  <th class="px-4 py-3 font-medium">Acessos</th>
                  <th class="px-4 py-3 font-medium">Data</th>
                  <th class="px-4 py-3 font-medium">Acoes</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="r in receitas" :key="r.id" class="border-t hover:bg-gray-50">
                  <td class="px-4 py-3 max-w-xs">
                    <p class="font-medium text-gray-800 truncate">{{ r.nome }}</p>
                    <p v-if="r.motivoReprovacao" class="text-xs text-red-500 mt-0.5 truncate">
                      {{ r.motivoReprovacao }}
                    </p>
                  </td>
                  <td class="px-4 py-3 text-gray-500 text-xs">{{ r.category?.nome }}</td>
                  <td class="px-4 py-3">
                    <p class="text-gray-700 text-xs">{{ r.user?.nome }}</p>
                    <p class="text-gray-400 text-xs">{{ r.user?.email }}</p>
                  </td>
                  <td class="px-4 py-3">
                    <span
                      class="text-xs px-2 py-0.5 rounded-full font-medium"
                      :class="{
                        'bg-green-100 text-green-700':   r.status === 'APROVADA',
                        'bg-yellow-100 text-yellow-700': r.status === 'PENDENTE',
                        'bg-red-100 text-red-700':       r.status === 'REPROVADA',
                        'bg-blue-100 text-blue-700':     r.status === 'EM_PROMOCAO',
                      }"
                    >
                      {{ r.status }}
                    </span>
                  </td>
                  <td class="px-4 py-3 text-gray-600">{{ r.totalAcessos }}</td>
                  <td class="px-4 py-3 text-gray-400 text-xs">{{ formatarData(r.createdAt) }}</td>
                  <td class="px-4 py-3">
                    <div class="flex gap-1 flex-wrap">
                      <button
                        v-if="r.status !== 'APROVADA'"
                        @click="atualizarStatusReceita(r.id, 'APROVADA')"
                        class="text-xs px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                      >
                        Aprovar
                      </button>
                      <button
                        v-if="r.status !== 'REPROVADA'"
                        @click="reprovarReceita(r.id)"
                        class="text-xs px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                      >
                        Reprovar
                      </button>
                      <button
                        v-if="r.status !== 'EM_PROMOCAO'"
                        @click="atualizarStatusReceita(r.id, 'EM_PROMOCAO')"
                        class="text-xs px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                      >
                        Promocao
                      </button>
                      <button
                        v-if="r.status !== 'PENDENTE'"
                        @click="atualizarStatusReceita(r.id, 'PENDENTE')"
                        class="text-xs px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors"
                      >
                        Pendente
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Paginacao receitas -->
          <div v-if="totalPaginasReceitas > 1" class="flex justify-center gap-2 p-4 border-t">
            <button
              v-for="p in totalPaginasReceitas" :key="p"
              @click="paginaReceitas = p; carregarReceitas()"
              class="w-8 h-8 rounded text-sm font-medium transition-colors"
              :class="paginaReceitas === p ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
            >
              {{ p }}
            </button>
          </div>
        </div>
      </div>

      <!-- ===== ABA USUARIOS ===== -->
      <div v-if="abaAtiva === 'usuarios'">
        <div class="flex gap-2 mb-4 flex-wrap">
          <button
            v-for="f in filtrosStatus" :key="f.value"
            @click="filtroUsuario = f.value; carregarUsuarios()"
            class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
            :class="filtroUsuario === f.value
              ? 'bg-gray-800 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
          >
            {{ f.label }}
          </button>
        </div>

        <div class="bg-white border rounded-xl overflow-hidden">
          <div v-if="loadingUsuarios" class="flex justify-center py-8">
            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-red-600"></div>
          </div>
          <div v-else-if="usuarios.length === 0" class="text-center py-8 text-gray-400 text-sm">
            Nenhum usuario encontrado.
          </div>
          <div v-else class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead class="bg-gray-50">
                <tr class="text-left text-gray-500">
                  <th class="px-4 py-3 font-medium">Usuario</th>
                  <th class="px-4 py-3 font-medium">Role</th>
                  <th class="px-4 py-3 font-medium">Status</th>
                  <th class="px-4 py-3 font-medium">Receitas</th>
                  <th class="px-4 py-3 font-medium">Pedidos</th>
                  <th class="px-4 py-3 font-medium">Cadastro</th>
                  <th class="px-4 py-3 font-medium">Acoes</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="u in usuarios" :key="u.id" class="border-t hover:bg-gray-50">
                  <td class="px-4 py-3">
                    <p class="font-medium text-gray-800">{{ u.nome }}</p>
                    <p class="text-xs text-gray-400">{{ u.email }}</p>
                  </td>
                  <td class="px-4 py-3">
                    <span
                      class="text-xs px-2 py-0.5 rounded-full font-medium"
                      :class="u.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'"
                    >
                      {{ u.role }}
                    </span>
                  </td>
                  <td class="px-4 py-3">
                    <span
                      class="text-xs px-2 py-0.5 rounded-full font-medium"
                      :class="{
                        'bg-green-100 text-green-700':   u.status === 'ACTIVE',
                        'bg-yellow-100 text-yellow-700': u.status === 'PENDING',
                        'bg-red-100 text-red-700':       u.status === 'BLOCKED',
                      }"
                    >
                      {{ u.status }}
                    </span>
                  </td>
                  <td class="px-4 py-3 text-gray-600">{{ u._count?.userRecipeAccess ?? 0 }}</td>
                  <td class="px-4 py-3 text-gray-600">{{ u._count?.orders ?? 0 }}</td>
                  <td class="px-4 py-3 text-gray-400 text-xs">{{ formatarData(u.createdAt) }}</td>
                  <td class="px-4 py-3">
                    <div class="flex gap-1 flex-wrap">
                      <button
                        v-if="u.status !== 'ACTIVE'"
                        @click="atualizarStatus(u.id, 'ACTIVE')"
                        class="text-xs px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                      >
                        Ativar
                      </button>
                      <button
                        v-if="u.status !== 'BLOCKED'"
                        @click="atualizarStatus(u.id, 'BLOCKED')"
                        class="text-xs px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                      >
                        Bloquear
                      </button>
                      <button
                        v-if="u.status !== 'PENDING'"
                        @click="atualizarStatus(u.id, 'PENDING')"
                        class="text-xs px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors"
                      >
                        Pendente
                      </button>
                      <button
                        v-if="u.role !== 'ADMIN'"
                        @click="atualizarRole(u.id, 'ADMIN')"
                        class="text-xs px-2 py-1 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors"
                      >
                        Admin
                      </button>
                      <button
                        v-if="u.role !== 'USER'"
                        @click="atualizarRole(u.id, 'USER')"
                        class="text-xs px-2 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
                      >
                        User
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Paginacao usuarios -->
          <div v-if="totalPaginasUsuarios > 1" class="flex justify-center gap-2 p-4 border-t">
            <button
              v-for="p in totalPaginasUsuarios" :key="p"
              @click="paginaUsuarios = p; carregarUsuarios()"
              class="w-8 h-8 rounded text-sm font-medium transition-colors"
              :class="paginaUsuarios === p ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
            >
              {{ p }}
            </button>
          </div>
        </div>
      </div>

      <!-- ===== ABA PEDIDOS ===== -->
      <div v-if="abaAtiva === 'pedidos'">
        <div class="flex gap-2 mb-4 flex-wrap">
          <button
            v-for="f in filtrosPedido" :key="f.value"
            @click="filtroPedido = f.value; carregarPedidos()"
            class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
            :class="filtroPedido === f.value
              ? 'bg-gray-800 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
          >
            {{ f.label }}
          </button>
        </div>

        <div class="bg-white border rounded-xl overflow-hidden">
          <div v-if="loadingPedidos" class="flex justify-center py-8">
            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-red-600"></div>
          </div>
          <div v-else-if="pedidos.length === 0" class="text-center py-8 text-gray-400 text-sm">
            Nenhum pedido encontrado.
          </div>
          <div v-else class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead class="bg-gray-50">
                <tr class="text-left text-gray-500">
                  <th class="px-4 py-3 font-medium">Usuario</th>
                  <th class="px-4 py-3 font-medium">Plano</th>
                  <th class="px-4 py-3 font-medium">Valor</th>
                  <th class="px-4 py-3 font-medium">Status</th>
                  <th class="px-4 py-3 font-medium">Pagamento</th>
                  <th class="px-4 py-3 font-medium">Data</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="p in pedidos" :key="p.id" class="border-t hover:bg-gray-50">
                  <td class="px-4 py-3">
                    <p class="font-medium text-gray-800">{{ p.user?.nome }}</p>
                    <p class="text-xs text-gray-400">{{ p.user?.email }}</p>
                  </td>
                  <td class="px-4 py-3 text-gray-700">{{ planoLabel(p.tipo) }}</td>
                  <td class="px-4 py-3 font-medium text-gray-800">
                    R$ {{ Number(p.valor).toFixed(2).replace('.', ',') }}
                  </td>
                  <td class="px-4 py-3">
                    <span
                      class="text-xs px-2 py-0.5 rounded-full font-medium"
                      :class="{
                        'bg-green-100 text-green-700':   p.status === 'PAGO',
                        'bg-yellow-100 text-yellow-700': p.status === 'PENDENTE',
                        'bg-red-100 text-red-700':       p.status === 'EXPIRADO' || p.status === 'ESTORNADO',
                      }"
                    >
                      {{ p.status }}
                    </span>
                  </td>
                  <td class="px-4 py-3 text-xs text-gray-500">
                    {{ p.payments?.[0]?.metodo ?? '—' }}
                  </td>
                  <td class="px-4 py-3 text-gray-400 text-xs">{{ formatarData(p.createdAt) }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Paginacao pedidos -->
          <div v-if="totalPaginasPedidos > 1" class="flex justify-center gap-2 p-4 border-t">
            <button
              v-for="p in totalPaginasPedidos" :key="p"
              @click="paginaPedidos = p; carregarPedidos()"
              class="w-8 h-8 rounded text-sm font-medium transition-colors"
              :class="paginaPedidos === p ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
            >
              {{ p }}
            </button>
          </div>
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
const isAdmin   = computed(() => authStore.isAdmin)

const loading  = ref(true)
const abaAtiva = ref('dashboard')

const tabs = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'receitas',  label: 'Receitas'  },
  { key: 'usuarios',  label: 'Usuarios'  },
  { key: 'pedidos',   label: 'Pedidos'   },
]

// Dashboard
const dash = ref<any>({})

// Receitas
const receitas             = ref<any[]>([])
const loadingReceitas      = ref(false)
const filtroReceita        = ref('')
const paginaReceitas       = ref(1)
const totalPaginasReceitas = ref(1)

const filtrosReceita = [
  { label: 'Todas',       value: ''            },
  { label: 'Pendentes',   value: 'PENDENTE'    },
  { label: 'Aprovadas',   value: 'APROVADA'    },
  { label: 'Reprovadas',  value: 'REPROVADA'   },
  { label: 'Em Promocao', value: 'EM_PROMOCAO' },
]

// Usuarios
const usuarios             = ref<any[]>([])
const loadingUsuarios      = ref(false)
const filtroUsuario        = ref('')
const paginaUsuarios       = ref(1)
const totalPaginasUsuarios = ref(1)

const filtrosStatus = [
  { label: 'Todos',      value: ''        },
  { label: 'Pendentes',  value: 'PENDING' },
  { label: 'Ativos',     value: 'ACTIVE'  },
  { label: 'Bloqueados', value: 'BLOCKED' },
]

// Pedidos
const pedidos             = ref<any[]>([])
const loadingPedidos      = ref(false)
const filtroPedido        = ref('')
const paginaPedidos       = ref(1)
const totalPaginasPedidos = ref(1)

const filtrosPedido = [
  { label: 'Todos',     value: ''         },
  { label: 'Pagos',     value: 'PAGO'     },
  { label: 'Pendentes', value: 'PENDENTE' },
  { label: 'Expirados', value: 'EXPIRADO' },
]

function planoLabel(tipo: string) {
  return ({
    AVULSO:         'Avulso',
    PACOTE_PRATICO: 'Pratico',
    PACOTE_PREMIUM: 'Premium',
    ASSINATURA:     'Chef Total',
  } as Record<string, string>)[tipo] ?? tipo
}

function formatarData(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  })
}

async function carregarDashboard() {
  const { data } = await axios.get('/api/admin/dashboard')
  dash.value = data
}

async function carregarReceitas() {
  loadingReceitas.value = true
  try {
    const params: Record<string, any> = { page: paginaReceitas.value }
    if (filtroReceita.value) params.status = filtroReceita.value
    const { data } = await axios.get('/api/admin/receitas', { params })
    receitas.value             = data.receitas
    totalPaginasReceitas.value = data.totalPages
  } finally {
    loadingReceitas.value = false
  }
}

async function atualizarStatusReceita(recipeId: string, status: string, motivo?: string) {
  try {
    await axios.put(`/api/admin/receitas/${recipeId}/status`, { status, motivo })
    await Promise.all([carregarDashboard(), carregarReceitas()])
  } catch (e: any) {
    alert(e.response?.data?.error ?? 'Erro ao atualizar receita.')
  }
}

async function reprovarReceita(recipeId: string) {
  const motivo = prompt('Informe o motivo da reprovacao:')
  if (!motivo || !motivo.trim()) return
  await atualizarStatusReceita(recipeId, 'REPROVADA', motivo.trim())
}

async function carregarUsuarios() {
  loadingUsuarios.value = true
  try {
    const params: Record<string, any> = { page: paginaUsuarios.value }
    if (filtroUsuario.value) params.status = filtroUsuario.value
    const { data } = await axios.get('/api/admin/usuarios', { params })
    usuarios.value             = data.usuarios
    totalPaginasUsuarios.value = data.totalPages
  } finally {
    loadingUsuarios.value = false
  }
}

async function carregarPedidos() {
  loadingPedidos.value = true
  try {
    const params: Record<string, any> = { page: paginaPedidos.value }
    if (filtroPedido.value) params.status = filtroPedido.value
    const { data } = await axios.get('/api/admin/pedidos', { params })
    pedidos.value             = data.pedidos
    totalPaginasPedidos.value = data.totalPages
  } finally {
    loadingPedidos.value = false
  }
}

async function atualizarStatus(userId: string, status: string) {
  try {
    await axios.put(`/api/admin/usuarios/${userId}/status`, { status })
    await carregarUsuarios()
  } catch (e: any) {
    alert(e.response?.data?.error ?? 'Erro ao atualizar status.')
  }
}

async function atualizarRole(userId: string, role: string) {
  try {
    await axios.put(`/api/admin/usuarios/${userId}/role`, { role })
    await carregarUsuarios()
  } catch (e: any) {
    alert(e.response?.data?.error ?? 'Erro ao atualizar role.')
  }
}

onMounted(async () => {
  if (!authStore.user) {
    await authStore.fetchUser()
  }

  if (!authStore.isAdmin) {
    loading.value = false
    return
  }

  try {
    await Promise.all([
      carregarDashboard(),
      carregarReceitas(),
      carregarUsuarios(),
      carregarPedidos(),
    ])
  } finally {
    loading.value = false
  }
})
</script>
