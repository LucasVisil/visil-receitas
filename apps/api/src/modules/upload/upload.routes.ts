import type { FastifyInstance } from 'fastify'
import { salvarImagemReceita } from '../../infra/storage/upload'
import { prisma } from '../../infra/db/prisma'

export async function uploadRoutes(app: FastifyInstance) {
  // Upload de imagem de receita (admin)
  app.post('/upload/receita/:id', {
    preHandler: [app.authenticateAdmin],
  }, async (request, reply) => {
    const { id } = request.params as { id: string }

    const data = await request.file()
    if (!data) {
      return reply.status(400).send({ error: 'Nenhum arquivo enviado.' })
    }

    const tipos = ['image/jpeg', 'image/png', 'image/webp']
    if (!tipos.includes(data.mimetype)) {
      return reply.status(400).send({ error: 'Formato inválido. Use JPG, PNG ou WebP.' })
    }

    const url = await salvarImagemReceita(data)

    await prisma.recipe.update({
      where: { id },
      data: { fotoUrl: `http://localhost:3333${url}` },
    })

    return reply.send({ url: `http://localhost:3333${url}` })
  })
}