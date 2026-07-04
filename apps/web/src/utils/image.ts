/**
 * Corrige URLs de imagem geradas pelo backend em dev.
 * Em dev, as fotos são salvas como http://localhost:3333/uploads/...
 * O celular não consegue acessar localhost do PC, então reescrevemos
 * para /uploads/... que passa pelo proxy do Vite e funciona na rede local.
 * Em produção (Railway), a URL já será absoluta e correta — não muda nada.
 */
export function fixImageUrl(url: string | null | undefined): string {
  if (!url) return ''
  return url.replace(/^https?:\/\/localhost:\d+/, '')
}
