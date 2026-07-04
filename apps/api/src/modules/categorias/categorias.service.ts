import { prisma } from '../../infra/db/prisma'

export const categoriasService = {
  async listar() {
    return prisma.recipeCategory.findMany({
      where: { ativo: true },
      orderBy: { nome: 'asc' },
    })
  },

  async buscarPorSlug(slug: string) {
    return prisma.recipeCategory.findUnique({ where: { slug } })
  },
}