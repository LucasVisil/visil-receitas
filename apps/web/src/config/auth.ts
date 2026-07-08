// URL base da API — em dev usa o proxy do Vite (/api), em prod vai direto ao Railway
// Isso garante que o OAuth funciona em producao sem depender do proxy do Netlify

const isDev = import.meta.env.DEV

// Em producao, auth vai direto ao Railway para evitar problemas de redirect com o Netlify
export const API_URL = isDev
  ? ''  // usa o proxy do Vite: /api/... → localhost:3333
  : 'https://visil-receitas-production.up.railway.app'

// URL de login do Google — em producao vai direto ao Railway
export const GOOGLE_AUTH_URL = isDev
  ? '/api/auth/google'
  : 'https://visil-receitas-production.up.railway.app/auth/google'
