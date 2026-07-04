import type { FastifyInstance } from 'fastify'
import { categoriasService } from './categorias.service'

export async function categoriasRoutes(app: FastifyInstance) {
  app.get('/categorias', async (_request, reply) => {
    const categorias = await categoriasService.listar()
    return reply.send({ categorias })
  })
}