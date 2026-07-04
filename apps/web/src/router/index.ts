import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('@/layouts/DefaultLayout.vue'),
      children: [
        { path: '',                name: 'home',       component: () => import('@/pages/HomePage.vue') },
        { path: 'receitas',        name: 'receitas',   component: () => import('@/pages/ReceitasPage.vue') },
        { path: 'receitas/:slug',  name: 'receita',    component: () => import('@/pages/ReceitaPage.vue') },
        { path: 'planos',          name: 'planos',     component: () => import('@/pages/PlanosPage.vue') },
        { path: 'convite/:codigo', name: 'convite',    component: () => import('@/pages/ConvitePage.vue') },
        {
          path: 'checkout',
          name: 'checkout',
          component: () => import('@/pages/CheckoutPage.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'minha-biblioteca',
          name: 'biblioteca',
          component: () => import('@/pages/BibliotecaPage.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'minha-conta',
          name: 'minha-conta',
          component: () => import('@/pages/MinhaContaPage.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'contribuir',
          name: 'contribuir',
          component: () => import('@/pages/ContribuirPage.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'admin',
          name: 'admin',
          component: () => import('@/pages/AdminPage.vue'),
          meta: { requiresAdmin: true },
        },
      ],
    },
    {
      path: '/auth/callback',
      name: 'auth-callback',
      component: () => import('@/pages/auth/CallbackPage.vue'),
    },
  ],
})

router.beforeEach(async (to) => {
  const authStore = useAuthStore()

  if (authStore.token && !authStore.user) {
    await authStore.fetchUser()
  }

  if (to.meta.requiresAdmin && !authStore.isAdmin) {
    return { name: 'home' }
  }

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'home' }
  }
})

export default router
