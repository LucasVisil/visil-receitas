import type { FastifyInstance } from 'fastify'
import { convitesService } from './convites.service'

export async function convitesRoutes(app: FastifyInstance) {

  // GET /convites/info/:codigo — info publica do convite (sem autenticacao)
  app.get('/convites/info/:codigo', async (request, reply) => {
    const { codigo } = request.params as { codigo: string }
    const info = await convitesService.buscarPorCodigo(codigo)
    if (!info) {
      return reply.status(404).send({ error: 'Convite invalido ou ja utilizado.' })
    }
    return reply.send({ convite: info })
  })

  // POST /convites — gera novo convite
  app.post('/convites', {
    preHandler: [app.authenticate],
  }, async (request, reply) => {
    const userId  = request.user.sub
    const convite = await convitesService.gerar(userId)
    return reply.status(201).send({ convite })
  })

  // GET /convites — lista convites do usuario logado
  app.get('/convites', {
    preHandler: [app.authenticate],
  }, async (request, reply) => {
    const userId = request.user.sub
    const data   = await convitesService.listar(userId)
    return reply.send(data)
  })

  // POST /convites/:codigo/aceitar — aceita convite (usuario ja logado, pode ser PENDING)
  app.post('/convites/:codigo/aceitar', {
    preHandler: [app.authenticatePending],
  }, async (request, reply) => {
    const { codigo } = request.params as { codigo: string }
    const userId      = request.user.sub
    try {
      const resultado = await convitesService.aceitar(codigo, userId)
      return reply.send(resultado)
    } catch (e: any) {
      return reply.status(400).send({ error: e.message })
    }
  })
}
