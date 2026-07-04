import { prisma } from '../../infra/db/prisma'

export const adminService = {

  // -----------------------------------------------
  // Dashboard — metricas gerais
  // -----------------------------------------------
  async dashboard() {
    const [
      totalUsuarios,
      usuariosPendentes,
      usuariosAtivos,
      totalPedidos,
      pedidosPagos,
      totalReceitas,
      receitasPendentes,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { status: 'PENDING' } }),
      prisma.user.count({ where: { status: 'ACTIVE' } }),
      prisma.order.count(),
      prisma.order.count({ where: { status: 'PAGO' } }),
      prisma.recipe.count({ where: { status: 'APROVADA' } }),
      prisma.recipe.count({ where: { status: 'PENDENTE' } }),
    ])

    const receitaTotal = await prisma.payment.aggregate({
      where: { status: 'PAGO' },
      _sum:  { valor: true },
    })

    const ultimosPedidos = await prisma.order.findMany({
      where:   { status: 'PAGO' },
      orderBy: { createdAt: 'desc' },
      take:    5,
      include: { user: { select: { nome: true, email: true } } },
    })

    return {
      totalUsuarios,
      usuariosPendentes,
      usuariosAtivos,
      totalPedidos,
      pedidosPagos,
      totalReceitas,
      receitasPendentes,
      receitaTotal: Number(receitaTotal._sum.valor ?? 0),
      ultimosPedidos,
    }
  },

  // -----------------------------------------------
  // Usuarios — listagem e gestao
  // -----------------------------------------------
  async listarUsuarios(page = 1, limit = 20, status?: string) {
    const skip  = (page - 1) * limit
    const where = status ? { status: status as any } : {}

    const [usuarios, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take:    limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id:            true,
          nome:          true,
          email:         true,
          role:          true,
          status:        true,
          creditosSaldo: true,
          createdAt:     true,
          _count: {
            select: {
              userRecipeAccess: true,
              orders:           true,
            },
          },
        },
      }),
      prisma.user.count({ where }),
    ])

    return { usuarios, total, page, totalPages: Math.ceil(total / limit) }
  },

  async atualizarStatusUsuario(userId: string, status: string) {
    const validStatus = ['PENDING', 'ACTIVE', 'BLOCKED']
    if (!validStatus.includes(status)) throw new Error('Status invalido.')

    const user = await prisma.user.update({
      where:  { id: userId },
      data:   { status: status as any },
      select: { id: true, nome: true, email: true, status: true },
    })

    return user
  },

  async atualizarRoleUsuario(userId: string, role: string) {
    const validRoles = ['USER', 'ADMIN']
    if (!validRoles.includes(role)) throw new Error('Role invalida.')

    const user = await prisma.user.update({
      where:  { id: userId },
      data:   { role: role as any },
      select: { id: true, nome: true, email: true, role: true },
    })

    return user
  },

  // -----------------------------------------------
  // Pedidos — listagem
  // -----------------------------------------------
  async listarPedidos(page = 1, limit = 20, status?: string) {
    const skip  = (page - 1) * limit
    const where = status ? { status: status as any } : {}

    const [pedidos, total] = await Promise.all([
      prisma.order.findMany({
        where,
        skip,
        take:    limit,
        orderBy: { createdAt: 'desc' },
        include: {
          user:     { select: { nome: true, email: true } },
          payments: { select: { metodo: true, status: true, mpPaymentId: true }, take: 1 },
        },
      }),
      prisma.order.count({ where }),
    ])

    return { pedidos, total, page, totalPages: Math.ceil(total / limit) }
  },

  // -----------------------------------------------
  // Receitas — listagem e gestao de status
  // -----------------------------------------------
  async listarReceitas(page = 1, limit = 20, status?: string) {
    const skip  = (page - 1) * limit
    const where = status ? { status: status as any } : {}

    const [receitas, total] = await Promise.all([
      prisma.recipe.findMany({
        where,
        skip,
        take:    limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id:               true,
          nome:             true,
          slug:             true,
          status:           true,
          dificuldade:      true,
          tempoPreparo:     true,
          totalAcessos:     true,
          totalDesbloqueios:true,
          motivoReprovacao: true,
          fotoUrl:          true,
          createdAt:        true,
          user:             { select: { nome: true, email: true } },
          category:         { select: { nome: true } },
        },
      }),
      prisma.recipe.count({ where }),
    ])

    return { receitas, total, page, totalPages: Math.ceil(total / limit) }
  },

  async atualizarStatusReceita(recipeId: string, status: string, motivo?: string) {
    const validStatus = ['PENDENTE', 'APROVADA', 'REPROVADA', 'EM_PROMOCAO']
    if (!validStatus.includes(status)) throw new Error('Status invalido.')

    const data: any = { status }
    if (status === 'REPROVADA' && motivo) {
      data.motivoReprovacao = motivo
    }
    // Limpa motivo ao aprovar
    if (status === 'APROVADA') {
      data.motivoReprovacao = null
    }

    const recipe = await prisma.recipe.update({
      where:  { id: recipeId },
      data,
      select: { id: true, nome: true, status: true, motivoReprovacao: true },
    })

    return recipe
  },
}
