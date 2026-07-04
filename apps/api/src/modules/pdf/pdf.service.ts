import PDFDocument from 'pdfkit'

const VERMELHO      = '#dc2626'
const CINZA_ESCURO  = '#374151'
const CINZA_MEDIO   = '#6b7280'
const CINZA_CLARO   = '#e5e7eb'
const MARCA_DAGUA   = '#e0e0e0'

function desenharMarcaDagua(doc: PDFKit.PDFDocument, texto: string) {
  const savedX = doc.x
  const savedY = doc.y
  const { width, height } = doc.page

  doc.save()
  doc.fillColor(MARCA_DAGUA).fontSize(11).font('Helvetica')

  for (let col = 0; col <= 4; col++) {
    for (let row = 0; row <= 8; row++) {
      const x = col * 150 - 30
      const y = row * 100 - 30
      doc.save()
      doc.translate(x, y)
      doc.rotate(-40)
      doc.text(texto, 0, 0, { lineBreak: false })
      doc.restore()
    }
  }

  doc.restore()
  // Restaura posicao do cursor
  doc.x = savedX
  doc.y = savedY
}

export const pdfService = {
  async gerar(receita: any, usuario: { nome: string; email: string }): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const doc = new PDFDocument({ size: 'A4', margin: 50 })
      const chunks: Buffer[] = []

      doc.on('data',  (c: Buffer) => chunks.push(c))
      doc.on('end',   () => resolve(Buffer.concat(chunks)))
      doc.on('error', reject)

      const watermarkText = `${usuario.nome}  |  ${usuario.email}`
      const pageWidth     = doc.page.width
      const contentWidth  = pageWidth - 100

      // Marca dagua em todas as paginas (incluindo as geradas automaticamente)
      doc.on('pageAdded', () => {
        desenharMarcaDagua(doc, watermarkText)
      })

      // Primeira pagina
      desenharMarcaDagua(doc, watermarkText)

      // ===========================
      // CABECALHO
      // ===========================
      doc.fillColor(VERMELHO).fontSize(9).font('Helvetica-Bold')
         .text('VISIL RECEITAS', { align: 'center', width: contentWidth })

      doc.moveDown(0.3)
      doc.fillColor(CINZA_ESCURO).fontSize(22).font('Helvetica-Bold')
         .text(receita.nome, { align: 'center', width: contentWidth })

      doc.moveDown(0.3)
      const metaTags = [
        receita.category?.nome,
        receita.dificuldade === 'FACIL' ? 'Facil' :
        receita.dificuldade === 'MEDIO' ? 'Medio' : 'Dificil',
        `${receita.tempoPreparo} min`,
        `${receita.porcoes} porcoes`,
      ].filter(Boolean).join('  |  ')

      doc.fillColor(CINZA_MEDIO).fontSize(9).font('Helvetica')
         .text(metaTags, { align: 'center', width: contentWidth })

      doc.moveDown(0.6)
      doc.moveTo(50, doc.y).lineTo(pageWidth - 50, doc.y)
         .strokeColor(CINZA_CLARO).lineWidth(1).stroke()
      doc.moveDown(0.8)

      // ===========================
      // CUSTO / PRECO / LUCRO
      // ===========================
      const financeiro: string[] = []
      if (receita.custoEstimado)      financeiro.push(`Custo: R$ ${Number(receita.custoEstimado).toFixed(2)}`)
      if (receita.precoVendaSugerido) financeiro.push(`Venda: R$ ${Number(receita.precoVendaSugerido).toFixed(2)}`)
      if (receita.lucroEstimado)      financeiro.push(`Lucro: R$ ${Number(receita.lucroEstimado).toFixed(2)}`)

      if (financeiro.length > 0) {
        doc.fillColor(CINZA_MEDIO).fontSize(9).font('Helvetica-Bold')
           .text(financeiro.join('   •   '), { align: 'center', width: contentWidth })
        doc.moveDown(0.8)
      }

      // ===========================
      // INGREDIENTES
      // ===========================
      doc.fillColor(VERMELHO).fontSize(13).font('Helvetica-Bold')
         .text('Ingredientes')
      doc.moveDown(0.3)

      for (const ing of (receita.ingredients ?? [])) {
        doc.fillColor(CINZA_ESCURO).fontSize(10).font('Helvetica')
           .text(`  •  ${ing.quantidade} ${ing.unidade} de ${ing.nome}`)
      }

      doc.moveDown(0.8)

      // ===========================
      // MODO DE PREPARO
      // ===========================
      doc.fillColor(VERMELHO).fontSize(13).font('Helvetica-Bold')
         .text('Modo de Preparo')
      doc.moveDown(0.3)

      for (let i = 0; i < (receita.steps ?? []).length; i++) {
        const step = receita.steps[i]

        doc.fillColor(CINZA_ESCURO).fontSize(11).font('Helvetica-Bold')
           .text(`${i + 1}. ${step.titulo}`)

        doc.fillColor('#4b5563').fontSize(10).font('Helvetica')
           .text(step.descricao, { indent: 15 })

        const extras: string[] = []
        if (step.tempoMinutos) extras.push(`${step.tempoMinutos} min`)
        if (step.temperatura)  extras.push(step.temperatura)
        if (extras.length > 0) {
          doc.fillColor('#9ca3af').fontSize(9).font('Helvetica')
             .text(extras.join(' • '), { indent: 15 })
        }

        if (step.dica) {
          doc.fillColor('#d97706').fontSize(9).font('Helvetica-Bold')
             .text(`Dica: ${step.dica}`, { indent: 15 })
        }

        doc.moveDown(0.4)
      }

      // ===========================
      // DICAS DE VENDA
      // ===========================
      if (receita.dicasVenda) {
        doc.moveDown(0.3)
        doc.fillColor('#92400e').fontSize(13).font('Helvetica-Bold')
           .text('Dicas de Venda')
        doc.moveDown(0.2)
        doc.fillColor('#78350f').fontSize(10).font('Helvetica')
           .text(receita.dicasVenda, { width: contentWidth })
      }

      // ===========================
      // RODAPE
      // ===========================
      const footerY = doc.page.height - 35
      doc.moveTo(50, footerY - 12).lineTo(pageWidth - 50, footerY - 12)
         .strokeColor(CINZA_CLARO).lineWidth(0.5).stroke()

      doc.fillColor(CINZA_MEDIO).fontSize(7).font('Helvetica')
         .text(
           `Visil Receitas  •  Uso exclusivo de ${usuario.nome} (${usuario.email})  •  ${new Date().toLocaleDateString('pt-BR')}`,
           50, footerY,
           { align: 'center', width: contentWidth },
         )

      doc.end()
    })
  },
}
