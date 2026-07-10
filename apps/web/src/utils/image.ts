const RAILWAY_URL = 'https://visil-receitas-production.up.railway.app'
const isProd = typeof window !== 'undefined' && !window.location.hostname.includes('localhost')

/**
 * Corrige URLs de imagem para funcionar em todos os ambientes:
 * - Dev desktop: /uploads/... → proxy Vite → localhost:3333
 * - Dev mobile: http://localhost:3333/uploads/... → /uploads/... → proxy Vite
 * - Producao: /uploads/... → https://railway.app/uploads/... (Railway serve os arquivos)
 */
export function fixImageUrl(url: string | null | undefined): string {
  if (!url) return ''

  // Remove prefixo localhost (acesso mobile em dev)
  url = url.replace(/^https?:\/\/localhost:\d+/, '')

  // Em producao, uploads vem direto do Railway (Netlify nao serve esses arquivos)
  if (isProd && url.startsWith('/uploads/')) {
    return RAILWAY_URL + url
  }

  return url
}