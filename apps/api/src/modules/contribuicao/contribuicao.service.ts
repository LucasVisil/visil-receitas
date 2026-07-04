import { prisma } from '../../infra/db/prisma'

const PALAVRAS_PROIBIDAS = ['puta', 'buceta', 'viado', 'fdp', 'porno', 'pornografia']

function gerarSlug(nome: string): string {
  return nome
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
    + '-' + Date.now()
}

interface IngredienteInput {
  nome: string
  quantidade: string
  unidade: string
  ordem: number
}

interface EtapaInput {
  titulo: string
  descricao: string
  tempoMinutos?: number | null
  temperatura?: string
  dica?: string
  ordem: number
}

interface SubmissaoInput {
  nome: string
  descricaoCurta: string
  categoryId: string
  porcoes: number
  dificuldade: 'FACIL' | 'MEDIO' | 'DIFICIL'
  ingredientes: IngredienteInput[]
  etapas: EtapaInput[]
  dicaEspecial?: string
  podeCongelar?: boolean
  custoEstimado?: number | null
  precoVendaSugerido?: number | null
  fotoUrl?: string
}

export const contribuicaoService = {

  async submeter(userId: string, data: SubmissaoInput) {
    const erros: string[] = []

    // -----------------------------------------------
    // Camada 1 — Campos obrigatorios
    // -----------------------------------------------
    if (!data.nome || data.nome.trim().length < 5) {
      erros.push('Nome da receita deve ter pelo menos 5 caracteres.')
    }
    if (!data.categoryId) {
      erros.push('Selecione uma categoria.')
    }
    if (!data.ingredientes || data.ingredientes.length < 3) {
      erros.push('Adicione pelo menos 3 ingredientes.')
    }
    if (!data.etapas || data.etapas.length < 3) {
      erros.push('Adicione pelo menos 3 etapas de preparo.')
    }

    // -----------------------------------------------
    // Camada 2 — Qualidade automatica
    // -----------------------------------------------
    if (!data.descricaoCurta || data.descricaoCurta.trim().length < 100) {
      erros.push('Descricao breve deve ter pelo menos 100 caracteres.')
    }

    if (data.etapas) {
      data.etapas.forEach((etapa, i) => {
        if (!etapa.descricao || etapa.descricao.trim().length < 20) {
          erros.push(`Etapa ${i + 1} deve ter pelo menos 20 caracteres na descricao.`)
        }
      })
    }

    const textoCompleto = [
      data.nome,
      data.descricaoCurta,
      ...(data.etapas?.map(e => e.descricao) ?? []),
    ].join(' ').toLowerCase()

    for (const palavra of PALAVRAS_PROIBIDAS) {
      if (textoCompleto.includes(palavra)) {
        erros.push('Conteudo inapropriado detectado. Revise o texto da receita.')
        break
      }
    }

    // Limite de 3 envios por dia por usuario
    const inicioDia = new Date()
    inicioDia.setHours(0, 0, 0, 0)
    const enviosHoje = await prisma.recipe.count({
      where: { userId, createdAt: { gte: inicioDia } },
    })
    if (enviosHoje >= 3) {
      erros.push('Limite de 3 receitas por dia atingido. Tente novamente amanha.')
    }

    // -----------------------------------------------
    // Retorna erros se houver
    // -----------------------------------------------
    if (erros.length > 0) {
      return { aprovada: false, erros }
    }

    // -----------------------------------------------
    // Aprovada — salva no banco
    // -----------------------------------------------
    const tempoPreparo = data.etapas.reduce(
      (sum, e) => sum + (e.tempoMinutos || 0), 0
    )
    const temperaturaReceita = data.etapas.find(e => e.temperatura)?.temperatura ?? null

    const lucroEstimado =
      data.custoEstimado && data.precoVendaSugerido
        ? data.precoVendaSugerido - data.custoEstimado
        : null

    const receita = await prisma.recipe.create({
      data: {
        userId,
        categoryId:        data.categoryId,
        nome:              data.nome.trim(),
        slug:              gerarSlug(data.nome),
        descricaoCurta:    data.descricaoCurta.trim(),
        porcoes:           data.porcoes,
        dificuldade:       data.dificuldade,
        tempoPreparo:      tempoPreparo || 30,
        temperatura:       temperaturaReceita,
        dicasVenda:        data.dicaEspecial?.trim() || null,
        custoEstimado:     data.custoEstimado     ?? null,
        precoVendaSugerido:data.precoVendaSugerido ?? null,
        lucroEstimado:     lucroEstimado           ?? null,
        fotoUrl:           data.fotoUrl            || null,
        status:            'APROVADA',
        ingredients: {
          create: data.ingredientes.map(ing => ({
            nome:       ing.nome.trim(),
            quantidade: ing.quantidade.trim(),
            unidade:    ing.unidade,
            ordem:      ing.ordem,
          })),
        },
        steps: {
          create: data.etapas.map(etapa => ({
            titulo:       etapa.titulo.trim(),
            descricao:    etapa.descricao.trim(),
            tempoMinutos: etapa.tempoMinutos ?? null,
            temperatura:  etapa.temperatura  || null,
            dica:         etapa.dica         || null,
            ordem:        etapa.ordem,
          })),
        },
      },
      select: { id: true, nome: true, slug: true, status: true },
    })

    // Credita 1 receita gratis ao usuario
    await prisma.user.update({
      where: { id: userId },
      data:  { creditosSaldo: { increment: 1 } },
    })

    await prisma.creditTransaction.create({
      data: {
        userId,
        tipo:      'GANHO_RECEITA',
        quantidade: 1,
        recipeId:   receita.id,
        descricao: `Receita "${receita.nome}" aprovada automaticamente.`,
      },
    })

    return { aprovada: true, receita, creditoGanho: 1 }
  },

  // Receitas enviadas pelo proprio usuario
  async minhasReceitas(userId: string) {
    return prisma.recipe.findMany({
      where:   { userId },
      orderBy: { createdAt: 'desc' },
      select: {
        id:              true,
        nome:            true,
        slug:            true,
        status:          true,
        totalAcessos:    true,
        motivoReprovacao:true,
        createdAt:       true,
        category:        { select: { nome: true } },
      },
    })
  },
}
