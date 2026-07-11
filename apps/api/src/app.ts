import Fastify from 'fastify'
import cors from '@fastify/cors'
import jwt from '@fastify/jwt'
import multipart from '@fastify/multipart'
import staticFiles from '@fastify/static'
import { config } from 'dotenv'
import { join } from 'path'
import { registerMiddlewares }   from './shared/middleware'
import { authRoutes }            from './modules/auth/auth.routes'
import { categoriasRoutes }      from './modules/categorias/categorias.routes'
import { receitasRoutes }        from './modules/receitas/receitas.routes'
import { uploadRoutes }          from './modules/upload/upload.routes'
import { bibliotecaRoutes }      from './modules/biblioteca/biblioteca.routes'
import { pedidosRoutes }         from './modules/pedidos/pedidos.routes'
import { webhooksRoutes }        from './modules/webhooks/webhooks.routes'
import { adminRoutes }           from './modules/admin/admin.routes'
import { contribuicaoRoutes }    from './modules/contribuicao/contribuicao.routes'
import { convitesRoutes }        from './modules/convites/convites.routes'
import { usuarioRoutes }         from './modules/usuario/usuario.routes'

config()

export const buildApp = async () => {
  const app = Fastify({
    logger: {
      transport: {
        target: 'pino-pretty',
        options: {
          translateTime: 'HH:MM:ss Z',
          ignore: 'pid,hostname',
          colorize: true,
        },
      },
    },
  })

  await app.register(cors, {
    origin:      process.env.FRONTEND_URL ?? 'http://localhost:5174',
    credentials: true,
    methods:     ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  })

  await app.register(jwt, {
    secret: process.env.JWT_SECRET ?? 'visil-receitas-secret-dev',
  })

  await app.register(multipart, {
    limits: { fileSize: 5 * 1024 * 1024 },
  })

  await app.register(staticFiles, {
    root:   join(process.cwd(), 'public'),
    prefix: '/',
  })

  await registerMiddlewares(app)

  await app.register(authRoutes)
  await app.register(categoriasRoutes)
  await app.register(receitasRoutes)
  await app.register(contribuicaoRoutes)
  await app.register(convitesRoutes)
  await app.register(usuarioRoutes)
  await app.register(uploadRoutes)
  await app.register(bibliotecaRoutes)
  await app.register(pedidosRoutes)
  await app.register(webhooksRoutes)
  await app.register(adminRoutes)

  app.get('/health', async () => ({
    status:    'ok',
    project:   'Visil Receitas API',
    timestamp: new Date().toISOString(),
  }))

  return app
}
