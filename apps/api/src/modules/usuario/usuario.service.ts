import { prisma } from '../../infra/db/prisma'

export const usuarioService = {

  async perfil(userId: string) {
    const [user, totalDesbloqueios, totalPedidosPagos] = await Promise.all([
      prisma.user.findUnique({
        where:  { id: userId },
        select: {
          id:            true,
          nome:          true,
          email:         true,
          role:          true,
          status:        true,
          creditosSaldo: true,
          diasGratisAte: true,
          createdAt:     true,
        },
      }),
      prisma.userRecipeAccess.count({ where: { userId } }),
      prisma.order.count({ where: { userId, status: 'PAGO' } }),
    ])

    if (!user) throw new Error('Usuario nao encontrado.')

    const diasGratisAtivos =
      user.diasGratisAte && user.diasGratisAte > new Date()
        ? Math.ceil((user.diasGratisAte.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
        : 0

    return {
      ...user,
      stats: {
        receitasDesbloqueadas: totalDesbloqueios,
        pedidosPagos:          totalPedidosPagos,
        diasGratisRestantes:   diasGratisAtivos,
      },
    }
  },

  async historicoCreditos(userId: string) {
    const [user, transacoes] = await Promise.all([
      prisma.user.findUnique({
        where:  { id: userId },
        select: { creditosSaldo: true },
      }),
      prisma.creditTransaction.findMany({
        where:   { userId },
        orderBy: { createdAt: 'desc' },
        take:    50,
        include: {
          recipe: { select: { nome: true } },
        },
      }),
    ])

    return {
      saldo:     user?.creditosSaldo ?? 0,
      transacoes,
    }
  },
}
