import type { FastifyInstance } from 'fastify'
import { bibliotecaService } from './biblioteca.service'

export async function bibliotecaRoutes(app: FastifyInstance) {
  // GET /biblioteca — receitas desbloqueadas do usuário logado
  app.get('/biblioteca', {
    preHandler: [app.authenticatePending],
  }, async (request, reply) => {
    const userId = request.user.sub
    const resultado = await bibliotecaService.listar(userId)
    return reply.send(resultado)
  })
}
