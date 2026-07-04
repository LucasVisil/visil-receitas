import { prisma } from '../../infra/db/prisma'

export const bibliotecaService = {
  async listar(userId: string) {
    // Dados do usuário (créditos + dias grátis por convite)
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { diasGratisAte: true, creditosSaldo: true },
    })

    // Todas as receitas desbloqueadas pelo usuário
    const acessos = await prisma.userRecipeAccess.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        recipe: {
          select: {
            id: true,
            nome: true,
            slug: true,
            descricaoCurta: true,
            fotoUrl: true,
            dificuldade: true,
            tempoPreparo: true,
            porcoes: true,
            custoEstimado: true,
            precoVendaSugerido: true,
            lucroEstimado: true,
            category: { select: { nome: true, slug: true } },
          },
        },
      },
    })

    const receitasGratisUsadas = acessos.filter(a => a.tipoAcesso === 'GRATIS').length
    const temAcessoTotal = user?.diasGratisAte
      ? user.diasGratisAte > new Date()
      : false

    return {
      receitas: acessos.map(a => ({
        ...a.recipe,
        tipoAcesso:    a.tipoAcesso,
        desbloqueadaEm: a.createdAt,
        expiraEm:      a.expiraEm,
      })),
      receitasGratisUsadas,
      gratisDisponiveis: 5 - receitasGratisUsadas,
      temAcessoTotal,
      creditosSaldo: user?.creditosSaldo ?? 0,
    }
  },
}
