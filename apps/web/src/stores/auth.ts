import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

interface User {
  id: string
  nome: string
  email: string
  role: 'ADMIN' | 'USER'
  status: 'PENDING' | 'ACTIVE' | 'BLOCKED'
  creditosSaldo: number
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const user = ref<User | null>(null)

  const isAuthenticated = computed(() => !!token.value)
  const isActive = computed(() => user.value?.status === 'ACTIVE')
  const isAdmin = computed(() => user.value?.role === 'ADMIN')

  function setToken(newToken: string) {
    token.value = newToken
    localStorage.setItem('token', newToken)
    axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('token')
    delete axios.defaults.headers.common['Authorization']
  }

async function fetchUser() {
  if (!token.value) return
  try {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
    const { data } = await axios.get('/api/auth/me')
    user.value = data.user
  } catch (error: any) {
    if (error.response?.status === 401) {
      logout()
    }
    // 403 = PENDING ou BLOCKED, mantém o token mas não carrega o usuário ainda
  }
}

  return { token, user, isAuthenticated, isActive, isAdmin, setToken, logout, fetchUser }
})