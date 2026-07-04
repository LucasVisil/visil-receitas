import type { FastifyInstance } from 'fastify'
import { receitasService } from './receitas.service'
import { pdfService }      from '../pdf/pdf.service'

export async function receitasRoutes(app: FastifyInstance) {

  // GET /receitas — listagem publica com filtros
  app.get('/receitas', async (request, reply) => {
    const { page, limit, categoria, busca, dificuldade } = request.query as Record<string, string>
    const resultado = await receitasService.listar({
      page:  page  ? parseInt(page)  : 1,
      limit: limit ? parseInt(limit) : 12,
      categoria,
      busca,
      dificuldade,
    })
    return reply.send(resultado)
  })

  // GET /receitas/:slug — detalhe (ingredients sempre visiveis, steps bloqueados sem acesso)
  app.get('/receitas/:slug', async (request, reply) => {
    const { slug } = request.params as { slug: string }

    let userId: string | undefined
    try {
      await request.jwtVerify()
      userId = request.user.sub
    } catch {}

    const resultado = await receitasService.buscarPorSlug(slug, userId)
    if (!resultado) return reply.status(404).send({ error: 'Receita nao encontrada.' })
    return reply.send(resultado)
  })

  // POST /receitas/:id/escolher-gratis — escolhe como uma das 5 gratis
  app.post('/receitas/:id/escolher-gratis', {
    preHandler: [app.authenticatePending],
  }, async (request, reply) => {
    const { id } = request.params as { id: string }
    const userId  = request.user.sub
    try {
      const resultado = await receitasService.escolherGratis(userId, id)
      return reply.send(resultado)
    } catch (e: any) {
      return reply.status(400).send({ error: e.message })
    }
  })

  // POST /receitas/:id/desbloquear — usa 1 credito para desbloquear permanentemente
  app.post('/receitas/:id/desbloquear', {
    preHandler: [app.authenticate],
  }, async (request, reply) => {
    const { id } = request.params as { id: string }
    const userId  = request.user.sub
    try {
      const resultado = await receitasService.desbloquearComCredito(userId, id)
      return reply.send(resultado)
    } catch (e: any) {
      return reply.status(400).send({ error: e.message })
    }
  })

  // GET /receitas/:id/pdf — gera e baixa o PDF da receita com marca dagua
  app.get('/receitas/:id/pdf', {
    preHandler: [app.authenticate],
  }, async (request, reply) => {
    const { id } = request.params as { id: string }
    const userId  = request.user.sub

    try {
      const { receita, usuario } = await receitasService.buscarParaPdf(userId, id)
      const pdfBuffer = await pdfService.gerar(receita, usuario)

      const nomeArquivo = receita.slug
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9-]/g, '')

      reply.header('Content-Type', 'application/pdf')
      reply.header('Content-Disposition', `attachment; filename="${nomeArquivo}.pdf"`)
      return reply.send(pdfBuffer)
    } catch (e: any) {
      if (e.message.includes('acesso')) {
        return reply.status(403).send({ error: e.message })
      }
      return reply.status(404).send({ error: e.message })
    }
  })

  // POST /receitas — criar receita (somente admin)
  app.post('/receitas', {
    preHandler: [app.authenticateAdmin],
  }, async (request, reply) => {
    const body    = request.body as any
    const receita = await receitasService.criarReceita(body)
    return reply.status(201).send({ receita })
  })
}
