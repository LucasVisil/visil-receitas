import type { FastifyInstance } from 'fastify'
import { usuarioService } from './usuario.service'

export async function usuarioRoutes(app: FastifyInstance) {

  // GET /usuario/perfil — perfil completo com stats
  app.get('/usuario/perfil', {
    preHandler: [app.authenticate],
  }, async (request, reply) => {
    const userId = request.user.sub
    try {
      const perfil = await usuarioService.perfil(userId)
      return reply.send({ perfil })
    } catch (e: any) {
      return reply.status(404).send({ error: e.message })
    }
  })

  // GET /usuario/creditos — saldo e historico de transacoes
  app.get('/usuario/creditos', {
    preHandler: [app.authenticate],
  }, async (request, reply) => {
    const userId = request.user.sub
    const data   = await usuarioService.historicoCreditos(userId)
    return reply.send(data)
  })
}
