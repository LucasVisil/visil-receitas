import type { FastifyInstance } from 'fastify'
import { adminService } from './admin.service'

export async function adminRoutes(app: FastifyInstance) {

  const opts = { preHandler: [app.authenticateAdmin] }

  // GET /admin/dashboard
  app.get('/admin/dashboard', opts, async (_req, reply) => {
    const data = await adminService.dashboard()
    return reply.send(data)
  })

  // GET /admin/usuarios?page=1&status=PENDING
  app.get('/admin/usuarios', opts, async (request, reply) => {
    const { page, status } = request.query as Record<string, string>
    const data = await adminService.listarUsuarios(
      page ? parseInt(page) : 1,
      20,
      status,
    )
    return reply.send(data)
  })

  // PUT /admin/usuarios/:id/status
  app.put('/admin/usuarios/:id/status', opts, async (request, reply) => {
    const { id }     = request.params as { id: string }
    const { status } = request.body   as { status: string }
    try {
      const user = await adminService.atualizarStatusUsuario(id, status)
      return reply.send({ usuario: user })
    } catch (e: any) {
      return reply.status(400).send({ error: e.message })
    }
  })

  // PUT /admin/usuarios/:id/role
  app.put('/admin/usuarios/:id/role', opts, async (request, reply) => {
    const { id }   = request.params as { id: string }
    const { role } = request.body   as { role: string }
    try {
      const user = await adminService.atualizarRoleUsuario(id, role)
      return reply.send({ usuario: user })
    } catch (e: any) {
      return reply.status(400).send({ error: e.message })
    }
  })

  // GET /admin/pedidos?page=1&status=PAGO
  app.get('/admin/pedidos', opts, async (request, reply) => {
    const { page, status } = request.query as Record<string, string>
    const data = await adminService.listarPedidos(
      page ? parseInt(page) : 1,
      20,
      status,
    )
    return reply.send(data)
  })

  // GET /admin/receitas?page=1&status=PENDENTE
  app.get('/admin/receitas', opts, async (request, reply) => {
    const { page, status } = request.query as Record<string, string>
    const data = await adminService.listarReceitas(
      page ? parseInt(page) : 1,
      20,
      status,
    )
    return reply.send(data)
  })

  // PUT /admin/receitas/:id/status   body: { status, motivo? }
  app.put('/admin/receitas/:id/status', opts, async (request, reply) => {
    const { id }            = request.params as { id: string }
    const { status, motivo } = request.body  as { status: string; motivo?: string }
    try {
      const recipe = await adminService.atualizarStatusReceita(id, status, motivo)
      return reply.send({ receita: recipe })
    } catch (e: any) {
      return reply.status(400).send({ error: e.message })
    }
  })
}
