import type { FastifyInstance } from 'fastify'
import { pedidosService } from './pedidos.service'
import type { PlanKey } from './pedidos.service'

export async function pedidosRoutes(app: FastifyInstance) {

  // POST /pedidos — criar pedido
  app.post('/pedidos', {
    preHandler: [app.authenticate],
  }, async (request, reply) => {
    const { tipo } = request.body as { tipo: PlanKey }
    const userId   = request.user.sub
    if (!tipo) return reply.status(400).send({ error: 'Tipo de plano e obrigatorio.' })
    try {
      const order = await pedidosService.criar(userId, tipo)
      return reply.status(201).send({ pedido: order })
    } catch (e: any) {
      return reply.status(400).send({ error: e.message })
    }
  })

  // POST /pedidos/:id/pix — gerar QR Code Pix
  app.post('/pedidos/:id/pix', {
    preHandler: [app.authenticate],
  }, async (request, reply) => {
    const { id } = request.params as { id: string }
    const userId  = request.user.sub
    try {
      const pix = await pedidosService.gerarPix(id, userId)
      return reply.send(pix)
    } catch (e: any) {
      return reply.status(400).send({ error: e.message })
    }
  })

  // POST /pedidos/:id/cartao — pagar com cartao (token do MP Brick)
  app.post('/pedidos/:id/cartao', {
    preHandler: [app.authenticate],
  }, async (request, reply) => {
    const { id } = request.params as { id: string }
    const userId  = request.user.sub
    const body    = request.body as {
      token: string
      paymentMethodId: string
      installments: number
      issuerId?: string
    }
    try {
      const result = await pedidosService.pagarCartao(id, userId, body)
      return reply.send(result)
    } catch (e: any) {
      return reply.status(400).send({ error: e.message })
    }
  })

  // GET /pedidos/:id — checar status
  app.get('/pedidos/:id', {
    preHandler: [app.authenticate],
  }, async (request, reply) => {
    const { id } = request.params as { id: string }
    const userId  = request.user.sub
    try {
      const status = await pedidosService.buscarStatus(id, userId)
      return reply.send(status)
    } catch (e: any) {
      return reply.status(400).send({ error: e.message })
    }
  })

  // POST /pedidos/:id/simular-pagamento — apenas em desenvolvimento (Pix)
  app.post('/pedidos/:id/simular-pagamento', {
    preHandler: [app.authenticate],
  }, async (request, reply) => {
    const { id } = request.params as { id: string }
    const userId  = request.user.sub
    try {
      const result = await pedidosService.simularPagamento(id, userId)
      return reply.send(result)
    } catch (e: any) {
      return reply.status(400).send({ error: e.message })
    }
  })
}
