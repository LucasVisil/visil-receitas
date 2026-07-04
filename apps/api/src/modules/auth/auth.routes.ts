import type { FastifyInstance } from 'fastify'
import { authService } from './auth.service'

export async function authRoutes(app: FastifyInstance) {
  // Redireciona para o Google
  app.get('/auth/google', async (_request, reply) => {
    const url = authService.getGoogleAuthUrl()
    return reply.redirect(url)
  })

  // Google retorna aqui após autenticação
  app.get('/auth/google/callback', async (request, reply) => {
    const { code } = request.query as { code?: string }

    if (!code) {
      return reply.status(400).send({ error: 'Código de autorização não encontrado.' })
    }

    try {
      const user = await authService.handleGoogleCallback(code)

      const token = app.jwt.sign(
        {
          sub: user.id,
          email: user.email,
          role: user.role,
          status: user.status,
        },
        { expiresIn: '7d' }
      )

      const frontendUrl = process.env.FRONTEND_URL ?? 'http://localhost:5173'
      return reply.redirect(`${frontendUrl}/auth/callback?token=${token}`)
    } catch (error) {
      app.log.error(error)
      return reply.status(500).send({ error: 'Erro ao autenticar com Google.' })
    }
  })

  // Dados do usuário logado
app.get('/auth/me', {
  preHandler: [app.authenticatePending],
}, async (request, reply) => {
  const user = await authService.getUserById(request.user.sub)
  if (!user) {
    return reply.status(404).send({ error: 'Usuário não encontrado.' })
  }
  const { googleId, ...safeUser } = user
  return reply.send({ user: safeUser })
})

  // Logout (cliente descarta o token)
  app.post('/auth/logout', async (_request, reply) => {
    return reply.send({ message: 'Logout realizado com sucesso.' })
  })
}