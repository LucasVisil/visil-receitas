import { buildApp } from './app.js'

const start = async () => {
  const app = await buildApp()

  try {
    const port = Number(process.env.PORT) || 3333
    const host = process.env.HOST ?? '0.0.0.0'

    await app.listen({ port, host })
    console.log(`🍳 Visil Receitas API rodando em http://localhost:${port}`)
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()