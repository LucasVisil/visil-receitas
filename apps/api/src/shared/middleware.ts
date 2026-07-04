import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'

declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: {
      sub: string
      email: string
      role: 'ADMIN' | 'USER'
      status: 'PENDING' | 'ACTIVE' | 'BLOCKED'
    }
    user: {
      sub: string
      email: string
      role: 'ADMIN' | 'USER'
      status: 'PENDING' | 'ACTIVE' | 'BLOCKED'
    }
  }
}

declare module 'fastify' {
  interface FastifyInstance {
    authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>
    authenticateAdmin: (request: FastifyRequest, reply: FastifyReply) => Promise<void>
    authenticatePending: (request: FastifyRequest, reply: FastifyReply) => Promise<void>
  }
}

export async function registerMiddlewares(app: FastifyInstance) {
  // Usuário ACTIVE apenas
  app.decorate(
    'authenticate',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        await request.jwtVerify()
        const { status } = request.user
        if (status === 'BLOCKED') {
          return reply.status(403).send({ error: 'Acesso bloqueado. Entre em contato com o suporte.' })
        }
        if (status === 'PENDING') {
          return reply.status(403).send({ error: 'Sua conta está pendente de ativação pelo administrador.' })
        }
      } catch {
        return reply.status(401).send({ error: 'Token inválido ou expirado.' })
      }
    }
  )

  // Apenas ADMIN
  app.decorate(
    'authenticateAdmin',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        await request.jwtVerify()
        const { role, status } = request.user
        if (status === 'BLOCKED') {
          return reply.status(403).send({ error: 'Acesso bloqueado.' })
        }
        if (role !== 'ADMIN') {
          return reply.status(403).send({ error: 'Acesso restrito a administradores.' })
        }
      } catch {
        return reply.status(401).send({ error: 'Token inválido ou expirado.' })
      }
    }
  )

  // PENDING ou ACTIVE (navegar + escolher 5 grátis, mas sem comprar)
  app.decorate(
    'authenticatePending',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        await request.jwtVerify()
        const { status } = request.user
        if (status === 'BLOCKED') {
          return reply.status(403).send({ error: 'Acesso bloqueado. Entre em contato com o suporte.' })
        }
      } catch {
        return reply.status(401).send({ error: 'Token inválido ou expirado.' })
      }
    }
  )
}