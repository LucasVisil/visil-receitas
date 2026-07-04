import { prisma } from '../../infra/db/prisma'
import type { Prisma } from '@prisma/client'

interface ListarParams {
  page?: number
  limit?: number
  categoria?: string
  busca?: string
  dificuldade?: string
}

export const receitasService = {

  async listar({ page = 1, limit = 12, categoria, busca, dificuldade }: ListarParams) {
    const skip = (page - 1) * limit
    const where: Prisma.RecipeWhereInput = { status: 'APROVADA' }

    if (categoria)   where.category    = { slug: categoria }
    if (busca)       where.nome        = { contains: busca }
    if (dificuldade) where.dificuldade = dificuldade as any

    const [receitas, total] = await Promise.all([
      prisma.recipe.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id:                true,
          nome:              true,
          slug:              true,
          descricaoCurta:    true,
          fotoUrl:           true,
          dificuldade:       true,
          tempoPreparo:      true,
          porcoes:           true,
          gratuita:          true,
          custoEstimado:     true,
          precoVendaSugerido:true,
          lucroEstimado:     true,
          totalAcessos:      true,
          createdAt:         true,
          category: { select: { nome: true, slug: true } },
          user:     { select: { nome: true } },
        },
      }),
      prisma.recipe.count({ where }),
    ])

    return { receitas, total, page, totalPages: Math.ceil(total / limit) }
  },

  async buscarPorSlug(slug: string, userId?: string) {
    const receita = await prisma.recipe.findUnique({
      where: { slug, status: 'APROVADA' },
      include: {
        category:    { select: { nome: true, slug: true } },
        user:        { select: { nome: true } },
        ingredients: { orderBy: { ordem: 'asc' } },
        steps:       { orderBy: { ordem: 'asc' } },
      },
    })

    if (!receita) return null

    await prisma.recipe.update({
      where: { id: receita.id },
      data:  { totalAcessos: { increment: 1 } },
    })

    let temAcesso            = receita.gratuita
    let receitasGratisUsadas = 0
    let podeEscolherGratis   = false
    let creditosSaldo        = 0

    if (userId) {
      const [acesso, user, totalGratis] = await Promise.all([
        prisma.userRecipeAccess.findUnique({
          where: { userId_recipeId: { userId, recipeId: receita.id } },
        }),
        prisma.user.findUnique({ where: { id: userId } }),
        prisma.userRecipeAccess.count({
          where: { userId, tipoAcesso: 'GRATIS' },
        }),
      ])

      receitasGratisUsadas = totalGratis
      creditosSaldo        = user?.creditosSaldo ?? 0

      if (!temAcesso) {
        if (acesso) {
          temAcesso = true
        } else if (user?.diasGratisAte && user.diasGratisAte > new Date()) {
          temAcesso = true
        }
      }

      podeEscolherGratis = !temAcesso && receitasGratisUsadas < 5
    }

    const { steps, dicasVenda, pdfUrl, ...receitaPublica } = receita

    return {
      receita: temAcesso
        ? receita
        : { ...receitaPublica, steps: [], dicasVenda: null, pdfUrl: null },
      temAcesso,
      receitasGratisUsadas,
      podeEscolherGratis,
      creditosSaldo,
    }
  },

  // Busca receita completa para geracao de PDF — verifica acesso
  async buscarParaPdf(userId: string, recipeId: string) {
    const [acesso, receita, user] = await Promise.all([
      prisma.userRecipeAccess.findUnique({
        where: { userId_recipeId: { userId, recipeId } },
      }),
      prisma.recipe.findUnique({
        where: { id: recipeId, status: 'APROVADA' },
        include: {
          category:    { select: { nome: true } },
          ingredients: { orderBy: { ordem: 'asc' } },
          steps:       { orderBy: { ordem: 'asc' } },
        },
      }),
      prisma.user.findUnique({
        where:  { id: userId },
        select: { nome: true, email: true, diasGratisAte: true },
      }),
    ])

    if (!receita) throw new Error('Receita nao encontrada.')

    const temAcesso =
      acesso !== null ||
      receita.gratuita ||
      (user?.diasGratisAte != null && user.diasGratisAte > new Date())

    if (!temAcesso) throw new Error('Voce nao tem acesso a esta receita.')
    if (!user)      throw new Error('Usuario nao encontrado.')

    return { receita, usuario: { nome: user.nome, email: user.email } }
  },

  // Usuario escolhe uma receita como gratis (1 de 5)
  async escolherGratis(userId: string, recipeId: string) {
    const receita = await prisma.recipe.findUnique({
      where: { id: recipeId, status: 'APROVADA' },
    })
    if (!receita) throw new Error('Receita nao encontrada.')

    const jaTemAcesso = await prisma.userRecipeAccess.findUnique({
      where: { userId_recipeId: { userId, recipeId } },
    })
    if (jaTemAcesso) throw new Error('Voce ja tem acesso a esta receita.')

    const totalGratis = await prisma.userRecipeAccess.count({
      where: { userId, tipoAcesso: 'GRATIS' },
    })
    if (totalGratis >= 5) {
      throw new Error('Voce ja usou todas as suas 5 receitas gratis. Escolha um plano para continuar.')
    }

    await prisma.userRecipeAccess.create({
      data: { userId, recipeId, tipoAcesso: 'GRATIS', expiraEm: null },
    })

    await prisma.recipe.update({
      where: { id: recipeId },
      data:  { totalDesbloqueios: { increment: 1 } },
    })

    const novoTotal = totalGratis + 1

    return {
      sucesso: true,
      receitasGratisUsadas: novoTotal,
      restantes: 5 - novoTotal,
      mensagem: `Receita desbloqueada! Voce usou ${novoTotal} de 5 receitas gratis.`,
    }
  },

  // Usuario usa 1 credito para desbloquear permanentemente
  async desbloquearComCredito(userId: string, recipeId: string) {
    const receita = await prisma.recipe.findUnique({
      where: { id: recipeId, status: 'APROVADA' },
    })
    if (!receita) throw new Error('Receita nao encontrada.')

    const jaTemAcesso = await prisma.userRecipeAccess.findUnique({
      where: { userId_recipeId: { userId, recipeId } },
    })
    if (jaTemAcesso) throw new Error('Voce ja tem acesso a esta receita.')

    const user = await prisma.user.findUnique({ where: { id: userId } })
    if (!user || user.creditosSaldo < 1) {
      throw new Error('Voce nao tem creditos disponiveis. Contribua com uma receita para ganhar creditos.')
    }

    await prisma.$transaction([
      prisma.userRecipeAccess.create({
        data: { userId, recipeId, tipoAcesso: 'CREDITO', expiraEm: null },
      }),
      prisma.user.update({
        where: { id: userId },
        data:  { creditosSaldo: { decrement: 1 } },
      }),
      prisma.creditTransaction.create({
        data: {
          userId,
          tipo:       'USADO_DESBLOQUEIO',
          quantidade: -1,
          recipeId,
          descricao: `Credito usado para desbloquear "${receita.nome}".`,
        },
      }),
      prisma.recipe.update({
        where: { id: recipeId },
        data:  { totalDesbloqueios: { increment: 1 } },
      }),
    ])

    const saldoRestante = user.creditosSaldo - 1

    return {
      sucesso: true,
      saldoRestante,
      mensagem: `Receita desbloqueada com 1 credito! Saldo restante: ${saldoRestante} credito(s).`,
    }
  },

  // Admin: criar receita
  async criarReceita(data: any) {
    return prisma.recipe.create({ data })
  },
}
