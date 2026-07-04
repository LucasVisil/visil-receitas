import type { FastifyInstance } from 'fastify'
import { pedidosService } from '../pedidos/pedidos.service'

export async function webhooksRoutes(app: FastifyInstance) {

  // POST /webhooks/mercadopago
  // Mercado Pago notifica aqui quando um pagamento muda de status.
  // Em desenvolvimento (localhost) este endpoint não é atingido pelo MP —
  // o frontend usa polling (GET /pedidos/:id) como alternativa.
  app.post('/webhooks/mercadopago', async (request, reply) => {
    const body = request.body as any

    app.log.info({ webhook: body }, 'Webhook MP recebido')

    // MP envia action: "payment.updated" ou "payment.created"
    if (body?.action === 'payment.updated' || body?.action === 'payment.created') {
      const mpPaymentId = String(body?.data?.id ?? '')
      if (mpPaymentId) {
        try {
          await pedidosService.confirmarPagamento(mpPaymentId)
          app.log.info(`Pagamento ${mpPaymentId} processado com sucesso`)
        } catch (e) {
          app.log.error({ err: e }, `Erro ao processar pagamento ${mpPaymentId}`)
        }
      }
    }

    // MP sempre espera 200 — caso contrário, reenvia a notificação
    return reply.status(200).send({ ok: true })
  })

}
