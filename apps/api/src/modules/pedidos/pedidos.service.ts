import { prisma } from '../../infra/db/prisma'
import { MercadoPagoConfig, Payment as MpPayment } from 'mercadopago'

const mpClient = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN ?? '',
})
const mpPaymentApi = new MpPayment(mpClient)

export type PlanKey = 'AVULSO' | 'PACOTE_PRATICO' | 'PACOTE_PREMIUM' | 'ASSINATURA'

interface Plano {
  label: string
  valor: number
  receitas: number
  dias: number | null
}

export const PLANOS: Record<PlanKey, Plano> = {
  AVULSO:         { label: 'Receita Avulsa', valor: 2.00,  receitas: 1,   dias: null },
  PACOTE_PRATICO: { label: 'Plano Pratico',  valor: 9.90,  receitas: 20,  dias: 30 },
  PACOTE_PREMIUM: { label: 'Plano Premium',  valor: 19.90, receitas: 100, dias: 30 },
  ASSINATURA:     { label: 'Chef Total',     valor: 49.90, receitas: -1,  dias: 30 },
}

const isDev = process.env.NODE_ENV === 'development'

export const pedidosService = {
  PLANOS,

  async criar(userId: string, tipo: PlanKey) {
    const plano = PLANOS[tipo]
    if (!plano) throw new Error('Plano invalido.')

    const expiraEm = plano.dias
      ? new Date(Date.now() + plano.dias * 24 * 60 * 60 * 1000)
      : null

    const order = await prisma.order.create({
      data: {
        userId,
        tipo,
        valor:               plano.valor,
        status:              'PENDENTE',
        receitasDisponiveis: plano.receitas === -1 ? 9999 : plano.receitas,
        validadeDias:        plano.dias,
        expiraEm,
      },
    })

    return order
  },

  async gerarPix(orderId: string, userId: string) {
    const order = await prisma.order.findUnique({
      where:   { id: orderId },
      include: { user: true, payments: true },
    })

    if (!order)                      throw new Error('Pedido nao encontrado.')
    if (order.userId !== userId)     throw new Error('Acesso negado.')
    if (order.status !== 'PENDENTE') throw new Error('Pedido ja processado.')

    if (order.payments.length > 0) {
      const pmt = order.payments[0]
      return {
        pedidoId:     orderId,
        qrCode:       pmt.mpQrCodeText ?? '',
        qrCodeBase64: pmt.mpQrCode     ?? '',
        expiraEm:     pmt.expiraEm?.toISOString(),
        valor:        Number(order.valor),
        descricao:    PLANOS[order.tipo as PlanKey]?.label ?? order.tipo,
        simulacao:    pmt.mpPaymentId?.startsWith('DEV-') ?? false,
      }
    }

    const plano    = PLANOS[order.tipo as PlanKey]
    const expiraEm = new Date(Date.now() + 30 * 60 * 1000)

    if (isDev) {
      const fakeId   = `DEV-${Date.now()}`
      const fakeCode = `00020126580014BR.GOV.BCB.PIX0136${orderId}5204000053039865802BR5913VisilReceitas6009SaoPaulo62070503***6304ABCD`

      await prisma.payment.create({
        data: {
          orderId,
          userId,
          metodo:       'PIX',
          valor:        order.valor,
          status:       'PENDENTE',
          mpPaymentId:  fakeId,
          mpQrCode:     '',
          mpQrCodeText: fakeCode,
          expiraEm,
        },
      })

      return {
        pedidoId: orderId, qrCode: fakeCode, qrCodeBase64: '',
        expiraEm: expiraEm.toISOString(), valor: Number(order.valor),
        descricao: plano.label, simulacao: true,
      }
    }

    const apiUrl = process.env.API_URL ?? ''
    const notificationUrl = apiUrl && !apiUrl.includes('localhost')
      ? `${apiUrl}/webhooks/mercadopago`
      : undefined

    let qrCode = '', qrCodeBase64 = '', mpPaymentId = ''

    try {
      const body: Record<string, any> = {
        transaction_amount: Number(order.valor),
        description:        `${plano.label} - Visil Receitas`,
        payment_method_id:  'pix',
        payer:              { email: order.user.email },
        date_of_expiration: expiraEm.toISOString(),
        external_reference: orderId,
      }
      if (notificationUrl) body.notification_url = notificationUrl

      const mpResp  = await mpPaymentApi.create({ body })
      qrCode        = mpResp.point_of_interaction?.transaction_data?.qr_code          ?? ''
      qrCodeBase64  = mpResp.point_of_interaction?.transaction_data?.qr_code_base64    ?? ''
      mpPaymentId   = String(mpResp.id ?? '')
    } catch (e: any) {
      throw new Error(`Erro ao gerar Pix: ${e.message ?? 'Verifique o MP_ACCESS_TOKEN'}`)
    }

    await prisma.payment.create({
      data: {
        orderId, userId, metodo: 'PIX', valor: order.valor,
        status: 'PENDENTE', mpPaymentId, mpQrCode: qrCodeBase64,
        mpQrCodeText: qrCode, expiraEm,
      },
    })

    return {
      pedidoId: orderId, qrCode, qrCodeBase64,
      expiraEm: expiraEm.toISOString(), valor: Number(order.valor),
      descricao: plano.label, simulacao: false,
    }
  },

  // -------------------------------------------------------
  // Pagamento com cartao via token do MP Brick
  // -------------------------------------------------------
  async pagarCartao(orderId: string, userId: string, cardData: {
    token: string
    paymentMethodId: string
    installments: number
    issuerId?: string | number
  }) {
    const order = await prisma.order.findUnique({
      where:   { id: orderId },
      include: { user: true },
    })

    if (!order)                      throw new Error('Pedido nao encontrado.')
    if (order.userId !== userId)     throw new Error('Acesso negado.')
    if (order.status !== 'PENDENTE') throw new Error('Pedido ja processado.')

    const plano = PLANOS[order.tipo as PlanKey]

    const apiUrl = process.env.API_URL ?? ''
    const notificationUrl = apiUrl && !apiUrl.includes('localhost')
      ? `${apiUrl}/webhooks/mercadopago`
      : undefined

    const body: Record<string, any> = {
      transaction_amount: Number(order.valor),
      token:              cardData.token,
      description:        `${plano.label} - Visil Receitas`,
      installments:       cardData.installments,
      payment_method_id:  cardData.paymentMethodId,
      payer:              { email: order.user.email },
      external_reference: orderId,
    }

    if (cardData.issuerId)   body.issuer_id        = cardData.issuerId
    if (notificationUrl)     body.notification_url  = notificationUrl

    let mpResp: any
    try {
      mpResp = await mpPaymentApi.create({ body })
    } catch (e: any) {
      throw new Error(`Erro ao processar pagamento: ${e.message ?? 'Verifique as credenciais.'}`)
    }

    const mpStatus = String(mpResp.status ?? 'rejected')
    const mpId     = String(mpResp.id ?? '')

    // Salva o pagamento independente do resultado
    await prisma.payment.create({
      data: {
        orderId,
        userId,
        metodo:      'CARTAO',
        valor:       order.valor,
        status:      mpStatus === 'approved' ? 'PAGO' : mpStatus === 'rejected' ? 'RECUSADO' : 'PENDENTE',
        mpPaymentId: mpId,
      },
    })

    if (mpStatus === 'approved') {
      await pedidosService.confirmarPagamento(mpId)
      return { status: 'PAGO', mensagem: 'Pagamento aprovado com sucesso!' }
    }

    if (mpStatus === 'rejected') {
      const detail = String(mpResp.status_detail ?? 'rejected')
      const motivos: Record<string, string> = {
        'cc_rejected_bad_filled_card_number': 'Numero do cartao invalido.',
        'cc_rejected_bad_filled_date':        'Data de validade invalida.',
        'cc_rejected_bad_filled_security_code':'CVV invalido.',
        'cc_rejected_bad_filled_other':       'Dados do cartao invalidos.',
        'cc_rejected_insufficient_amount':    'Saldo insuficiente.',
        'cc_rejected_high_risk':              'Pagamento recusado por seguranca.',
        'cc_rejected_call_for_authorize':     'Ligue para o banco para autorizar.',
      }
      throw new Error(motivos[detail] ?? 'Pagamento recusado pelo banco. Verifique os dados e tente novamente.')
    }

    return { status: mpStatus, mensagem: 'Pagamento em processamento.' }
  },

  async buscarStatus(orderId: string, userId: string) {
    const order = await prisma.order.findUnique({
      where:   { id: orderId },
      include: { payments: { orderBy: { createdAt: 'desc' }, take: 1 } },
    })

    if (!order)                  throw new Error('Pedido nao encontrado.')
    if (order.userId !== userId) throw new Error('Acesso negado.')

    const payment = order.payments[0]

    if (!isDev && order.status === 'PENDENTE' && payment?.mpPaymentId) {
      try {
        const mpData = await mpPaymentApi.get({ id: Number(payment.mpPaymentId) })
        if (mpData.status === 'approved') {
          await pedidosService.confirmarPagamento(payment.mpPaymentId)
          return { status: 'PAGO', pedidoId: orderId }
        }
      } catch { /* retorna status do DB */ }
    }

    return {
      status:              order.status,
      pedidoId:            orderId,
      receitasDisponiveis: order.receitasDisponiveis,
      expiraEm:            order.expiraEm?.toISOString(),
    }
  },

  async simularPagamento(orderId: string, userId: string) {
    if (!isDev) throw new Error('Simulacao disponivel apenas em desenvolvimento.')

    const order = await prisma.order.findUnique({
      where:   { id: orderId },
      include: { payments: { orderBy: { createdAt: 'desc' }, take: 1 } },
    })

    if (!order)                  throw new Error('Pedido nao encontrado.')
    if (order.userId !== userId) throw new Error('Acesso negado.')
    if (order.status === 'PAGO') return { sucesso: true, status: 'PAGO' }

    const payment = order.payments[0]
    if (!payment) throw new Error('Gere o Pix antes de simular.')

    await pedidosService.confirmarPagamento(payment.mpPaymentId!)
    return { sucesso: true, status: 'PAGO' }
  },

  async confirmarPagamento(mpPaymentId: string) {
    const payment = await prisma.payment.findFirst({
      where:   { mpPaymentId },
      include: { order: true },
    })

    if (!payment || payment.status === 'PAGO') return

    await prisma.$transaction([
      prisma.payment.update({ where: { id: payment.id },      data: { status: 'PAGO' } }),
      prisma.order.update(  { where: { id: payment.orderId }, data: { status: 'PAGO' } }),
    ])

    if (payment.order.tipo === 'ASSINATURA') {
      const vencimento = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      await prisma.$transaction([
        prisma.subscription.create({
          data: {
            userId:         payment.userId,
            valor:          payment.valor,
            status:         'ATIVO',
            dataInicio:     new Date(),
            dataVencimento: vencimento,
          },
        }),
        prisma.user.update({
          where: { id: payment.userId },
          data:  { diasGratisAte: vencimento },
        }),
      ])
    }
  },
}
