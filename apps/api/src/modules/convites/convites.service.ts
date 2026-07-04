import { randomBytes } from 'crypto'
import { prisma } from '../../infra/db/prisma'

const DIAS_BONUS = 5

function gerarCodigo(): string {
  return randomBytes(5).toString('hex').toUpperCase() // ex: "A3F9B2C1E0"
}

export const convitesService = {

  // Gera um novo convite para o usuario
  async gerar(userId: string) {
    const codigo = gerarCodigo()

    const convite = await prisma.invite.create({
      data: {
        userId,
        codigo,
        diasBonus: DIAS_BONUS,
        status: 'PENDENTE',
      },
    })

    return convite
  },

  // Lista todos os convites do usuario com contagem de aceitos
  async listar(userId: string) {
    const convites = await prisma.invite.findMany({
      where:   { userId },
      orderBy: { createdAt: 'desc' },
    })

    const totalAceitos = convites.filter(c => c.status === 'ACEITO').length
    const diasGanhos   = totalAceitos * DIAS_BONUS

    return { convites, totalAceitos, diasGanhos }
  },

  // Retorna info publica de um convite pelo codigo (sem autenticacao)
  async buscarPorCodigo(codigo: string) {
    const convite = await prisma.invite.findUnique({
      where:   { codigo },
      include: { user: { select: { nome: true } } },
    })

    if (!convite)                    return null
    if (convite.status !== 'PENDENTE') return null

    return {
      codigo:    convite.codigo,
      nomeConvidador: convite.user.nome,
      diasBonus: convite.diasBonus,
    }
  },

  // Aceita o convite — credita dias gratis ao convidador e ativa o novo usuario
  async aceitar(codigo: string, userId: string) {
    const convite = await prisma.invite.findUnique({
      where:   { codigo },
      include: { user: true },
    })

    if (!convite) throw new Error('Convite nao encontrado.')
    if (convite.status !== 'PENDENTE') throw new Error('Este convite ja foi utilizado.')
    if (convite.userId === userId)     throw new Error('Voce nao pode aceitar seu proprio convite.')

    const convidador = convite.user

    // Calcula nova data de acesso gratis para o convidador
    // Acumula com dias que ja existam (se ainda nao venceram)
    const base = convidador.diasGratisAte && convidador.diasGratisAte > new Date()
      ? convidador.diasGratisAte
      : new Date()

    const novoDiasGratis = new Date(base.getTime() + convite.diasBonus * 24 * 60 * 60 * 1000)

    // Transacao atomica
    await prisma.$transaction([
      // Marca o convite como aceito
      prisma.invite.update({
        where: { codigo },
        data: {
          status:         'ACEITO',
          emailConvidado: userId, // usa userId como referencia
        },
      }),

      // Credita dias gratis ao convidador
      prisma.user.update({
        where: { id: convidador.id },
        data:  { diasGratisAte: novoDiasGratis },
      }),

      // Credita historico de transacao ao convidador
      prisma.creditTransaction.create({
        data: {
          userId:    convidador.id,
          tipo:      'GANHO_CONVITE',
          quantidade: convite.diasBonus,
          inviteId:  convite.id,
          descricao: `${convite.diasBonus} dias gratis por convite aceito.`,
        },
      }),

      // Ativa o novo usuario (quem aceitou o convite)
      prisma.user.update({
        where: { id: userId },
        data:  { status: 'ACTIVE' },
      }),
    ])

    return {
      sucesso: true,
      mensagem: `Conta ativada! ${convidador.nome} ganhou ${convite.diasBonus} dias de acesso completo.`,
    }
  },
}
