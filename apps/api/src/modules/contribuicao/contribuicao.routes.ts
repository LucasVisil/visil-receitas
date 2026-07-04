import type { FastifyInstance } from 'fastify'
import { contribuicaoService } from './contribuicao.service'

export async function contribuicaoRoutes(app: FastifyInstance) {

  // POST /receitas/contribuir — envia nova receita
  app.post('/receitas/contribuir', {
    preHandler: [app.authenticate],
  }, async (request, reply) => {
    const userId = request.user.sub
    const body   = request.body as any

    try {
      const resultado = await contribuicaoService.submeter(userId, body)

      if (!resultado.aprovada) {
        return reply.status(422).send({
          error:  'FILTRO_FALHOU',
          motivos: resultado.erros,
        })
      }

      return reply.status(201).send({
        receita:     resultado.receita,
        creditoGanho:resultado.creditoGanho,
        message:     `Receita aprovada e publicada! Voce ganhou ${resultado.creditoGanho} credito.`,
      })
    } catch (e: any) {
      app.log.error(e)
      return reply.status(500).send({ error: 'Erro ao processar receita.' })
    }
  })

  // GET /receitas/minhas — receitas enviadas pelo usuario logado
  app.get('/receitas/minhas', {
    preHandler: [app.authenticate],
  }, async (request, reply) => {
    const userId  = request.user.sub
    const receitas = await contribuicaoService.minhasReceitas(userId)
    return reply.send({ receitas })
  })
}
