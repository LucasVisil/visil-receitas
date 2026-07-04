// ============================================================
// apps/api/scripts/seed-receitas.ts
// Adiciona todas as receitas iniciais ao banco do Visil Receitas
//
// COMO RODAR:
//   cd C:\Visil\visil-receitas\apps\api
//   npx tsx scripts/seed-receitas.ts
//
// ⚠️ ANTES DE RODAR: verifique os nomes dos models no seu schema.prisma
//    com `npx prisma studio`. Se os models tiverem nomes diferentes,
//    ajuste as variáveis MODEL_* abaixo.
// ============================================================

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// ⚠️ Ajuste aqui se os nomes dos models forem diferentes no seu schema.prisma
const DB = prisma as any
// Possíveis nomes: recipe_categories | categories | RecipeCategory
// Possíveis nomes: recipes | Recipe
// Possíveis nomes: recipe_ingredients | recipeIngredients
// Possíveis nomes: recipe_steps | recipeSteps

function toSlug(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

type Ing  = { o: number; q: string; u?: string; n: string }
type Step = { o: number; t: string; d: string; tm?: number; temp?: string }
type R = {
  id: string; cat: string; nome: string; porcoes: number
  dif: string; tempo: number; desc: string; dicas?: string
  gratis?: boolean; ings: Ing[]; steps: Step[]
}

// ============================================================
// DADOS DAS RECEITAS (64 novas — bolo de cenoura já existe)
// ============================================================
const RECEITAS: R[] = [

  // ============================
  // 🍽️  ALMOÇO  (cat007)
  // ============================
  {
    id:'rec002', cat:'cat007', nome:'Arroz Branco Soltinho',
    porcoes:4, dif:'facil', tempo:20,
    desc:'O acompanhamento clássico e indispensável. Técnica que garante um arroz bem soltinho, saboroso e perfeito para absorver o caldinho do feijão.',
    dicas:'Excelente para compor marmitas executivas. O custo de produção é baixíssimo, permitindo uma boa margem de lucro no combo do almoço.',
    ings:[
      {o:1,q:'1',u:'xicara',n:'arroz agulhinha'},
      {o:2,q:'2',u:'xicara',n:'água fervente'},
      {o:3,q:'2',u:'unidade',n:'dentes de alho picados'},
      {o:4,q:'2',u:'colher_sopa',n:'óleo ou azeite'},
      {o:5,q:'1',u:'colher_cha',n:'sal'},
    ],
    steps:[
      {o:1,t:'Refogar os temperos',d:'Em uma panela, aqueça o óleo e refogue o alho picado até começar a dourar levemente, sem queimar.',tm:2},
      {o:2,t:'Selar o arroz',d:'Adicione o arroz e refogue bem os grãos até que fiquem brilhantes e levemente opacos.',tm:3},
      {o:3,t:'Cozimento',d:'Despeje a água fervente e adicione o sal. Abaixe o fogo, tampe parcialmente a panela e cozinhe até a água secar. Desligue e deixe abafado por 5 minutos antes de soltar com um garfo.',tm:15},
    ]
  },
  {
    id:'rec003', cat:'cat007', nome:'Arroz Encorpado com Lentilha e Cebola Caramelizada',
    porcoes:4, dif:'facil', tempo:30,
    desc:'Uma variação nutritiva e robusta do arroz tradicional. A combinação da lentilha com a doçura da cebola traz uma textura rica e um sabor marcante para o prato.',
    dicas:'Ideal para cardápios de Prato do Dia ou marmitas vegetarianas premium. A aparência da cebola caramelizada valoriza muito a apresentação do prato.',
    ings:[
      {o:1,q:'1',u:'xicara',n:'arroz agulhinha'},
      {o:2,q:'1/2',u:'xicara',n:'lentilha seca'},
      {o:3,q:'3',u:'xicara',n:'água quente'},
      {o:4,q:'2',u:'unidade',n:'cebolas grandes fatiadas'},
      {o:5,q:'3',u:'colher_sopa',n:'azeite de oliva'},
      {o:6,q:'2',u:'unidade',n:'dentes de alho picados'},
      {o:7,q:'1',u:'colher_cha',n:'sal'},
      {o:8,q:'1',u:'pitada',n:'cominho (opcional)'},
    ],
    steps:[
      {o:1,t:'Cozinhar a lentilha',d:'Em uma panela com água, cozinhe a lentilha até que fique macia, mas ainda firme (al dente). Escorra e reserve.',tm:10},
      {o:2,t:'Caramelizar a cebola',d:'Aqueça 2 colheres de azeite em uma frigideira e refogue as cebolas fatiadas em fogo baixo, mexendo sempre, até ficarem bem douradas e adocicadas. Reserve.',tm:12},
      {o:3,t:'Finalizar o arroz',d:'Na panela principal, refogue o alho no restante do azeite, adicione o arroz e a lentilha cozida. Cubra com a água quente, tempere com sal e cominho. Cozinhe em fogo baixo até a água secar. Sirva com a cebola caramelizada por cima.',tm:15},
    ]
  },
  {
    id:'rec004', cat:'cat007', nome:'Feijão Carioca Simples e Caldoso',
    porcoes:6, dif:'facil', tempo:60,
    desc:'O feijão com gostinho de comida de mãe. Um preparo básico que garante grãos macios e um caldo grosso e bem temperado para o dia a dia.',
    dicas:'O feijão é a base da marmita brasileira. Oferecer um feijão com caldo bem grosso é o diferencial que fideliza o cliente no almoço diário.',
    ings:[
      {o:1,q:'2',u:'xicara',n:'feijão carioca'},
      {o:2,q:'6',u:'xicara',n:'água'},
      {o:3,q:'2',u:'unidade',n:'dentes de alho amassados'},
      {o:4,q:'1/2',u:'unidade',n:'cebola picada'},
      {o:5,q:'2',u:'colher_sopa',n:'óleo ou banha'},
      {o:6,q:'2',u:'unidade',n:'folhas de louro'},
      {o:7,q:'1',u:'colher_sobremesa',n:'sal'},
    ],
    steps:[
      {o:1,t:'Cozimento sob pressão',d:'Coloque o feijão (previamente deixado de molho) na panela de pressão com a água e as folhas de louro. Cozinhe por 25 a 30 minutos após pegar pressão.',tm:30},
      {o:2,t:'Refogar o tempero',d:'Em uma frigideira à parte, aqueça o óleo e doure a cebola e o alho. Pegue uma concha dos grãos do feijão cozido, amasse-os na frigideira e misture ao refogado para criar um purê.',tm:5},
      {o:3,t:'Engrossar o caldo',d:'Despeje o refogado de volta na panela com o restante do feijão. Adicione o sal e deixe ferver em fogo médio, com a panela destampada, até que o caldo engrosse e fique no ponto desejado.',tm:10},
    ]
  },
  {
    id:'rec005', cat:'cat007', nome:'Feijão Encorpado com Linguiça e Bacon',
    porcoes:6, dif:'facil', tempo:70,
    desc:'Uma versão robusta e muito saborosa do feijão tradicional. O defumado do bacon e da linguiça cria um caldo rico e aromático, transformando o feijão no protagonista do prato.',
    dicas:'Este feijão pode ser vendido como Feijão Especial com valor agregado maior. É uma excelente opção para marmitas de sexta-feira ou finais de semana.',
    ings:[
      {o:1,q:'2',u:'xicara',n:'feijão carioca ou preto'},
      {o:2,q:'100',u:'grama',n:'bacon picado'},
      {o:3,q:'1',u:'unidade',n:'linguiça calabresa em cubos'},
      {o:4,q:'2',u:'unidade',n:'dentes de alho amassados'},
      {o:5,q:'1',u:'unidade',n:'cebola picada'},
      {o:6,q:'2',u:'unidade',n:'folhas de louro'},
      {o:7,q:'1',u:'colher_cha',n:'páprica defumada'},
      {o:8,q:'1',u:'colher_sobremesa',n:'sal'},
    ],
    steps:[
      {o:1,t:'Cozinhar o feijão',d:'Coloque o feijão na panela de pressão com as folhas de louro e a água. Cozinhe por 30 minutos após iniciar a pressão. Reserve.',tm:30},
      {o:2,t:'Fritar os defumados',d:'Em uma panela grande, frite o bacon e a calabresa na própria gordura até dourarem. Adicione a cebola e o alho e refogue bem.',tm:10},
      {o:3,t:'Apurar o sabor',d:'Despeje o feijão cozido (com o caldo) na panela dos defumados. Adicione o sal e a páprica. Deixe ferver em fogo médio até que o caldo fique bem grosso e os sabores integrados.',tm:15},
    ]
  },
  {
    id:'rec006', cat:'cat007', nome:'Frango Assado com Batatas e Ervas',
    porcoes:5, dif:'facil', tempo:90,
    desc:'Frango suculento por dentro e com a pele dourada, acompanhado de batatas que cozinham no próprio suco da carne. Um clássico que traz praticidade e muito aroma.',
    dicas:'Prato de alto valor visual para fotos em redes sociais. Pode ser vendido em porções individuais com arroz e farofa, sendo um dos itens mais lucrativos para domingos.',
    ings:[
      {o:1,q:'1500',u:'grama',n:'sobrecoxas ou coxas de frango'},
      {o:2,q:'4',u:'unidade',n:'batatas médias cortadas em canoa'},
      {o:3,q:'3',u:'unidade',n:'dentes de alho amassados'},
      {o:4,q:'1',u:'unidade',n:'limão (suco)'},
      {o:5,q:'3',u:'colher_sopa',n:'azeite de oliva'},
      {o:6,q:'1',u:'colher_sopa',n:'maionese (segredo para dourar)'},
      {o:7,q:'1',u:'colher_sopa',n:'sal'},
      {o:8,q:'1',u:'colher_cha',n:'colorau e alecrim'},
    ],
    steps:[
      {o:1,t:'Marinar o frango',d:'Em uma tigela, tempere o frango com o alho, limão, sal, colorau, alecrim e a maionese. Deixe descansar na geladeira para pegar sabor.',tm:20},
      {o:2,t:'Preparar a assadeira',d:'Coloque o frango em uma assadeira e espalhe as batatas nos espaços vazios. Regue as batatas com um pouco de azeite e sal. Cubra com papel-alumínio.',tm:10},
      {o:3,t:'Assar',d:'Leve ao forno preaquecido a 200°C por 30 minutos com papel-alumínio. Retire o papel e deixe assar por mais 30 minutos ou até dourar bem.',tm:60,temp:'200°C'},
    ]
  },
  {
    id:'rec007', cat:'cat007', nome:'Frango na Panela com Molho Caseiro',
    porcoes:4, dif:'facil', tempo:40,
    desc:'Frango cozido lentamente na panela, resultando em uma carne que solta do osso e um molho dourado e encorpado. Perfeito para acompanhar um arroz branco.',
    dicas:'O frango de panela é a estrela do almoço comercial por ser suculento mesmo após o reaquecimento. Sirva com uma porção de quiabo ou polenta para agregar valor.',
    ings:[
      {o:1,q:'1000',u:'grama',n:'coxas e sobrecoxas de frango'},
      {o:2,q:'2',u:'unidade',n:'dentes de alho amassados'},
      {o:3,q:'1',u:'unidade',n:'cebola grande picada'},
      {o:4,q:'2',u:'unidade',n:'tomates picados (sem semente)'},
      {o:5,q:'2',u:'colher_sopa',n:'óleo'},
      {o:6,q:'1',u:'colher_sobremesa',n:'colorau'},
      {o:7,q:'1',u:'colher_cha',n:'sal'},
      {o:8,q:'1/2',u:'xicara',n:'cheiro-verde picado'},
    ],
    steps:[
      {o:1,t:'Selar o frango',d:'Em uma panela larga, aqueça o óleo e doure os pedaços de frango de todos os lados até que fiquem bem corados.',tm:10},
      {o:2,t:'Refogar os temperos',d:'Afaste o frango para o lado na mesma panela e adicione a cebola, o alho e o tomate. Refogue até que os vegetais murchem e comecem a criar um fundinho de panela.',tm:5},
      {o:3,t:'Cozimento',d:'Adicione o colorau e o sal. Coloque meia xícara de água, tampe a panela e deixe cozinhar em fogo baixo. Mexa ocasionalmente até o frango ficar macio e o molho engrossar. Finalize com cheiro-verde.',tm:25},
    ]
  },
  {
    id:'rec008', cat:'cat007', nome:'Carne Moída Soltinha com Legumes',
    porcoes:4, dif:'facil', tempo:25,
    desc:'Uma receita versátil e rápida. A carne fica bem soltinha e temperada, ideal para recheios, para comer com arroz ou para compor marmitas práticas.',
    dicas:'A carne moída é o coringa das marmitas econômicas. Varie os legumes (batata, vagem ou abobrinha) para oferecer um cardápio diferente a cada dia sem aumentar o custo.',
    ings:[
      {o:1,q:'500',u:'grama',n:'acém ou patinho moído'},
      {o:2,q:'1',u:'unidade',n:'cebola pequena picada'},
      {o:3,q:'2',u:'unidade',n:'dentes de alho picados'},
      {o:4,q:'1',u:'unidade',n:'cenoura média em cubinhos'},
      {o:5,q:'1/2',u:'xicara',n:'milho ou ervilha'},
      {o:6,q:'2',u:'colher_sopa',n:'óleo'},
      {o:7,q:'1',u:'colher_cha',n:'sal'},
      {o:8,q:'1',u:'pitada',n:'pimenta-do-reino e colorau'},
    ],
    steps:[
      {o:1,t:'Refogar a carne',d:'Aqueça o óleo em uma panela e adicione a carne moída. Mexa bem e vá quebrando os grumos até que a carne perca a cor avermelhada e fique soltinha.',tm:10},
      {o:2,t:'Temperar',d:'Adicione a cebola e o alho. Refogue até a cebola murchar. Acrescente o sal, o colorau e a pimenta-do-reino, misturando bem para a carne absorver os sabores.',tm:5},
      {o:3,t:'Cozinhar com legumes',d:'Adicione a cenoura e o milho. Coloque um pouquinho de água (apenas para não grudar), tampe a panela e deixe cozinhar em fogo baixo até a cenoura ficar macia.',tm:10},
    ]
  },
  {
    id:'rec009', cat:'cat007', nome:'Carne Assada Suculenta no Forno',
    porcoes:6, dif:'medio', tempo:100,
    desc:'Um corte de carne assado lentamente até ficar macio, com um exterior dourado e interior rosado. Perfeita para almoços de domingo em família.',
    dicas:'A carne assada é um prato nobre para marmitas premium. Fatie finamente e sirva com o próprio molho que restou na assadeira para garantir a suculência na entrega.',
    ings:[
      {o:1,q:'1500',u:'grama',n:'peça de maminha ou fraldinha'},
      {o:2,q:'4',u:'unidade',n:'dentes de alho amassados'},
      {o:3,q:'2',u:'colher_sopa',n:'manteiga em ponto de pomada'},
      {o:4,q:'1',u:'colher_sopa',n:'sal grosso'},
      {o:5,q:'1',u:'colher_cha',n:'pimenta-do-reino'},
      {o:6,q:'1',u:'unidade',n:'cebola cortada em pétalas'},
      {o:7,q:'1',u:'unidade',n:'ramo de alecrim'},
    ],
    steps:[
      {o:1,t:'Temperar a peça',d:'Faça pequenos furos na carne e esfregue o alho, o sal grosso, a pimenta e a manteiga por toda a superfície da peça.',tm:10},
      {o:2,t:'Selar e preparar',d:'Coloque a carne em uma assadeira sobre uma cama de pétalas de cebola e o ramo de alecrim. Cubra bem com papel-alumínio, com o lado brilhante voltado para dentro.',tm:5},
      {o:3,t:'Assar',d:'Leve ao forno preaquecido a 200°C por 60 minutos. Retire o papel-alumínio e deixe assar por mais 20 a 30 minutos para dourar a superfície. Deixe descansar 5 minutos antes de fatiar.',tm:85,temp:'200°C'},
    ]
  },
  {
    id:'rec010', cat:'cat007', nome:'Carne de Panela com Batatas Clássica',
    porcoes:5, dif:'facil', tempo:50,
    desc:'Carne extremamente macia que desmancha na boca, com um molho ferrugem encorpado e batatas que absorvem todo o sabor do cozimento.',
    dicas:'Prato com excelente custo-benefício. O acém é um corte econômico que, na pressão, ganha textura de carne nobre. Sirva com arroz branco e farofa.',
    ings:[
      {o:1,q:'800',u:'grama',n:'acém ou coxão duro em cubos'},
      {o:2,q:'3',u:'unidade',n:'batatas médias em pedaços grandes'},
      {o:3,q:'1',u:'unidade',n:'cebola grande picada'},
      {o:4,q:'3',u:'unidade',n:'dentes de alho amassados'},
      {o:5,q:'2',u:'colher_sopa',n:'extrato de tomate'},
      {o:6,q:'2',u:'colher_sopa',n:'óleo'},
      {o:7,q:'1',u:'colher_sobremesa',n:'sal'},
      {o:8,q:'1',u:'unidade',n:'folha de louro'},
    ],
    steps:[
      {o:1,t:'Selar a carne',d:'Na panela de pressão, aqueça o óleo e doure os cubos de carne aos poucos para não soltar água. É esse dourado que dará cor ao molho.',tm:10},
      {o:2,t:'Cozimento na pressão',d:'Adicione a cebola, o alho, o sal, o louro e o extrato de tomate. Cubra com água (cerca de 2 dedos acima da carne). Feche a panela e, após pegar pressão, cozinhe por 30 minutos.',tm:30},
      {o:3,t:'Finalizar com batatas',d:'Retire a pressão, abra a panela e adicione as batatas. Cozinhe com a panela aberta até que as batatas fiquem macias e o molho reduza e engrosse.',tm:10},
    ]
  },
  {
    id:'rec011', cat:'cat007', nome:'Macarrão Rápido ao Alho e Óleo com Ervas',
    porcoes:2, dif:'facil', tempo:15,
    desc:'A solução perfeita para quem tem pressa, mas não abre mão do sabor. Um prato leve, aromático e que fica pronto no tempo de cozimento da massa.',
    dicas:'Prato de margem altíssima por utilizar poucos ingredientes. Pode ser vendido como opção Express ou acompanhamento para o frango grelhado.',
    ings:[
      {o:1,q:'250',u:'grama',n:'macarrão (espaguete ou parafuso)'},
      {o:2,q:'3',u:'unidade',n:'dentes de alho fatiados finamente'},
      {o:3,q:'1/4',u:'xicara',n:'azeite de oliva ou manteiga'},
      {o:4,q:'1',u:'pitada',n:'pimenta calabresa (opcional)'},
      {o:5,q:'1',u:'colher_cha',n:'sal'},
      {o:6,q:'1/2',u:'xicara',n:'queijo ralado ou salsinha picada'},
    ],
    steps:[
      {o:1,t:'Cozinhar a massa',d:'Coloque o macarrão em uma panela com água fervente e sal. Cozinhe pelo tempo indicado na embalagem até ficar al dente.',tm:8},
      {o:2,t:'Dourar o alho',d:'Enquanto a massa cozinha, aqueça o azeite em uma frigideira grande e doure o alho em fogo baixo até que fique levemente dourado. Cuidado para não queimar e amargar.',tm:4},
      {o:3,t:'Finalização',d:'Escorra o macarrão e jogue-o diretamente na frigideira com o alho. Misture bem para envolver os fios no azeite, adicione a pimenta e finalize com o queijo ou salsinha.',tm:3},
    ]
  },
  {
    id:'rec012', cat:'cat007', nome:'Macarrão Encorpado ao Molho Bolonhesa Caseiro',
    porcoes:4, dif:'facil', tempo:25,
    desc:'Uma massa suculenta com um molho de tomate rico em carne e temperos. O segredo está no tempo de apuração do molho para garantir uma textura densa que adere perfeitamente ao macarrão.',
    dicas:'O macarrão encorpado é um dos pratos mais vendidos em deliverys. Para aumentar o ticket médio, ofereça uma porção extra de queijo parmesão ralado na hora ou uma fatia de pão de alho.',
    ings:[
      {o:1,q:'350',u:'grama',n:'macarrão (tipo penne ou talharim)'},
      {o:2,q:'300',u:'grama',n:'carne moída (patinho ou acém)'},
      {o:3,q:'1',u:'unidade',n:'sachê de molho de tomate (340g)'},
      {o:4,q:'1/2',u:'unidade',n:'cebola picada'},
      {o:5,q:'2',u:'unidade',n:'dentes de alho amassados'},
      {o:6,q:'1',u:'colher_sopa',n:'azeite'},
      {o:7,q:'1',u:'colher_cha',n:'açúcar (para tirar a acidez)'},
      {o:8,q:'1',u:'colher_cha',n:'sal e orégano'},
    ],
    steps:[
      {o:1,t:'Cozinhar a massa',d:'Cozinhe o macarrão em água fervente com sal até ficar al dente. Reserve uma concha da água do cozimento antes de escorrer.',tm:10},
      {o:2,t:'Preparar o molho',d:'Em uma panela, doure a carne moída no azeite até secar a água. Adicione a cebola e o alho e refogue bem. Despeje o molho de tomate, o açúcar, o sal, o orégano e a água do cozimento reservada.',tm:10},
      {o:3,t:'Finalização',d:'Deixe o molho apurar em fogo baixo até engrossar. Misture o macarrão escorrido diretamente na panela do molho para que a massa absorva todo o sabor.',tm:5},
    ]
  },

  // ============================
  // 🎂  DOCES E SOBREMESAS  (cat001)
  // ============================
  {
    id:'rec013', cat:'cat001', nome:'Bolo de Fubá Fofinho da Vovó',
    porcoes:10, dif:'facil', tempo:50,
    desc:'Um bolo com textura leve, sabor de infância e o aroma inconfundível do fubá. Perfeito para acompanhar um café fresquinho no meio da tarde.',
    dicas:'O bolo de fubá é um item de baixo custo e alta procura. Venda o bolo inteiro em embalagens transparentes ou fatias individuais. O toque da erva-doce agrega um valor artesanal que os clientes adoram.',
    ings:[
      {o:1,q:'3',u:'unidade',n:'ovos'},
      {o:2,q:'1',u:'xicara',n:'óleo'},
      {o:3,q:'1',u:'xicara',n:'leite'},
      {o:4,q:'1',u:'xicara',n:'açúcar'},
      {o:5,q:'1',u:'xicara',n:'fubá fino'},
      {o:6,q:'1',u:'xicara',n:'farinha de trigo'},
      {o:7,q:'1',u:'colher_sopa',n:'fermento em pó'},
      {o:8,q:'1',u:'colher_cha',n:'erva-doce (opcional)'},
    ],
    steps:[
      {o:1,t:'Bater a base',d:'No liquidificador, bata os ovos, o açúcar, o óleo e o leite até obter uma mistura homogênea.',tm:5},
      {o:2,t:'Misturar os secos',d:'Transfira o líquido para uma tigela e adicione o fubá e a farinha de trigo peneirados. Misture delicadamente com um batedor de arame. Por fim, adicione o fermento e a erva-doce.',tm:5},
      {o:3,t:'Assar',d:'Despeje a massa em uma forma com furo central, untada e enfarinhada. Leve ao forno preaquecido a 180°C por cerca de 40 minutos ou até dourar.',tm:40,temp:'180°C'},
    ]
  },
  {
    id:'rec014', cat:'cat001', nome:'Bolo de Milho de Liquidificador Tipo Pamonha',
    porcoes:10, dif:'facil', tempo:50,
    desc:'Um bolo extremamente úmido e cremoso que já sai praticamente pronto do liquidificador. Tem aquele sabor autêntico do milho verde e uma textura que derrete na boca.',
    dicas:'Por ser um bolo mais úmido, ele se destaca dos bolos secos comuns. É um campeão de vendas em épocas festivas (como Festa Junina), mas tem saída garantida o ano todo para o café da manhã.',
    ings:[
      {o:1,q:'1',u:'lata',n:'milho verde (escorra a água)'},
      {o:2,q:'1',u:'lata',n:'leite integral (medida da lata)'},
      {o:3,q:'1',u:'lata',n:'açúcar (medida da lata)'},
      {o:4,q:'1/2',u:'lata',n:'óleo (medida da lata)'},
      {o:5,q:'1',u:'lata',n:'flocão de milho (medida da lata)'},
      {o:6,q:'3',u:'unidade',n:'ovos'},
      {o:7,q:'1',u:'colher_sopa',n:'fermento em pó'},
      {o:8,q:'50',u:'grama',n:'coco ralado (opcional)'},
    ],
    steps:[
      {o:1,t:'Bater a massa',d:'No liquidificador, coloque o milho, o leite, o açúcar, o óleo, os ovos e o flocão. Bata bem por cerca de 3 a 5 minutos até a mistura ficar bem homogênea.',tm:5},
      {o:2,t:'Finalizar a mistura',d:'Adicione o fermento e o coco ralado. Use a função pulsar do liquidificador apenas para misturar esses ingredientes sem triturar totalmente o coco.',tm:2},
      {o:3,t:'Assar',d:'Despeje a massa (que é bem líquida, é normal) em uma forma untada com margarina e polvilhada com açúcar ou fubá. Asse em forno preaquecido a 180°C por 40 a 45 minutos.',tm:43,temp:'180°C'},
    ]
  },
  {
    id:'rec015', cat:'cat001', nome:'Pudim de Leite Condensado Clássico Sem Furinhos',
    porcoes:8, dif:'facil', tempo:95,
    desc:'O favorito de todos. Um pudim sedoso, brilhante e com uma calda de caramelo perfeita. Esta receita foca na textura cremosa que derrete na boca.',
    dicas:'O pudim é a sobremesa mais pedida em restaurantes. Para vender, utilize embalagens individuais forneáveis ou desenforme em pratos descartáveis rígidos para manter a apresentação impecável.',
    ings:[
      {o:1,q:'1',u:'lata',n:'leite condensado'},
      {o:2,q:'2',u:'lata',n:'leite integral (medida da lata)'},
      {o:3,q:'3',u:'unidade',n:'ovos'},
      {o:4,q:'1',u:'xicara',n:'açúcar (para a calda)'},
      {o:5,q:'1/2',u:'xicara',n:'água quente (para a calda)'},
    ],
    steps:[
      {o:1,t:'Preparar a calda',d:'Derreta o açúcar em uma panela até virar um caramelo dourado. Adicione a água quente com cuidado e mexa até dissolver os torrões. Espalhe na forma de pudim e reserve.',tm:10},
      {o:2,t:'Bater o pudim',d:'Bata no liquidificador o leite condensado, o leite e os ovos. Dica: bata pouco ou passe a mistura por uma peneira para evitar bolhas de ar e garantir que fique sem furinhos.',tm:5},
      {o:3,t:'Assar em banho-maria',d:'Despeje na forma caramelizada. Cubra com papel-alumínio e asse em forno a 180°C dentro de uma assadeira com água (banho-maria) por cerca de 1 hora e 20 minutos. Deixe esfriar e leve à geladeira.',tm:80,temp:'180°C'},
    ]
  },
  {
    id:'rec016', cat:'cat001', nome:'Mousse de Maracujá Aerada',
    porcoes:6, dif:'facil', tempo:15,
    desc:'Uma sobremesa refrescante, com o equilíbrio perfeito entre o doce e o azedinho da fruta. Feita com apenas 3 ingredientes básicos, fica com uma textura leve e cheia de bolhas de ar.',
    dicas:'A mousse de maracujá é um sucesso em potinhos de 100ml a 150ml. O custo é muito baixo e o apelo visual da fruta fresca por cima ajuda a vender rapidamente em vitrines ou balcões.',
    ings:[
      {o:1,q:'1',u:'lata',n:'leite condensado'},
      {o:2,q:'1',u:'caixa',n:'creme de leite'},
      {o:3,q:'1',u:'xicara',n:'suco concentrado de maracujá (puro)'},
      {o:4,q:'1',u:'unidade',n:'polpa de maracujá com sementes (para decorar)'},
    ],
    steps:[
      {o:1,t:'Bater o creme',d:'No liquidificador, coloque o leite condensado e o creme de leite. Bata por 2 minutos para homogeneizar e dar leveza.',tm:2},
      {o:2,t:'Adicionar o sabor',d:'Com o liquidificador ligado, vá despejando o suco de maracujá aos poucos. O creme vai engrossar instantaneamente devido à acidez da fruta.',tm:3},
      {o:3,t:'Finalização e geladeira',d:'Transfira para uma travessa ou tacinhas individuais. Espalhe a polpa natural por cima para decorar e leve à geladeira por no mínimo 3 horas para ganhar consistência.',tm:10},
    ]
  },

  // ============================
  // 🍟  AIR FRYER  (cat008)
  // ============================
  {
    id:'rec017', cat:'cat008', nome:'Batata Frita Crocante e Sequinha na Air Fryer',
    porcoes:3, dif:'facil', tempo:20,
    desc:'O segredo para uma batata frita perfeita na Air Fryer, com exterior crocante e interior macio, usando o mínimo de óleo. Uma alternativa muito mais saudável e sem sujeira.',
    dicas:'A batata frita é o acompanhamento número 1. Para vender, ofereça com molhos artesanais (maionese temperada ou ketchup de goiabada) em porções individuais para viagem.',
    ings:[
      {o:1,q:'3',u:'unidade',n:'batatas médias (tipo Asterix são melhores)'},
      {o:2,q:'1',u:'colher_sopa',n:'azeite ou óleo'},
      {o:3,q:'1',u:'colher_cha',n:'sal'},
      {o:4,q:'1',u:'pitada',n:'páprica ou alecrim (opcional)'},
    ],
    steps:[
      {o:1,t:'Preparar as batatas',d:'Descasque e corte as batatas em palitos uniformes. Deixe-as de molho em água gelada por 15 minutos, escorra e seque muito bem com um pano limpo.',tm:15},
      {o:2,t:'Temperar',d:'Em uma tigela, misture as batatas secas com o óleo e os temperos de sua preferência, garantindo que todos os palitos fiquem levemente untados.',tm:2},
      {o:3,t:'Fritar na Air Fryer',d:'Pré-aqueça a Air Fryer a 200°C. Coloque as batatas no cesto e asse por 15 a 20 minutos. Abra o cesto e sacuda na metade do tempo para dourarem por igual.',tm:20,temp:'200°C'},
    ]
  },
  {
    id:'rec018', cat:'cat008', nome:'Frango Empanado Crocante Sem Fritura',
    porcoes:4, dif:'facil', tempo:25,
    desc:'Pedaços de frango extremamente crocantes por fora e suculentos por dentro. O uso da Air Fryer garante aquela textura de fritura profissional sem a necessidade de imersão no óleo.',
    dicas:'Perfeito para vender como Nuggets Artesanais ou petiscos em porções. Acompanha muito bem molhos como barbecue ou mostarda e mel, agregando valor ao produto final.',
    ings:[
      {o:1,q:'500',u:'grama',n:'peito de frango em tiras ou cubos'},
      {o:2,q:'1',u:'xicara',n:'farinha panko ou de rosca'},
      {o:3,q:'1/2',u:'xicara',n:'queijo parmesão ralado'},
      {o:4,q:'2',u:'unidade',n:'ovos batidos'},
      {o:5,q:'1',u:'colher_cha',n:'sal, alho em pó e páprica'},
      {o:6,q:'1',u:'pitada',n:'azeite para borrifar'},
    ],
    steps:[
      {o:1,t:'Temperar e preparar',d:'Tempere o frango com sal, alho e páprica. Em um prato, misture a farinha com o parmesão. Em outro, coloque os ovos batidos.',tm:5},
      {o:2,t:'Empanar',d:'Passe cada pedaço de frango no ovo e, em seguida, na mistura de farinha, pressionando bem para o empanado grudar.',tm:10},
      {o:3,t:'Assar na Air Fryer',d:'Coloque no cesto da Air Fryer preaquecida a 200°C, sem sobrepor os pedaços. Borrifar um pouco de azeite ajuda na cor. Asse por 10 a 15 minutos, virando na metade do tempo.',tm:15,temp:'200°C'},
    ]
  },
  {
    id:'rec019', cat:'cat008', nome:'Pastel na Air Fryer Sequinho e Crocante',
    porcoes:4, dif:'facil', tempo:15,
    desc:'Uma forma muito mais prática e saudável de saborear um pastel. Ele fica com uma textura levemente folheada, bem sequinho e sem aquela gordura característica da fritura por imersão.',
    dicas:'O pastel na Air Fryer tem um apelo enorme para o público que busca opções fit ou menos calóricas. Venda em combos de 3 ou 5 unidades como um lanche rápido e diferenciado.',
    ings:[
      {o:1,q:'1',u:'unidade',n:'rolo de massa de pastel pronta'},
      {o:2,q:'200',u:'grama',n:'queijo muçarela ou recheio de sua preferência'},
      {o:3,q:'1',u:'unidade',n:'gema de ovo (para pincelar)'},
      {o:4,q:'1',u:'colher_sobremesa',n:'azeite ou óleo'},
    ],
    steps:[
      {o:1,t:'Montar os pastéis',d:'Corte a massa no tamanho desejado, coloque o recheio no centro e feche as bordas com um garfo, certificando-se de que estejam bem seladas para não vazar.',tm:10},
      {o:2,t:'Preparar para assar',d:'Pincele a parte superior dos pastéis com uma mistura de gema de ovo e um fio de azeite. Isso garantirá que fiquem dourados e com aparência apetitosa.',tm:2},
      {o:3,t:'Assar na Air Fryer',d:'Pré-aqueça a Air Fryer a 200°C. Coloque os pastéis no cesto (sem amontoar) e asse por cerca de 7 a 10 minutos, ou até que fiquem bem dourados e estufadinhos.',tm:8,temp:'200°C'},
    ]
  },
  {
    id:'rec020', cat:'cat008', nome:'Filé de Peixe Gratinado na Air Fryer',
    porcoes:2, dif:'facil', tempo:20,
    desc:'Uma forma rápida e limpa de preparar peixe. O resultado é um filé suculento, levemente dourado por fora e que mantém todas as propriedades nutritivas sem desmanchar.',
    dicas:'O peixe na Air Fryer é ideal para Marmitas Fitness. Como o preparo não leva gordura excessiva, ele atrai o público que busca alimentação saudável e rápida para o dia a dia.',
    ings:[
      {o:1,q:'2',u:'unidade',n:'filés de peixe (tilápia, merluza ou pescada)'},
      {o:2,q:'1',u:'unidade',n:'limão (suco)'},
      {o:3,q:'1',u:'colher_sopa',n:'azeite de oliva'},
      {o:4,q:'1',u:'colher_cha',n:'sal e pimenta-do-reino'},
      {o:5,q:'1/2',u:'colher_cha',n:'páprica defumada'},
      {o:6,q:'1',u:'colher_sopa',n:'queijo parmesão ralado (opcional)'},
    ],
    steps:[
      {o:1,t:'Temperar o peixe',d:'Seque bem os filés com papel toalha. Tempere ambos os lados com o suco de limão, sal, pimenta-do-reino e a páprica. Deixe marinar por alguns minutos.',tm:5},
      {o:2,t:'Preparar o cesto',d:'Pincele o fundo do cesto da Air Fryer com azeite ou utilize um pedaço de papel antiaderente próprio para Air Fryer (com furos) para evitar que o peixe grude.',tm:2},
      {o:3,t:'Assar',d:'Coloque os filés no cesto preaquecido a 180°C. Se desejar, salpique o parmesão por cima. Asse por 10 a 12 minutos até que a carne esteja opaca e firme.',tm:12,temp:'180°C'},
    ]
  },
  {
    id:'rec021', cat:'cat008', nome:'Bolo Formigueiro na Air Fryer',
    porcoes:6, dif:'facil', tempo:25,
    desc:'Um bolo prático para quem quer rapidez e porções menores. A circulação de ar da Air Fryer cria uma casquinha crocante por fora, mantendo o interior fofinho e cheio de chocolate.',
    dicas:'O bolo na Air Fryer é perfeito para vendas de Bolo Caseirinho em tamanhos pequenos. Economiza gás e energia, permitindo uma produção rápida sob demanda para café da tarde.',
    ings:[
      {o:1,q:'2',u:'unidade',n:'ovos'},
      {o:2,q:'1/2',u:'xicara',n:'óleo'},
      {o:3,q:'1/2',u:'xicara',n:'leite'},
      {o:4,q:'1',u:'xicara',n:'açúcar'},
      {o:5,q:'1.5',u:'xicara',n:'farinha de trigo'},
      {o:6,q:'1/2',u:'xicara',n:'granulado de chocolate'},
      {o:7,q:'1',u:'colher_sopa',n:'fermento em pó'},
    ],
    steps:[
      {o:1,t:'Bater a massa',d:'Em uma tigela, bata os ovos com o açúcar até espumar. Adicione o óleo e o leite, misturando bem. Vá incorporando a farinha de trigo aos poucos até ficar homogêneo.',tm:5},
      {o:2,t:'Adicionar os detalhes',d:'Misture delicadamente o chocolate granulado e o fermento em pó. Despeje em uma forma de alumínio ou silicone que caiba dentro do cesto da sua Air Fryer (previamente untada).',tm:3},
      {o:3,t:'Assar',d:'Pré-aqueça a Air Fryer a 160°C. Coloque a forma no cesto e asse por 15 a 20 minutos. Faça o teste do palito para garantir que o centro esteja cozido.',tm:20,temp:'160°C'},
    ]
  },
  {
    id:'rec022', cat:'cat008', nome:'Pudim de Leite Rápido na Air Fryer',
    porcoes:4, dif:'facil', tempo:40,
    desc:'O pudim perfeito em uma versão muito mais rápida que o forno tradicional. A textura fica idêntica à clássica: sedosa, cremosa e com aquela calda dourada irresistível.',
    dicas:'Como o preparo é rápido, você pode produzir várias unidades por dia com baixo consumo de energia. Venda como Pudim Individual ou em porções para sobremesas de almoço.',
    ings:[
      {o:1,q:'1/2',u:'lata',n:'leite condensado'},
      {o:2,q:'1',u:'lata',n:'leite integral (medida da lata)'},
      {o:3,q:'2',u:'unidade',n:'ovos'},
      {o:4,q:'1/2',u:'xicara',n:'açúcar (para a calda)'},
      {o:5,q:'1/4',u:'xicara',n:'água (para a calda)'},
    ],
    steps:[
      {o:1,t:'Caramelizar a forma',d:'Prepare a calda de açúcar e água em uma panela e espalhe em uma forma que caiba na sua Air Fryer (geralmente formas de 15 a 18cm).',tm:10},
      {o:2,t:'Bater a massa',d:'Bata o leite condensado, o leite e os ovos no liquidificador por apenas 1 minuto (para evitar muitas bolhas). Despeje na forma caramelizada e cubra bem com papel-alumínio.',tm:5},
      {o:3,t:'Assar na Air Fryer',d:'Coloque a forma no cesto da Air Fryer (não precisa de banho-maria). Asse a 160°C por cerca de 25 a 30 minutos. Deixe esfriar e leve à geladeira antes de desenformar.',tm:30,temp:'160°C'},
    ]
  },

  // ============================
  // 💰  RECEITAS ECONÔMICAS  (cat009)
  // ============================
  {
    id:'rec023', cat:'cat009', nome:'Almoço de Frigideira Omelete de Macarrão',
    porcoes:4, dif:'facil', tempo:30,
    desc:'Uma refeição completa e deliciosa que utiliza ingredientes básicos e baratos. É a solução perfeita para um almoço nutritivo, rápido e com custo baixíssimo por pessoa.',
    dicas:'Este prato tem um custo de produção baixíssimo (menos de R$20 para a receita toda). Pode ser fatiado e vendido em marmitas de baixo custo para trabalhadores e estudantes.',
    ings:[
      {o:1,q:'250',u:'grama',n:'macarrão cozido (sobras ou novo)'},
      {o:2,q:'4',u:'unidade',n:'ovos'},
      {o:3,q:'1',u:'unidade',n:'cebola pequena picada'},
      {o:4,q:'1',u:'unidade',n:'tomate picado'},
      {o:5,q:'1/2',u:'xicara',n:'queijo ralado ou sobras de frios'},
      {o:6,q:'1',u:'colher_sopa',n:'óleo ou margarina'},
      {o:7,q:'1',u:'pitada',n:'sal e orégano'},
    ],
    steps:[
      {o:1,t:'Preparar a base',d:'Em uma tigela, bata os ovos com o sal e o orégano. Adicione a cebola, o tomate, o queijo (ou frios) e misture bem.',tm:5},
      {o:2,t:'Misturar o macarrão',d:'Adicione o macarrão já cozido à mistura de ovos e envolva todos os fios até que fiquem bem cobertos pelo líquido.',tm:3},
      {o:3,t:'Dourar na frigideira',d:'Aqueça o óleo em uma frigideira grande. Despeje a mistura e deixe cozinhar em fogo baixo com a panela tampada por 10 minutos. Vire com a ajuda de um prato e doure o outro lado por mais 5 minutos.',tm:15},
    ]
  },
  {
    id:'rec024', cat:'cat009', nome:'Sopa de Fubá com Ovos e Couve',
    porcoes:4, dif:'facil', tempo:25,
    desc:'Uma janta reconfortante, nutritiva e extremamente barata. Conhecida em muitas regiões como canja de pobre ou sinfonia, ela sacia a fome com ingredientes que todo mundo tem na despensa.',
    dicas:'Excelente para ser vendida em potes térmicos em noites frias. O custo por porção é mínimo, permitindo um preço de venda muito competitivo e atrativo para famílias que buscam economia.',
    ings:[
      {o:1,q:'1',u:'xicara',n:'fubá mimoso'},
      {o:2,q:'1.5',u:'litro',n:'água ou caldo de legumes'},
      {o:3,q:'3',u:'unidade',n:'ovos'},
      {o:4,q:'1',u:'unidade',n:'maço de couve cortada fininha'},
      {o:5,q:'2',u:'unidade',n:'dentes de alho amassados'},
      {o:6,q:'1',u:'colher_sopa',n:'óleo'},
      {o:7,q:'1',u:'colher_cha',n:'sal e colorau'},
    ],
    steps:[
      {o:1,t:'Refogar o tempero',d:'Em uma panela grande, aqueça o óleo e doure o alho com o colorau. Adicione a água (reserve um copo para dissolver o fubá) e o sal. Deixe ferver.',tm:5},
      {o:2,t:'Cozinhar o fubá',d:'Dissolva o fubá no copo de água reservado (para não empelotar) e despeje na panela fervendo. Mexa sem parar até engrossar. Cozinhe em fogo baixo.',tm:15},
      {o:3,t:'Finalização',d:'Quebre os ovos diretamente no caldo quente e deixe cozinhar inteiros (sem mexer muito). Por fim, adicione a couve, desligue o fogo e tampe para murchar.',tm:5},
    ]
  },
  {
    id:'rec025', cat:'cat009', nome:'Arroz de Forno Tudo Dentro Aproveitamento',
    porcoes:4, dif:'facil', tempo:20,
    desc:'A melhor maneira de transformar as sobras de arroz de ontem em uma refeição nova, cremosa e irresistível. Evita o desperdício e garante um prato colorido e completo.',
    dicas:'O aproveitamento de sobras é a alma do lucro em rotisserias. Você pode criar um Sabor do Dia variável, reduzindo seu desperdício de estoque a zero e oferecendo um prato suculento por um preço justo.',
    ings:[
      {o:1,q:'3',u:'xicara',n:'arroz cozido (sobras)'},
      {o:2,q:'1',u:'unidade',n:'seleta de legumes (ou sobras de geladeira)'},
      {o:3,q:'100',u:'grama',n:'presunto ou frango desfiado (opcional)'},
      {o:4,q:'1',u:'caixa',n:'creme de leite'},
      {o:5,q:'2',u:'colher_sopa',n:'requeijão ou maionese'},
      {o:6,q:'100',u:'grama',n:'muçarela ralada'},
      {o:7,q:'1',u:'pitada',n:'orégano'},
    ],
    steps:[
      {o:1,t:'Criar o creme',d:'Em uma tigela grande, misture o creme de leite, o requeijão, o orégano e os legumes. Se tiver sobras de carne ou frango, adicione aqui também.',tm:5},
      {o:2,t:'Montagem',d:'Adicione o arroz cozido ao creme e misture bem até que todos os grãos estejam envolvidos. Transfira para um refratário pequeno ou marmita de alumínio.',tm:5},
      {o:3,t:'Gratinar',d:'Cubra com a muçarela e leve ao forno preaquecido ou Air Fryer a 200°C apenas para derreter o queijo e aquecer o interior.',tm:10,temp:'200°C'},
    ]
  },
  {
    id:'rec026', cat:'cat009', nome:'Macarrão Cremoso de 3 Ingredientes',
    porcoes:4, dif:'facil', tempo:15,
    desc:'Uma receita surpreendente que utiliza o mínimo de itens para entregar o máximo de sabor. Ideal para quando a dispensa está quase vazia, mas você não abre mão de uma refeição digna.',
    dicas:'Prato com altíssima margem de lucro devido ao baixo custo dos ingredientes. Pode ser vendido como Macarrão ao Alfredo Econômico e personalizado com temperos da horta para dar um toque gourmet.',
    ings:[
      {o:1,q:'250',u:'grama',n:'macarrão (tipo parafuso ou penne)'},
      {o:2,q:'1',u:'caixa',n:'creme de leite'},
      {o:3,q:'50',u:'grama',n:'queijo parmesão ralado'},
      {o:4,q:'1',u:'pitada',n:'sal e pimenta-do-reino (opcional)'},
    ],
    steps:[
      {o:1,t:'Cozinhar a massa',d:'Cozinhe o macarrão em água fervente com sal até ficar al dente. Antes de escorrer, reserve meia xícara da água do cozimento.',tm:8},
      {o:2,t:'Preparar o molho',d:'Na mesma panela (já sem a água), coloque o creme de leite e o queijo parmesão. Leve ao fogo baixo, mexendo sempre até o queijo derreter e o creme aquecer.',tm:4},
      {o:3,t:'Finalização',d:'Volte o macarrão para a panela e misture bem. Se o molho estiver muito grosso, adicione aos poucos a água do cozimento reservada até ficar bem cremoso.',tm:3},
    ]
  },
  {
    id:'rec027', cat:'cat009', nome:'Marmitas de Escondidinho de Mandioca com Carne Moída',
    porcoes:5, dif:'facil', tempo:50,
    desc:'Uma opção de marmita completa, nutritiva e muito barata. A mandioca é uma base econômica que traz muita saciedade, e a carne moída rende bem quando preparada com molho.',
    dicas:'Venda o combo de 5 marmitas congeladas por um preço promocional. É a solução perfeita para quem precisa economizar tempo e dinheiro durante a semana de trabalho.',
    ings:[
      {o:1,q:'1000',u:'grama',n:'mandioca cozida e amassada'},
      {o:2,q:'1/2',u:'xicara',n:'leite'},
      {o:3,q:'2',u:'colher_sopa',n:'margarina'},
      {o:4,q:'500',u:'grama',n:'carne moída (acém)'},
      {o:5,q:'1',u:'unidade',n:'cebola pequena picada'},
      {o:6,q:'1',u:'unidade',n:'sachê de molho de tomate'},
      {o:7,q:'1',u:'colher_cha',n:'sal e temperos a gosto'},
    ],
    steps:[
      {o:1,t:'Preparar o purê',d:'Misture a mandioca amassada com o leite e a margarina em fogo baixo até formar um purê liso. Tempere com um pouco de sal.',tm:15},
      {o:2,t:'Preparar o recheio',d:'Refogue a carne moída com a cebola até dourar. Adicione o molho de tomate e um pouco de água. Deixe cozinhar até o molho ficar encorpado.',tm:15},
      {o:3,t:'Montagem das marmitas',d:'Distribua uma camada de carne moída no fundo de 5 potes (próprios para freezer/microondas). Cubra com o purê de mandioca e finalize com um pouco de orégano.',tm:10},
    ]
  },

  // ============================
  // 🥐  LANCHES  (cat005)
  // ============================
  {
    id:'rec028', cat:'cat005', nome:'Pão Caseiro Fofinho de Padaria',
    porcoes:12, dif:'medio', tempo:90,
    desc:'Aquele pão clássico com cheiro de casa de vó. Uma massa leve, econômica e que cresce muito, resultando em fatias perfeitas para comer com manteiga derretida.',
    dicas:'O pão caseiro é um dos itens com maior apelo emocional. Venda-o ainda morno, embrulhado em papel pardo ou sacos transparentes com um laço de fita para um toque artesanal.',
    ings:[
      {o:1,q:'1000',u:'grama',n:'farinha de trigo (aproximadamente)'},
      {o:2,q:'2',u:'unidade',n:'ovos'},
      {o:3,q:'2',u:'colher_sopa',n:'fermento biológico seco'},
      {o:4,q:'1/2',u:'xicara',n:'açúcar'},
      {o:5,q:'1/2',u:'xicara',n:'óleo'},
      {o:6,q:'2',u:'xicara',n:'leite morno'},
      {o:7,q:'1',u:'colher_cha',n:'sal'},
    ],
    steps:[
      {o:1,t:'Ativar o fermento',d:'Em uma tigela grande, misture o leite morno (não quente), o açúcar e o fermento. Deixe descansar por 5 minutos até espumar levemente.',tm:5},
      {o:2,t:'Preparar a massa',d:'Adicione o óleo, os ovos e o sal. Vá colocando a farinha aos poucos e misturando com as mãos até a massa desgrudar. Sove bem em uma superfície enfarinhada até ficar lisa e elástica.',tm:15},
      {o:3,t:'Crescer e assar',d:'Divida a massa em duas partes, molde os pães e coloque em fôrmas untadas. Deixe crescer em local abafado por 40 minutos. Leve ao forno preaquecido a 180°C por cerca de 30 minutos ou até dourar em cima.',tm:70,temp:'180°C'},
    ]
  },
  {
    id:'rec029', cat:'cat005', nome:'Rosquinhas de Leite Condensado Fritas ou Assadas',
    porcoes:6, dif:'facil', tempo:30,
    desc:'Rosquinhas macias que derretem na boca, cobertas com açúcar e canela. Uma receita rápida que rende muito e é o acompanhamento perfeito para o café.',
    dicas:'Venda em saquinhos transparentes com 10 a 12 unidades. É um produto visualmente atraente e com um perfume que atrai clientes de longe. Ótima opção para pronta-entrega.',
    ings:[
      {o:1,q:'1',u:'lata',n:'leite condensado'},
      {o:2,q:'3',u:'unidade',n:'ovos'},
      {o:3,q:'1',u:'colher_sopa',n:'margarina ou manteiga'},
      {o:4,q:'1',u:'colher_sopa',n:'fermento em pó'},
      {o:5,q:'500',u:'grama',n:'farinha de trigo (até dar o ponto)'},
      {o:6,q:'1',u:'xicara',n:'açúcar e canela (para polvilhar)'},
    ],
    steps:[
      {o:1,t:'Preparar a massa',d:'Em uma tigela, misture o leite condensado, os ovos e a margarina. Adicione o fermento e vá colocando a farinha de trigo aos poucos, amassando até a massa desgrudar das mãos, mas sem ficar dura.',tm:10},
      {o:2,t:'Modelar',d:'Pegue pequenas porções da massa, faça rolinhos e una as pontas para formar as rosquinhas do tamanho que desejar.',tm:10},
      {o:3,t:'Cozimento',d:'Frite em óleo não muito quente até dourarem por igual. Se preferir assar, coloque em forma untada e leve ao forno a 180°C por 15-20 minutos. Passe as rosquinhas ainda quentes no açúcar com canela.',tm:10,temp:'180°C'},
    ]
  },
  {
    id:'rec030', cat:'cat005', nome:'Bolinho de Chuva Tradicional e Sequinhos',
    porcoes:4, dif:'facil', tempo:20,
    desc:'A receita clássica para os dias nublados. Bolinhos macios por dentro, com uma casquinha crocante por fora, finalizados com o inconfundível toque de açúcar e canela.',
    dicas:'Venda em copos grandes ou barcas de papel para consumo imediato. O bolinho de chuva tem um custo de produção quase nulo e desperta a memória afetiva, sendo um campeão de vendas por impulso.',
    ings:[
      {o:1,q:'2',u:'unidade',n:'ovos'},
      {o:2,q:'1',u:'xicara',n:'açúcar'},
      {o:3,q:'1',u:'xicara',n:'leite'},
      {o:4,q:'2.5',u:'xicara',n:'farinha de trigo'},
      {o:5,q:'1',u:'colher_sopa',n:'fermento em pó'},
      {o:6,q:'1',u:'xicara',n:'açúcar e canela (para polvilhar)'},
    ],
    steps:[
      {o:1,t:'Preparar a massa',d:'Em uma tigela, misture os ovos, o açúcar e o leite. Vá adicionando a farinha de trigo aos poucos, mexendo bem até obter uma massa pastosa e homogênea. Por último, misture o fermento.',tm:8},
      {o:2,t:'Fritar',d:'Aqueça o óleo (não deixe ferver demais para não ficar cru por dentro). Com a ajuda de duas colheres, pingue pequenas porções de massa no óleo quente. Deixe dourar de todos os lados.',tm:7},
      {o:3,t:'Finalização',d:'Retire os bolinhos e coloque sobre papel toalha para secar o excesso de óleo. Em seguida, passe-os ainda mornos na mistura de açúcar e canela.',tm:5},
    ]
  },
  {
    id:'rec031', cat:'cat005', nome:'Torta de Liquidificador Multi-recheio',
    porcoes:10, dif:'facil', tempo:45,
    desc:'Uma massa leve e fofinha que serve como base para qualquer recheio que você tiver à mão. É a solução mais prática para um lanche de última hora ou para vender em pedaços.',
    dicas:'A torta de liquidificador é excelente para vender em fatias quadradas embrulhadas em papel alumínio ou plástico filme. Use recheios coloridos para deixar a fatia visualmente atraente.',
    ings:[
      {o:1,q:'3',u:'unidade',n:'ovos'},
      {o:2,q:'2',u:'xicara',n:'leite'},
      {o:3,q:'1',u:'xicara',n:'óleo'},
      {o:4,q:'2',u:'xicara',n:'farinha de trigo'},
      {o:5,q:'1',u:'colher_sopa',n:'fermento em pó'},
      {o:6,q:'1',u:'colher_cha',n:'sal'},
      {o:7,q:'1',u:'xicara',n:'recheio (frango, atum ou presunto e queijo)'},
      {o:8,q:'1',u:'unidade',n:'tomate picado e orégano'},
    ],
    steps:[
      {o:1,t:'Bater a massa',d:'No liquidificador, bata os ovos, o leite e o óleo. Acrescente a farinha, o sal e o fermento, batendo apenas o suficiente para misturar tudo.',tm:5},
      {o:2,t:'Montagem',d:'Despeje metade da massa em uma forma untada. Espalhe o recheio de sua preferência por cima (já temperado) e cubra com o restante da massa. Finalize com fatias de tomate e orégano.',tm:10},
      {o:3,t:'Assar',d:'Leve ao forno preaquecido a 180°C por aproximadamente 30 minutos ou até que a superfície esteja dourada e firme ao toque.',tm:30,temp:'180°C'},
    ]
  },
  {
    id:'rec032', cat:'cat005', nome:'Salgadinhos de Festa Coxinha e Bolinha de Queijo',
    porcoes:50, dif:'medio', tempo:80,
    desc:'A massa base profissional que serve para os salgados mais amados do Brasil. Uma massa cozida, macia e muito moldável, que garante um salgadinho crocante por fora e suculento por dentro.',
    dicas:'Salgadinhos são a alma de qualquer celebração. Venda o Cento para festas ou porções de 10 unidades em copos para consumo rápido. Você pode congelá-los após empanar para ter sempre estoque pronto.',
    ings:[
      {o:1,q:'3',u:'xicara',n:'leite integral ou caldo de frango'},
      {o:2,q:'2',u:'colher_sopa',n:'margarina (com sal)'},
      {o:3,q:'1',u:'colher_cha',n:'sal ou 1 cubo de caldo de galinha'},
      {o:4,q:'3',u:'xicara',n:'farinha de trigo (peneirada)'},
      {o:5,q:'500',u:'grama',n:'recheio (frango desfiado ou cubos de muçarela)'},
      {o:6,q:'2',u:'unidade',n:'ovos e farinha de rosca (para empanar)'},
    ],
    steps:[
      {o:1,t:'Cozinhar a massa',d:'Em uma panela grande, ferva o leite (ou caldo), a margarina e o sal. Assim que levantar fervura, jogue a farinha de trigo de uma só vez. Mexa vigorosamente até a massa soltar totalmente do fundo da panela e formar uma bola lisa.',tm:10},
      {o:2,t:'Sovar e modelar',d:'Coloque a massa ainda quente sobre uma superfície limpa. Sove levemente (cuidado para não se queimar) até ficar bem homogênea. Pegue pequenas porções, recheie e molde em formato de coxinha ou bolinha.',tm:40},
      {o:3,t:'Empanar e fritar',d:'Passe os salgadinhos nos ovos batidos e depois na farinha de rosca. Frite em óleo bem quente (180°C) até ficarem dourados. Escorra em papel absorvente.',tm:30,temp:'180°C'},
    ]
  },

  // ============================
  // 🥣  MOLHOS E ACOMPANHAMENTOS  (cat010)
  // ============================
  {
    id:'rec033', cat:'cat010', nome:'Maionese Temperada de Lanchonete Verde',
    porcoes:8, dif:'facil', tempo:10,
    desc:'O molho secreto que transforma qualquer lanche simples em um sucesso de vendas. Esta versão é feita no liquidificador, resultando em um creme estável, saboroso e muito aromático.',
    dicas:'A maionese verde agrega muito valor aos seus lanches e porções. Ofereça como um adicional premium ou envie em potinhos de 30ml para delivery, garantindo a fidelidade do cliente pelo sabor exclusivo.',
    ings:[
      {o:1,q:'2',u:'unidade',n:'ovos inteiros'},
      {o:2,q:'1',u:'unidade',n:'dente de alho pequeno (sem o miolo)'},
      {o:3,q:'1/2',u:'xicara',n:'cheiro-verde (salsa e cebolinha) picado'},
      {o:4,q:'1',u:'colher_sopa',n:'suco de limão ou vinagre'},
      {o:5,q:'1',u:'colher_cha',n:'sal e pimenta-do-reino'},
      {o:6,q:'500',u:'ml',n:'óleo (aproximadamente, até dar o ponto)'},
    ],
    steps:[
      {o:1,t:'Base',d:'No liquidificador, coloque os ovos, o alho, o cheiro-verde, o sal e o limão. Bata por 30 segundos apenas para triturar os temperos.',tm:1},
      {o:2,t:'Dar o ponto - o segredo',d:'Com o liquidificador ligado na velocidade média, retire a tampa pequena e vá despejando o óleo em um fio bem fino e constante. O molho vai começar a mudar de som e engrossar.',tm:7},
      {o:3,t:'Finalização',d:'Assim que a maionese ficar firme e o liquidificador tiver dificuldade para girar, pare imediatamente de colocar óleo. Transfira para um pote com tampa e mantenha na geladeira.',tm:2},
    ]
  },
  {
    id:'rec034', cat:'cat010', nome:'Molho Barbecue Caseiro Defumado',
    porcoes:10, dif:'facil', tempo:15,
    desc:'Um molho encorpado, com o equilíbrio perfeito entre o doce, o ácido e o toque defumado. Muito superior aos industrializados, ele eleva o nível de qualquer carne assada ou petisco frito.',
    dicas:'Este molho é o acompanhamento ideal para o Frango Empanado na Air Fryer. Venda em potinhos extras para quem pede porções ou utilize para pincelar carnes em marmitas premium, aumentando o valor percebido do prato.',
    ings:[
      {o:1,q:'1',u:'xicara',n:'ketchup de boa qualidade'},
      {o:2,q:'2',u:'colher_sopa',n:'açúcar mascavo'},
      {o:3,q:'2',u:'colher_sopa',n:'molho inglês'},
      {o:4,q:'1',u:'colher_sopa',n:'vinagre de maçã'},
      {o:5,q:'1',u:'colher_cha',n:'páprica defumada'},
      {o:6,q:'1',u:'pitada',n:'sal e pimenta-do-reino'},
    ],
    steps:[
      {o:1,t:'Misturar os sabores',d:'Em uma panela pequena, junte todos os ingredientes. Misture bem com uma colher ou batedor de arame até que o açúcar esteja completamente dissolvido.',tm:3},
      {o:2,t:'Cozimento e redução',d:'Leve ao fogo baixo e deixe ferver por cerca de 10 minutos. Mexa ocasionalmente para não grudar no fundo. O objetivo é que o molho reduza levemente e ganhe um brilho intenso.',tm:10},
      {o:3,t:'Finalização',d:'Desligue o fogo e deixe esfriar. O molho ficará ainda mais espesso após atingir a temperatura ambiente. Guarde em um frasco de vidro esterilizado.',tm:2},
    ]
  },
  {
    id:'rec035', cat:'cat010', nome:'Ketchup de Goiabada Agridoce',
    porcoes:10, dif:'facil', tempo:10,
    desc:'Uma variação brasileira sofisticada e surpreendente do ketchup tradicional. O toque da goiabada traz uma doçura profunda que harmoniza perfeitamente com queijos fortes, hambúrgueres e petiscos fritos.',
    dicas:'Este é um molho assinatura. Ele combina incrivelmente bem com o Pastel na Air Fryer ou com porções de queijo coalho. É o diferencial que faz o cliente lembrar da sua marca pelo sabor único.',
    ings:[
      {o:1,q:'200',u:'grama',n:'goiabada cascão picada'},
      {o:2,q:'1/2',u:'xicara',n:'vinagre de maçã'},
      {o:3,q:'1/2',u:'xicara',n:'água'},
      {o:4,q:'1/2',u:'xicara',n:'ketchup tradicional'},
      {o:5,q:'1',u:'colher_cha',n:'páprica picante ou defumada'},
      {o:6,q:'1',u:'pitada',n:'sal'},
    ],
    steps:[
      {o:1,t:'Derreter a goiabada',d:'Em uma panela, coloque a goiabada picada, a água e o vinagre. Leve ao fogo médio, mexendo sempre, até que a goiabada derreta completamente e forme um xarope grosso.',tm:5},
      {o:2,t:'Misturar',d:'Adicione o ketchup tradicional e a páprica. Misture bem até que a cor fique uniforme e a textura esteja lisa. Se preferir um molho extremamente liso, passe pelo mixer ou liquidificador.',tm:3},
      {o:3,t:'Finalização',d:'Deixe ferver por mais 2 minutos em fogo baixo para apurar o sabor. Desligue e espere esfriar antes de colocar em bisnagas ou potes.',tm:2},
    ]
  },
  {
    id:'rec036', cat:'cat010', nome:'Farofa Crocante de Alho e Manteiga',
    porcoes:10, dif:'facil', tempo:15,
    desc:'O acompanhamento indispensável para qualquer refeição brasileira. Esta farofa é extremamente crocante, dourada e aromática, mantendo a textura ideal por muito mais tempo.',
    dicas:'A farofa é o item que não pode faltar nas Marmitas Econômicas. Você também pode vendê-la em potes de 200g como Farofa Artesanal, um excelente produto adicional para quem compra frango assado ou carnes.',
    ings:[
      {o:1,q:'500',u:'grama',n:'farinha de mandioca (biju ou torrada)'},
      {o:2,q:'3',u:'colher_sopa',n:'manteiga ou margarina'},
      {o:3,q:'2',u:'colher_sopa',n:'óleo ou azeite'},
      {o:4,q:'5',u:'unidade',n:'dentes de alho picadinhos'},
      {o:5,q:'1',u:'unidade',n:'cebola média picada'},
      {o:6,q:'1',u:'colher_cha',n:'sal e salsinha seca'},
    ],
    steps:[
      {o:1,t:'Refogar a base',d:'Em uma panela grande, aqueça o óleo e a manteiga. Adicione a cebola e deixe murchar. Em seguida, coloque o alho e frite até que ele comece a dourar (cuidado para não queimar e amargar).',tm:5},
      {o:2,t:'Tostar a farinha',d:'Adicione a farinha de mandioca aos poucos, mexendo sempre para que ela absorva toda a gordura e fique envolta no tempero. Mantenha o fogo médio e continue mexendo até a farinha ficar bem dourada e crocante.',tm:8},
      {o:3,t:'Finalização',d:'Tempere com o sal e a salsinha seca. Misture bem e desligue o fogo. Deixe esfriar completamente antes de guardar para manter a crocância.',tm:2},
    ]
  },
  {
    id:'rec037', cat:'cat010', nome:'Salpicão Simples Salada de Maionese',
    porcoes:8, dif:'facil', tempo:40,
    desc:'O clássico acompanhamento de domingos e festas. Uma mistura cremosa de legumes e batatas que combina perfeitamente com carnes assadas, frangos e o arroz de forno.',
    dicas:'A salada de maionese é um item de alto giro em marmitarias aos finais de semana. Venda em potes individuais de 250g ou como guarnição principal. É um prato visualmente rico que valoriza qualquer refeição.',
    ings:[
      {o:1,q:'3',u:'unidade',n:'batatas grandes cortadas em cubos'},
      {o:2,q:'2',u:'unidade',n:'cenouras cortadas em cubos'},
      {o:3,q:'1/2',u:'xicara',n:'milho verde e ervilha'},
      {o:4,q:'1/2',u:'xicara',n:'maionese'},
      {o:5,q:'1',u:'colher_sopa',n:'mostarda'},
      {o:6,q:'1',u:'pitada',n:'sal, pimenta e cheiro-verde picado'},
    ],
    steps:[
      {o:1,t:'Cozimento dos legumes',d:'Cozinhe os cubos de batata e cenoura em água com sal até ficarem macios, mas ainda firmes (al dente). Escorra bem e deixe esfriar completamente.',tm:25},
      {o:2,t:'Mistura',d:'Em uma travessa, junte os legumes cozidos, o milho, a ervilha e o cheiro-verde. Adicione a maionese e a mostarda aos poucos, envolvendo tudo delicadamente para não amassar as batatas.',tm:5},
      {o:3,t:'Resfriamento',d:'Ajuste o sal e a pimenta. Leve à geladeira por pelo menos 1 hora antes de servir. Servir gelada é o segredo para a consistência e sabor ideais.',tm:10},
    ]
  },

  // ============================
  // 💸  PARA VENDER  (cat006)
  // ============================
  {
    id:'rec038', cat:'cat006', nome:'Bolo no Pote Sensação Chocolate com Morango',
    porcoes:10, dif:'facil', tempo:40,
    desc:'O produto campeão de vendas em qualquer lugar. A montagem em camadas cria um visual irresistível e o contraste do azedinho do morango com o doce do chocolate garante a recompensa do cliente.',
    dicas:'O bolo no pote deve ser vendido gelado. Utilize potes transparentes e limpos, com uma etiqueta contendo a data de fabricação e validade. É o item perfeito para vendas em escritórios, escolas e paradas de ônibus.',
    ings:[
      {o:1,q:'1',u:'unidade',n:'massa de bolo de chocolate (pronta)'},
      {o:2,q:'1',u:'lata',n:'leite condensado'},
      {o:3,q:'1',u:'caixa',n:'creme de leite'},
      {o:4,q:'1',u:'colher_sopa',n:'margarina'},
      {o:5,q:'100',u:'grama',n:'chocolate meio amargo'},
      {o:6,q:'1',u:'caixa',n:'morangos frescos picados'},
    ],
    steps:[
      {o:1,t:'Preparar o brigadeiro gourmet (recheio)',d:'Em uma panela, misture o leite condensado, o creme de leite, a margarina e o chocolate picado. Leve ao fogo médio, mexendo sempre, até chegar ao ponto de brigadeiro mole (quando começa a desgrudar, mas ainda cai em blocos).',tm:15},
      {o:2,t:'Preparar a base',d:'Esfarele a massa do bolo de chocolate em uma tigela. Se a massa estiver muito seca, umedeça levemente com uma calda de leite e chocolate em pó.',tm:5},
      {o:3,t:'Montagem',d:'No fundo do pote, coloque uma camada de bolo esfarelado. Por cima, uma camada generosa de recheio e alguns morangos picados. Repita o processo até o topo, finalizando com recheio e um morango inteiro para decorar.',tm:20},
    ]
  },
  {
    id:'rec039', cat:'cat006', nome:'Brigadeiro Gourmet de Chocolate Belga',
    porcoes:25, dif:'facil', tempo:30,
    desc:'O diferencial do brigadeiro gourmet está na cremosidade e na qualidade dos ingredientes. Diferente do tradicional, este não cristaliza rápido e possui uma textura aveludada que justifica um preço de venda superior.',
    dicas:'Apresente em forminhas de cores sóbrias (marrom, dourado ou preto) para conferir um ar sofisticado. Venda em caixas de 4, 6 ou 12 unidades como opção de presente. O valor agregado aqui é a experiência do chocolate nobre.',
    ings:[
      {o:1,q:'1',u:'lata',n:'leite condensado (integral)'},
      {o:2,q:'1',u:'caixa',n:'creme de leite (20% de gordura)'},
      {o:3,q:'100',u:'grama',n:'chocolate meio amargo picado (nobre)'},
      {o:4,q:'1',u:'colher_sopa',n:'glucose de milho (opcional, para dar brilho)'},
      {o:5,q:'150',u:'grama',n:'granulado tipo split ou raspas de chocolate'},
    ],
    steps:[
      {o:1,t:'Cozimento',d:'Em uma panela de fundo grosso, misture o leite condensado, o creme de leite, o chocolate picado e a glucose. Leve ao fogo baixo.',tm:5},
      {o:2,t:'Ponto de enrolar',d:'Mexa sem parar com uma espátula de silicone. O ponto correto é quando a massa cai em blocos da espátula e não se mistura imediatamente ao restante na panela (ponto de Moisés).',tm:15},
      {o:3,t:'Descanso e boleamento',d:'Transfira para um prato untado, cubra com plástico filme em contato com a massa e deixe esfriar em temperatura ambiente. Após frio, unte as mãos, faça bolinhas de 20g e passe no granulado de qualidade.',tm:10},
    ]
  },
  {
    id:'rec040', cat:'cat006', nome:'Brownie de Chocolate com Casquinha Crocante',
    porcoes:12, dif:'facil', tempo:35,
    desc:'O verdadeiro brownie: denso, úmido e com aquela casquinha brilhante e quebradiça por cima. É uma receita prática que não precisa de batedeira e tem uma durabilidade excelente.',
    dicas:'Corte em quadrados padronizados (ex: 6x6 cm) após esfriar totalmente. Embale em papel celofane ou plástico filme. Você pode criar variações adicionando nozes, gotas de chocolate ou recheando com doce de leite para aumentar o valor de venda.',
    ings:[
      {o:1,q:'200',u:'grama',n:'chocolate meio amargo (ou 1 xícara de chocolate em pó 50%)'},
      {o:2,q:'100',u:'grama',n:'manteiga sem sal'},
      {o:3,q:'1.5',u:'xicara',n:'açúcar'},
      {o:4,q:'3',u:'unidade',n:'ovos'},
      {o:5,q:'1',u:'xicara',n:'farinha de trigo'},
      {o:6,q:'1',u:'pitada',n:'sal'},
    ],
    steps:[
      {o:1,t:'Derreter a base',d:'Derreta a manteiga junto com o chocolate (pode ser no micro-ondas de 30 em 30 segundos ou em banho-maria). Misture bem até ficar um creme liso e brilhante.',tm:5},
      {o:2,t:'Incorporar os ingredientes',d:'Em uma tigela, misture os ovos com o açúcar usando um batedor de arame (não precisa bater muito para não virar bolo). Adicione o creme de chocolate derretido e, por fim, a farinha de trigo e o sal, mexendo apenas até homogeneizar.',tm:5},
      {o:3,t:'Assar',d:'Despeje a massa em uma forma quadrada pequena, untada e preferencialmente forrada com papel manteiga. Leve ao forno preaquecido a 180°C por cerca de 20 a 25 minutos. O ponto certo é quando a superfície está firme e o palito sai levemente úmido.',tm:25,temp:'180°C'},
    ]
  },
  {
    id:'rec041', cat:'cat006', nome:'Trufas Artesanais de Chocolate',
    porcoes:15, dif:'medio', tempo:60,
    desc:'Um clássico da confeitaria que oferece uma margem de lucro excelente. A casquinha crocante esconde um recheio cremoso (ganache) que derrete na boca. É o produto ideal para vendas rápidas em balcão ou sob encomenda.',
    dicas:'A trufa é um item de conveniência. Embale em papéis coloridos e metalizados. Ofereça sabores variados (maracujá, limão ou prestígio) mudando apenas a essência ou adicionando fruta concentrada à ganache para criar um catálogo diversificado.',
    ings:[
      {o:1,q:'300',u:'grama',n:'chocolate meio amargo (para o recheio/ganache)'},
      {o:2,q:'150',u:'grama',n:'creme de leite'},
      {o:3,q:'400',u:'grama',n:'chocolate fracionado (para a casquinha/cobertura)'},
      {o:4,q:'1',u:'colher_cha',n:'essência de baunilha ou conhaque (opcional)'},
    ],
    steps:[
      {o:1,t:'Preparar a ganache',d:'Derreta os 300g de chocolate meio amargo e misture com o creme de leite e a essência até formar um creme liso. Leve à geladeira por cerca de 4 horas ou até ficar firme o suficiente para moldar.',tm:10},
      {o:2,t:'Moldar as trufas',d:'Faça pequenas bolinhas com a ganache gelada ou utilize formas de acetato específicas para trufas. Se fizer à mão, retorne as bolinhas à geladeira por 15 minutos antes de banhar.',tm:20},
      {o:3,t:'Banhar e finalizar',d:'Derreta o chocolate fracionado. Com o auxílio de um garfo próprio, mergulhe cada bolinha no chocolate, retire o excesso e coloque sobre papel manteiga. Deixe secar em temperatura ambiente ou leve 2 minutos à geladeira para brilhar.',tm:30},
    ]
  },
  {
    id:'rec042', cat:'cat006', nome:'Docinhos de Festa Beijinho e Bicho de Pé',
    porcoes:100, dif:'facil', tempo:60,
    desc:'A base econômica e versátil para produzir os docinhos que não podem faltar em nenhum aniversário. Técnica de massa única com variações de sabor para otimizar a produção e garantir o padrão de qualidade.',
    dicas:'Venda o Cento de docinhos variados para festas locais. Utilize forminhas de papel simples com tapetinhos de plástico para dar volume e beleza. O custo de produção é baixo, o que permite uma excelente margem ao fechar pacotes grandes.',
    ings:[
      {o:1,q:'2',u:'lata',n:'leite condensado'},
      {o:2,q:'2',u:'caixa',n:'creme de leite'},
      {o:3,q:'1',u:'colher_sopa',n:'margarina (sem sal)'},
      {o:4,q:'50',u:'grama',n:'coco ralado seco (para o Beijinho)'},
      {o:5,q:'1',u:'colher_sopa',n:'pó para refresco de morango ou Nesquik (para o Bicho de Pé)'},
      {o:6,q:'1',u:'xicara',n:'açúcar cristal e cravos-da-índia (para decorar)'},
    ],
    steps:[
      {o:1,t:'Base do doce',d:'Em uma panela, misture o leite condensado, o creme de leite e a margarina. Divida a massa em duas panelas ou faça um sabor por vez. Adicione o coco em uma (Beijinho) e o sabor morango na outra (Bicho de Pé).',tm:5},
      {o:2,t:'Ponto de festa',d:'Cozinhe em fogo médio, mexendo sempre. O ponto de enrolar é quando a massa desgruda totalmente do fundo da panela e, ao levantar a espátula, a massa cai em blocos pesados.',tm:20},
      {o:3,t:'Finalização',d:'Deixe a massa esfriar em um prato untado coberto com plástico filme. Unte as mãos com margarina, modele bolinhas de 10g a 12g. Passe o Beijinho no açúcar ou coco e o Bicho de Pé no açúcar cristal.',tm:35},
    ]
  },
  {
    id:'rec043', cat:'cat006', nome:'Salgados Assados de Vitrine Massa de Iogurte',
    porcoes:12, dif:'medio', tempo:90,
    desc:'A massa coringa para salgados de balcão. Ela é extremamente macia, dourada e não resseca, sendo perfeita para enroladinhos de presunto e queijo, hambúrgueres assados ou esfirras fechadas.',
    dicas:'Salgados assados passam uma percepção de mais saudáveis que os fritos. Exiba-os em vitrines limpas e ofereça a opção de aquecer na hora. O brilho da gema e o aroma de pão assado são seus melhores vendedores.',
    ings:[
      {o:1,q:'500',u:'grama',n:'farinha de trigo (aproximadamente)'},
      {o:2,q:'170',u:'grama',n:'iogurte natural (1 copo - o segredo da maciez)'},
      {o:3,q:'1/2',u:'xicara',n:'óleo'},
      {o:4,q:'1',u:'colher_sopa',n:'fermento biológico seco'},
      {o:5,q:'2',u:'colher_sopa',n:'açúcar'},
      {o:6,q:'1',u:'colher_cha',n:'sal'},
      {o:7,q:'1',u:'unidade',n:'gema (para pincelar)'},
      {o:8,q:'300',u:'grama',n:'recheio (presunto, queijo, frango ou carne moída)'},
    ],
    steps:[
      {o:1,t:'Ativar e misturar',d:'Em uma tigela, misture o iogurte (em temperatura ambiente), o óleo, o açúcar e o fermento. Adicione a farinha aos poucos e o sal. Amasse até a massa soltar das mãos.',tm:10},
      {o:2,t:'Sova e descanso',d:'Sove a massa por cerca de 10 minutos até ficar lisa. Deixe descansar coberta em local abafado até dobrar de volume.',tm:45},
      {o:3,t:'Modelagem e forno',d:'Abra porções da massa, coloque o recheio e feche bem. Coloque em uma forma untada, pincele com a gema de ovo e leve ao forno preaquecido a 200°C por cerca de 25 a 30 minutos ou até dourar bem.',tm:35,temp:'200°C'},
    ]
  },

  // ============================
  // 🥗  RECEITAS SAUDÁVEIS  (cat011)
  // ============================
  {
    id:'rec044', cat:'cat011', nome:'Marmitas Fitness de Frango com Batata Doce e Brócolis',
    porcoes:5, dif:'facil', tempo:50,
    desc:'A combinação clássica do mundo fitness. Esta marmita oferece carboidratos de baixo índice glicêmico, proteína magra de alta qualidade e fibras, sendo ideal para quem busca controle de peso ou ganho de massa muscular.',
    dicas:'Marmitas fitness têm um público fiel que busca conveniência. Destaque o uso da cúrcuma como anti-inflamatório natural e ofereça pacotes semanais. Certifique-se de usar potes livres de BPA que possam ir ao micro-ondas.',
    ings:[
      {o:1,q:'600',u:'grama',n:'peito de frango cortado em cubos'},
      {o:2,q:'2',u:'unidade',n:'batata doce médias'},
      {o:3,q:'1',u:'unidade',n:'maço de brócolis ninja'},
      {o:4,q:'2',u:'colher_sopa',n:'azeite de oliva'},
      {o:5,q:'1',u:'unidade',n:'dente de alho picado'},
      {o:6,q:'1',u:'pitada',n:'sal, cúrcuma (açafrão) e ervas finas'},
    ],
    steps:[
      {o:1,t:'Cozimento dos vegetais',d:'Cozinhe as batatas doces com casca em água fervente até ficarem macias. No final, use o vapor da panela para cozinhar os brócolis por apenas 5 minutos, mantendo a cor verde vibrante.',tm:20},
      {o:2,t:'Grelhar o frango',d:'Em uma frigideira antiaderente, aqueça o azeite e doure o alho. Adicione o frango, a cúrcuma e as ervas. Grelhe até que o frango esteja cozido e levemente dourado por fora, sem ressecar.',tm:15},
      {o:3,t:'Montagem',d:'Divida o frango, a batata doce (em rodelas ou cubos) e o brócolis em 5 recipientes próprios para freezer. Deixe esfriar completamente antes de tampar para evitar a condensação de água.',tm:15},
    ]
  },
  {
    id:'rec045', cat:'cat011', nome:'Mousse de Chocolate Zero Açúcar Fit',
    porcoes:4, dif:'facil', tempo:20,
    desc:'Uma sobremesa cremosa e intensa, ideal para quem possui restrições alimentares ou busca reduzir o consumo de açúcar sem abrir mão do prazer de um doce. A base de iogurte garante proteína e uma textura aerada.',
    dicas:'Este é um produto de alto valor para o público diabético ou praticantes de dietas restritivas. Decore com raspas de chocolate 70% ou um morango fresco por cima para elevar a apresentação e justificar o preço premium.',
    ings:[
      {o:1,q:'340',u:'grama',n:'iogurte natural desnatado ou grego zero (2 potes)'},
      {o:2,q:'3',u:'colher_sopa',n:'cacau em pó 100%'},
      {o:3,q:'4',u:'colher_sopa',n:'adoçante culinário (Xilitol ou Eritritol)'},
      {o:4,q:'1',u:'colher_cha',n:'essência de baunilha'},
      {o:5,q:'12',u:'grama',n:'gelatina incolor sem sabor (1 envelope)'},
    ],
    steps:[
      {o:1,t:'Hidratar a gelatina',d:'Hidrate a gelatina em 5 colheres de sopa de água fria. Deixe descansar por 2 minutos e leve ao micro-ondas por 15 segundos para derreter (não deixe ferver).',tm:3},
      {o:2,t:'Bater a massa',d:'No liquidificador ou com um batedor manual, misture o iogurte, o cacau em pó, o adoçante e a baunilha. Bata até ficar homogêneo. Adicione a gelatina derretida e misture rapidamente.',tm:5},
      {o:3,t:'Finalização',d:'Distribua em taças individuais ou potinhos de venda. Leve à geladeira por pelo menos 2 horas até atingir a consistência firme de mousse.',tm:12},
    ]
  },
  {
    id:'rec046', cat:'cat011', nome:'Espaguete de Abobrinha à Bolonhesa Low Carb',
    porcoes:2, dif:'facil', tempo:25,
    desc:'Uma alternativa inteligente e deliciosa às massas tradicionais. Substituindo o trigo pela abobrinha, reduzimos drasticamente a carga glicêmica da refeição, mantendo a saciedade através da proteína e das fibras.',
    dicas:'Para marmitas low carb, o segredo é enviar a abobrinha quase crua, pois ela terminará de cozinhar no reaquecimento do cliente. É um prato visualmente lindo e muito procurado por quem faz dietas cetogênicas.',
    ings:[
      {o:1,q:'2',u:'unidade',n:'abobrinhas médias e firmes'},
      {o:2,q:'300',u:'grama',n:'carne moída (patinho ou acém moído)'},
      {o:3,q:'1',u:'xicara',n:'molho de tomate caseiro (ou natural)'},
      {o:4,q:'2',u:'colher_sopa',n:'azeite de oliva'},
      {o:5,q:'1/2',u:'unidade',n:'cebola picada'},
      {o:6,q:'1',u:'unidade',n:'dente de alho amassado'},
      {o:7,q:'1',u:'pitada',n:'sal, pimenta e manjericão fresco'},
    ],
    steps:[
      {o:1,t:'Preparar o espaguete',d:'Lave bem as abobrinhas. Utilizando um fatiador de legumes ou um ralador grosso, corte a abobrinha no sentido do comprimento para formar tiras longas e finas (parecidas com espaguete). Reserve.',tm:8},
      {o:2,t:'O molho',d:'Em uma panela, doure a cebola e o alho no azeite. Adicione a carne moída e refogue até secar a água. Acrescente o molho de tomate, o sal e a pimenta. Deixe apurar em fogo baixo.',tm:12},
      {o:3,t:'Finalização rápida',d:'Em uma frigideira separada com um fio de azeite, salteie as tiras de abobrinha por apenas 2 a 3 minutos (elas devem ficar crocantes, se cozinhar demais soltam água). Coloque a abobrinha no prato e cubra com o molho quente.',tm:5},
    ]
  },
  {
    id:'rec047', cat:'cat011', nome:'Salada Completa de Grão-de-Bico e Atum no Pote',
    porcoes:2, dif:'facil', tempo:20,
    desc:'Uma refeição completa e equilibrada em um único prato. Rica em proteínas, fibras e gorduras boas, esta salada sustenta por horas e é extremamente prática para quem precisa comer fora de casa com saúde.',
    dicas:'Saladas no pote são visualmente atraentes e passam uma imagem de frescor imediato. Use potes de vidro ou plástico rígido transparente. É um produto excelente para venda em academias e centros empresariais no horário do almoço.',
    ings:[
      {o:1,q:'1',u:'xicara',n:'grão-de-bico cozido (al dente)'},
      {o:2,q:'1',u:'lata',n:'atum em pedaços (em água ou azeite)'},
      {o:3,q:'1',u:'unidade',n:'tomate picado sem sementes'},
      {o:4,q:'1/2',u:'unidade',n:'cebola roxa em fatias finas'},
      {o:5,q:'1',u:'xicara',n:'folhas de rúcula ou alface americana'},
      {o:6,q:'1',u:'colher_sopa',n:'azeite de oliva e limão'},
      {o:7,q:'1',u:'pitada',n:'sal, orégano e sementes de girassol (opcional)'},
    ],
    steps:[
      {o:1,t:'Base e proteína',d:'Em uma tigela grande, misture o grão-de-bico cozido com o atum drenado. O grão-de-bico funciona como o carboidrato complexo que dá energia duradoura.',tm:5},
      {o:2,t:'Tempero e vegetais',d:'Adicione o tomate, a cebola roxa e o orégano. Tempere com o azeite, o suco de limão e o sal. Misture bem para que os sabores se integrem aos grãos.',tm:5},
      {o:3,t:'Montagem - técnica do pote',d:'Se for para consumo posterior, coloque o molho no fundo, depois os grãos com atum e, por último, as folhas verdes no topo (isso evita que as folhas murchem). Misture apenas na hora de comer.',tm:10},
    ]
  },
  {
    id:'rec048', cat:'cat004', nome:'Sucos Naturais Detox e Energizante',
    porcoes:4, dif:'facil', tempo:10,
    desc:'Bebidas funcionais que utilizam o poder das frutas e vegetais frescos para hidratar e nutrir. Duas variações: Verde Detox e Laranja Termogênico, ideais para acompanhar marmitas fitness e refrescar o dia de forma natural.',
    dicas:'Sucos naturais devem ser vendidos em garrafinhas descartáveis transparentes de 300ml ou 500ml. Coloque etiquetas coloridas diferenciando Detox (Verde) de Energia (Laranja). É um excelente acompanhamento para combos de lanches saudáveis.',
    ings:[
      {o:1,q:'2',u:'unidade',n:'folhas de couve manteiga sem o talo (opção verde)'},
      {o:2,q:'1',u:'unidade',n:'maçã com casca (opção verde)'},
      {o:3,q:'1',u:'unidade',n:'fatia de gengibre fresco (opção verde)'},
      {o:4,q:'500',u:'ml',n:'água gelada ou água de coco (opção verde)'},
      {o:5,q:'2',u:'unidade',n:'laranjas - suco (opção laranja)'},
      {o:6,q:'1',u:'unidade',n:'cenoura média descascada (opção laranja)'},
      {o:7,q:'1',u:'colher_cha',n:'cúrcuma - açafrão (opção laranja)'},
    ],
    steps:[
      {o:1,t:'Preparação',d:'Lave bem todos os ingredientes. Corte a maçã e a cenoura em cubos para facilitar o trabalho do liquidificador. Retire as sementes da maçã.',tm:4},
      {o:2,t:'Extração',d:'No liquidificador, coloque a base líquida (água ou suco de laranja) e adicione os demais ingredientes. Bata na velocidade máxima até que a mistura fique bem homogênea.',tm:4},
      {o:3,t:'Finalização',d:'Para o suco verde, se preferir uma textura mais leve, passe pela peneira. O suco laranja deve ser servido imediatamente com gelo para não perder as vitaminas.',tm:2},
    ]
  },

  // ============================
  // 🎉  DATAS COMEMORATIVAS  (cat012)
  // ============================
  {
    id:'rec049', cat:'cat012', nome:'Ovo de Colher Tradicional Especial de Páscoa',
    porcoes:2, dif:'medio', tempo:60,
    desc:'O carro-chefe da Páscoa artesanal. Esta receita foca na estrutura da casca e no recheio cremoso que não escorre, permitindo uma decoração profissional e um transporte seguro para entrega.',
    dicas:'A apresentação é tudo na Páscoa. Invista em caixas com tampa transparente e acompanhe com uma colher bonitinha presa por um laço. O Ovo de Colher permite cobrar um valor mais alto pela mão de obra e personalização.',
    ings:[
      {o:1,q:'500',u:'grama',n:'chocolate ao leite (fracionado de boa qualidade ou nobre temperado)'},
      {o:2,q:'1',u:'lata',n:'leite condensado'},
      {o:3,q:'1',u:'caixa',n:'creme de leite'},
      {o:4,q:'2',u:'colher_sopa',n:'chocolate em pó 50% cacau'},
      {o:5,q:'1/2',u:'xicara',n:'granulado gourmet ou raspas de chocolate'},
      {o:6,q:'2',u:'unidade',n:'formas de acetato para ovo de 350g'},
    ],
    steps:[
      {o:1,t:'Fazer a casca',d:'Derreta o chocolate em banho-maria ou micro-ondas. Preencha a forma de acetato até a marca indicada, coloque o silicone e a outra parte da forma. Leve à geladeira (virado para baixo) por cerca de 15 a 20 minutos ou até a forma ficar opaca. Desenforme com cuidado.',tm:25},
      {o:2,t:'O recheio - brigadeiro de colher',d:'Em uma panela, misture o leite condensado, o creme de leite e o chocolate em pó. Cozinhe em fogo médio até começar a ferver e ganhar consistência (ponto de mingau grosso). Deixe esfriar completamente antes de usar.',tm:20},
      {o:3,t:'Montagem e decoração',d:'Coloque a casca do ovo em um suporte ou na própria embalagem de venda. Preencha com o recheio frio. Finalize cobrindo com granulado, raspas ou bombons.',tm:15},
    ]
  },
  {
    id:'rec050', cat:'cat012', nome:'Nhoque de Batata com Molho Sugo Dia das Mães',
    porcoes:6, dif:'medio', tempo:90,
    desc:'Uma receita clássica que remete ao carinho e à família. O segredo deste nhoque é a leveza da massa, que derrete na boca, acompanhada por um molho de tomate caseiro e rústico, perfeito para um almoço festivo.',
    dicas:'Para o Dia das Mães, venda o Kit Almoço Completo: o nhoque fresco (ou congelado), o pote de molho artesanal e um saquinho de queijo parmesão de qualidade. É uma solução prática para quem quer celebrar em casa sem ter trabalho na cozinha.',
    ings:[
      {o:1,q:'1000',u:'grama',n:'batatas (tipo asterix, mais sequinhas)'},
      {o:2,q:'2',u:'unidade',n:'ovos levemente batidos'},
      {o:3,q:'2',u:'xicara',n:'farinha de trigo (aproximadamente)'},
      {o:4,q:'1/2',u:'xicara',n:'queijo parmesão ralado'},
      {o:5,q:'1000',u:'grama',n:'tomates maduros (para o molho)'},
      {o:6,q:'1',u:'unidade',n:'dente de alho e manjericão fresco'},
      {o:7,q:'1',u:'pitada',n:'sal e noz-moscada'},
    ],
    steps:[
      {o:1,t:'Preparar a base',d:'Cozinhe as batatas com casca em água e sal. Ainda quentes, descasque e passe pelo espremedor. Deixe o purê esfriar completamente (isso evita que a massa peça farinha demais e fique pesada).',tm:40},
      {o:2,t:'Modelagem',d:'Misture o purê frio com os ovos, o queijo e a noz-moscada. Adicione a farinha aos poucos até a massa desgrudar das mãos, mas continuar macia. Faça cordões, corte os nhoques e cozinhe em água fervente até eles subirem à superfície.',tm:30},
      {o:3,t:'O molho e finalização',d:'Refogue o alho no azeite, adicione os tomates batidos (ou picados) e deixe apurar até encorpar. Finalize com manjericão. Escorra os nhoques e envolva-os delicadamente no molho quente.',tm:20},
    ]
  },
  {
    id:'rec051', cat:'cat012', nome:'Arroz Doce Cremoso com Leite Condensado Festa Junina',
    porcoes:10, dif:'facil', tempo:40,
    desc:'O rei das quermesses. Esta receita resulta em um doce extremamente cremoso, com o grão macio e um aroma de canela que perfuma toda a casa. É a sobremesa afetiva perfeita para os dias frios de junho.',
    dicas:'Na época de Festa Junina, este doce vende muito bem em potinhos de 200ml. Você pode oferecer a variação Arroz Doce com Doce de Leite ou com Paçoca esfarelada por cima, criando um cardápio temático irresistível.',
    ings:[
      {o:1,q:'1',u:'xicara',n:'arroz branco (lavado)'},
      {o:2,q:'2',u:'xicara',n:'água'},
      {o:3,q:'1',u:'lata',n:'leite condensado'},
      {o:4,q:'1',u:'caixa',n:'creme de leite'},
      {o:5,q:'1',u:'litro',n:'leite integral'},
      {o:6,q:'2',u:'unidade',n:'paus de canela e 5 cravos'},
      {o:7,q:'1',u:'pitada',n:'canela em pó (para decorar)'},
    ],
    steps:[
      {o:1,t:'Cozimento do grão',d:'Em uma panela grande, coloque o arroz, a água, a canela em pau e os cravos. Cozinhe em fogo médio até que a água quase seque e o arroz esteja macio.',tm:15},
      {o:2,t:'Cremosidade',d:'Adicione o leite integral e o leite condensado. Deixe cozinhar em fogo baixo, mexendo de vez em quando para não grudar no fundo, até o líquido reduzir e o caldo ficar bem grosso e cremoso.',tm:20},
      {o:3,t:'Finalização',d:'Desligue o fogo e misture o creme de leite (ele garante a textura aveludada mesmo depois de frio). Transfira para uma travessa ou potinhos individuais e polvilhe canela em pó por cima.',tm:5},
    ]
  },
  {
    id:'rec052', cat:'cat012', nome:'Arroz à Grega Natalino Colorido e Soltinho',
    porcoes:8, dif:'facil', tempo:30,
    desc:'O acompanhamento clássico que traz cor e vida à mesa de Natal. Um prato versátil que combina perfeitamente com o peru, o chester ou o pernil, garantindo aquele visual festivo e sabor equilibrado com o adocicado das passas.',
    dicas:'No Natal, as pessoas buscam praticidade para as ceias. Ofereça o Arroz à Grega em embalagens de 500g ou 1kg como acompanhamento pronto. Você pode adicionar castanhas-do-pará picadas para criar uma versão Premium com valor agregado.',
    ings:[
      {o:1,q:'3',u:'xicara',n:'arroz branco cozido'},
      {o:2,q:'1/2',u:'xicara',n:'uvas-passas (brancas ou pretas)'},
      {o:3,q:'1/2',u:'xicara',n:'milho e ervilha'},
      {o:4,q:'1',u:'unidade',n:'cenoura média cortada em cubinhos pequenos'},
      {o:5,q:'1/2',u:'unidade',n:'pimentão vermelho picado'},
      {o:6,q:'2',u:'colher_sopa',n:'manteiga'},
      {o:7,q:'1',u:'pitada',n:'sal e salsinha fresca picada'},
    ],
    steps:[
      {o:1,t:'Refogar os vegetais',d:'Em uma panela grande, derreta a manteiga. Adicione a cenoura, o pimentão e as passas. Refogue em fogo médio até que a cenoura fique levemente macia (al dente).',tm:10},
      {o:2,t:'Misturar',d:'Adicione o milho e a ervilha. Misture bem para que todos os ingredientes peguem o sabor da manteiga. Se desejar, adicione um pouco de cebola picada neste estágio.',tm:5},
      {o:3,t:'Finalização',d:'Junte o arroz cozido aos vegetais refogados. Misture delicadamente com um garfo para não quebrar os grãos. Finalize com a salsinha fresca por cima e ajuste o sal se necessário.',tm:15},
    ]
  },
  {
    id:'rec053', cat:'cat012', nome:'Lentilha da Sorte e Prosperidade Ano Novo',
    porcoes:6, dif:'facil', tempo:40,
    desc:'Um prato simbólico e nutritivo que não pode faltar na transição de ciclo. Esta receita resulta em um caldo rico, aromático e encorpado, utilizando defumados para garantir um sabor marcante que agrada a todos na ceia de Réveillon.',
    dicas:'A lentilha é o item mais procurado para encomendas de última hora no dia 31 de dezembro. Venda em potes térmicos de 500ml. Use o marketing da Sorte e Prosperidade para destacar o prato no seu cardápio de festas.',
    ings:[
      {o:1,q:'2',u:'xicara',n:'lentilha seca'},
      {o:2,q:'100',u:'grama',n:'bacon cortado em cubos'},
      {o:3,q:'100',u:'grama',n:'linguiça calabresa em rodelas finas'},
      {o:4,q:'1',u:'unidade',n:'cebola média picada'},
      {o:5,q:'2',u:'unidade',n:'dentes de alho amassados'},
      {o:6,q:'1',u:'unidade',n:'folha de louro'},
      {o:7,q:'1',u:'pitada',n:'sal, pimenta-do-reino e cheiro-verde'},
    ],
    steps:[
      {o:1,t:'Cozimento da lentilha',d:'Lave a lentilha e coloque em uma panela com água (cerca de 3 dedos acima dos grãos) e a folha de louro. Cozinhe em fogo médio até que os grãos estejam macios, mas sem desmanchar.',tm:20},
      {o:2,t:'O tempero - refogado',d:'Em uma frigideira à parte, frite o bacon e a calabresa na própria gordura até dourarem. Adicione a cebola e o alho, refogando até ficarem bem aromáticos.',tm:10},
      {o:3,t:'Finalização',d:'Despeje o refogado na panela da lentilha cozida (com o caldo). Deixe ferver por mais alguns minutos para o caldo engrossar e os sabores se misturarem. Ajuste o sal, a pimenta e finalize com bastante cheiro-verde fresco.',tm:10},
    ]
  },

  // ============================
  // 🇧🇷  COMIDA REGIONAL  (cat013)
  // ============================
  {
    id:'rec054', cat:'cat013', nome:'Feijoada Completa à Moda Visil',
    porcoes:8, dif:'medio', tempo:150,
    desc:'O prato nacional por excelência. Esta versão é equilibrada, com caldos encorpados e carnes macias, preparada de forma a extrair o máximo de sabor do feijão preto com o defumado dos ingredientes selecionados.',
    dicas:'A feijoada é o produto estrela dos sábados. Venda o Kit Feijoada que inclui arroz, couve refogada, farofa e fatias de laranja. Para o delivery, envie o caldo em recipientes separados das guarnições para manter a temperatura e a textura.',
    ings:[
      {o:1,q:'500',u:'grama',n:'feijão preto'},
      {o:2,q:'200',u:'grama',n:'carne seca (dessalgada)'},
      {o:3,q:'150',u:'grama',n:'lombo salgado (dessalgado)'},
      {o:4,q:'150',u:'grama',n:'linguiça calabresa em rodelas'},
      {o:5,q:'100',u:'grama',n:'paio em rodelas'},
      {o:6,q:'100',u:'grama',n:'bacon em cubos'},
      {o:7,q:'2',u:'unidade',n:'folhas de louro'},
      {o:8,q:'3',u:'unidade',n:'dentes de alho picados e 1 cebola grande picada'},
    ],
    steps:[
      {o:1,t:'Cozimento das carnes e feijão',d:'Coloque o feijão de molho por 12h. Na panela de pressão, coloque o feijão, o louro, a carne seca e o lombo (já dessalgados e cortados). Cubra com água e cozinhe por cerca de 30 minutos após pegar pressão.',tm:40},
      {o:2,t:'Defumados',d:'Enquanto isso, em uma frigideira grande, frite o bacon, a calabresa e o paio na própria gordura. Quando estiverem dourados, adicione a cebola e o alho e refogue bem até ficarem transparentes.',tm:15},
      {o:3,t:'Apuração do caldo',d:'Junte os defumados refogados à panela do feijão. Deixe cozinhar em fogo baixo, com a panela destampada, por mais 30 a 40 minutos. Isso fará o caldo engrossar e os sabores se integrarem perfeitamente.',tm:40},
    ]
  },
  {
    id:'rec055', cat:'cat013', nome:'Moqueca de Peixe e Camarão Estilo Baiano',
    porcoes:4, dif:'medio', tempo:45,
    desc:'Uma explosão de cores e sabores tropicais. O segredo desta receita está no frescor dos ingredientes e no uso do azeite de dendê e leite de coco, que criam um caldo aveludado e aromático inconfundível.',
    dicas:'A moqueca é um prato visualmente rico que remete a sofisticação e férias. Venda como uma opção de Almoço Especial de Domingo. Acompanha muito bem o arroz branco e um pirão feito com o próprio caldo da moqueca.',
    ings:[
      {o:1,q:'600',u:'grama',n:'postas de peixe (Cação, Tilápia ou Badejo)'},
      {o:2,q:'200',u:'grama',n:'camarões limpos'},
      {o:3,q:'200',u:'ml',n:'leite de coco'},
      {o:4,q:'2',u:'colher_sopa',n:'azeite de dendê'},
      {o:5,q:'1',u:'unidade',n:'pimentão amarelo e 1 vermelho cortados em rodelas'},
      {o:6,q:'2',u:'unidade',n:'tomates maduros cortados em rodelas'},
      {o:7,q:'1',u:'unidade',n:'cebola grande cortada em rodelas'},
      {o:8,q:'1',u:'pitada',n:'sal, limão, coentro e pimenta-dedo-de-moça'},
    ],
    steps:[
      {o:1,t:'Marinar',d:'Tempere o peixe e o camarão com sal e suco de limão. Deixe descansar por pelo menos 15 minutos para pegar o sabor.',tm:15},
      {o:2,t:'Montagem em camadas',d:'Em uma panela (preferencialmente de barro), faça camadas: um pouco de azeite, uma camada de cebolas, pimentões, tomates e por fim o peixe. Repita as camadas e finalize com os camarões por cima.',tm:10},
      {o:3,t:'Cozimento',d:'Regue tudo com o leite de coco e o azeite de dendê. Tampe a panela e cozinhe em fogo médio. Assim que começar a ferver, conte 15 minutos (o peixe cozinha rápido). Finalize com bastante coentro fresco e pimenta picada.',tm:20},
    ]
  },
  {
    id:'rec056', cat:'cat013', nome:'Galinhada Caipira Tradicional',
    porcoes:6, dif:'facil', tempo:50,
    desc:'Um prato único, prático e cheio de sabor, típico das mesas do interior. O segredo está em fritar bem o frango para que o fundinho da panela dê a cor e o sabor característicos ao arroz, resultando em uma refeição suculenta e reconfortante.',
    dicas:'A galinhada é uma excelente opção para marmitas de Prato do Dia. É uma comida que sustenta e tem baixo custo de produção. Sirva com uma rodela de limão ao lado, que ajuda a realçar o sabor do frango caipira.',
    ings:[
      {o:1,q:'1000',u:'grama',n:'coxas e sobrecoxas de frango (cortadas em pedaços médios)'},
      {o:2,q:'2',u:'xicara',n:'arroz branco'},
      {o:3,q:'4',u:'xicara',n:'caldo de galinha quente (ou água)'},
      {o:4,q:'1',u:'unidade',n:'cebola picada e 3 dentes de alho amassados'},
      {o:5,q:'1',u:'unidade',n:'pimentão amarelo picado'},
      {o:6,q:'1',u:'colher_cha',n:'cúrcuma (açafrão-da-terra)'},
      {o:7,q:'1/2',u:'xicara',n:'milho verde'},
      {o:8,q:'1',u:'pitada',n:'sal, pimenta-do-reino e cheiro-verde'},
    ],
    steps:[
      {o:1,t:'Dourar o frango',d:'Em uma panela grande, aqueça um fio de óleo e doure os pedaços de frango temperados com sal e pimenta. Deixe fritar bem até criar uma crosta dourada no fundo da panela.',tm:15},
      {o:2,t:'Refogar e colorir',d:'Adicione a cebola, o alho e o pimentão na mesma panela do frango. Junte o açafrão (que dará a cor amarela vibrante) e o arroz. Refogue tudo junto por alguns minutos para selar o arroz.',tm:5},
      {o:3,t:'Cozimento',d:'Despeje o caldo quente e o milho. Baixe o fogo, tampe parcialmente a panela e deixe cozinhar até o líquido secar e o arroz estar macio. Finalize com cheiro-verde picado e solte o arroz com um garfo.',tm:30},
    ]
  },
  {
    id:'rec057', cat:'cat013', nome:'Cuscuz Paulista Tradicional Colorido',
    porcoes:8, dif:'medio', tempo:40,
    desc:'Um clássico das festas e reuniões familiares em São Paulo. É um prato visualmente impactante, montado em camadas, que combina a textura da farinha de milho com o sabor marcante da sardinha ou frango e diversos vegetais.',
    dicas:'O cuscuz é um excelente produto para venda em porções individuais (feitas em forminhas pequenas) ou o bolo inteiro sob encomenda para cafés da tarde. É um item de alta margem de lucro e muito apreciado em padarias e feiras.',
    ings:[
      {o:1,q:'3',u:'xicara',n:'farinha de milho amarela'},
      {o:2,q:'1',u:'lata',n:'sardinha ou 1 xícara de frango desfiado'},
      {o:3,q:'1',u:'lata',n:'ervilha com milho'},
      {o:4,q:'1/2',u:'xicara',n:'azeitonas fatiadas'},
      {o:5,q:'1',u:'unidade',n:'cebola picada e 2 dentes de alho'},
      {o:6,q:'1',u:'xicara',n:'molho de tomate'},
      {o:7,q:'3',u:'unidade',n:'ovos cozidos (para decorar)'},
      {o:8,q:'1',u:'unidade',n:'tomate fatiado (para decorar)'},
      {o:9,q:'2',u:'colher_sopa',n:'azeite e cheiro-verde'},
    ],
    steps:[
      {o:1,t:'Refogado base',d:'Em uma panela, aqueça o azeite e doure a cebola e o alho. Adicione o molho de tomate, o milho, a ervilha, as azeitonas e a sardinha (ou frango). Coloque 2 xícaras de água e deixe ferver.',tm:10},
      {o:2,t:'Cozimento da massa',d:'Adicione o cheiro-verde e ajuste o sal. Vá despejando a farinha de milho aos poucos, mexendo sem parar em fogo baixo, até que a massa engrosse e comece a soltar levemente do fundo da panela.',tm:10},
      {o:3,t:'Montagem e desenforme',d:'Unte uma forma com furo central com azeite. Decore o fundo e as laterais com rodelas de ovo e tomate. Coloque a massa quente com cuidado, pressionando levemente. Deixe amornar e desenforme no prato de servir.',tm:20},
    ]
  },
  {
    id:'rec058', cat:'cat013', nome:'Tutu de Feijão Cremoso com Torresmo',
    porcoes:4, dif:'facil', tempo:30,
    desc:'Um clássico da culinária mineira e paulista que transforma o feijão do dia a dia em um prato sofisticado e reconfortante. O segredo é a textura — nem muito seco, nem muito líquido — enriquecida pelo sabor do bacon e a crocância do torresmo.',
    dicas:'O tutu é o acompanhamento ideal para o Virado ou para ser servido com uma bisteca de porco e couve. Venda em marmitas divididas ou em potes de 500g como um acompanhamento especial para famílias que buscam uma refeição caseira completa.',
    ings:[
      {o:1,q:'3',u:'xicara',n:'feijão cozido (com caldo)'},
      {o:2,q:'1',u:'xicara',n:'farinha de mandioca (ou de milho)'},
      {o:3,q:'100',u:'grama',n:'bacon picado'},
      {o:4,q:'1',u:'unidade',n:'gomo de linguiça calabresa picada'},
      {o:5,q:'1',u:'unidade',n:'cebola pequena picada'},
      {o:6,q:'2',u:'unidade',n:'dentes de alho amassados'},
      {o:7,q:'1',u:'pitada',n:'sal, pimenta-do-reino e cheiro-verde'},
      {o:8,q:'100',u:'grama',n:'torresmo pronto (para finalizar)'},
    ],
    steps:[
      {o:1,t:'Bater o feijão',d:'No liquidificador, bata o feijão cozido com o seu próprio caldo até ficar homogêneo. Se estiver muito seco, adicione um pouquinho de água. Reserve.',tm:5},
      {o:2,t:'Refogar os defumados',d:'Em uma panela grande, frite o bacon e a calabresa até dourarem. Adicione a cebola e o alho e refogue até ficarem bem dourados.',tm:10},
      {o:3,t:'Dar o ponto',d:'Despeje o feijão batido na panela com o refogado. Quando começar a ferver, vá polvilhando a farinha de mandioca aos poucos, mexendo sem parar para não empelotar, até atingir a consistência de um purê firme. Finalize com cheiro-verde e cubra com o torresmo crocante.',tm:15},
    ]
  },
  {
    id:'rec059', cat:'cat013', nome:'Escondidinho de Carne Seca com Mandioca',
    porcoes:6, dif:'medio', tempo:60,
    desc:'Um clássico que une a cremosidade da mandioca (aipim) com o sabor marcante da carne seca desfiada. É um prato que agrada a todos e mantém muito bem o calor, sendo uma das opções favoritas para marmitas e jantares em família.',
    dicas:'O escondidinho é um campeão de vendas em porções individuais (marmitas de 400g a 500g). Você pode variar o recheio para Frango com Requeijão ou Carne Moída para oferecer opções com preços mais acessíveis, mantendo a mesma base de mandioca.',
    ings:[
      {o:1,q:'1000',u:'grama',n:'mandioca cozida e amassada (tipo purê)'},
      {o:2,q:'600',u:'grama',n:'carne seca (dessalgada, cozida e desfiada)'},
      {o:3,q:'1',u:'unidade',n:'cebola grande picada'},
      {o:4,q:'2',u:'unidade',n:'dentes de alho amassados'},
      {o:5,q:'1/2',u:'xicara',n:'leite quente'},
      {o:6,q:'2',u:'colher_sopa',n:'manteiga'},
      {o:7,q:'200',u:'grama',n:'requeijão cremoso'},
      {o:8,q:'100',u:'grama',n:'queijo coalho ou muçarela ralada (para gratinar)'},
    ],
    steps:[
      {o:1,t:'O purê de mandioca',d:'Com a mandioca ainda quente e sem a fibra central, amasse-a bem. Em uma panela, misture a mandioca, a manteiga e vá adicionando o leite aos poucos até formar um purê liso e firme. Ajuste o sal se necessário.',tm:20},
      {o:2,t:'O recheio de carne seca',d:'Refogue a cebola e o alho em um fio de óleo ou manteiga. Adicione a carne seca desfiada e refogue bem para que ela pegue o sabor dos temperos. Finalize com cheiro-verde a gosto.',tm:15},
      {o:3,t:'Montagem e gratinado',d:'Em um refratário, coloque metade do purê de mandioca. Cubra com a carne seca e espalhe o requeijão por cima da carne. Finalize com a outra metade do purê e cubra com o queijo ralado. Leve ao forno preaquecido a 200°C por 20 minutos ou até dourar.',tm:25,temp:'200°C'},
    ]
  },

  // ============================
  // 🍮  SOBREMESAS IRRESISTÍVEIS  (cat001)
  // ============================
  {
    id:'rec060', cat:'cat001', nome:'Pudim de Leite Condensado Clássico e Lisinho',
    porcoes:10, dif:'medio', tempo:65,
    desc:'A sobremesa que é sinônimo de almoço em família. Esta receita foca na técnica para obter um pudim perfeito: sem furinhos, extremamente aveludado e com uma calda de caramelo brilhante e fluida.',
    dicas:'O pudim é um produto de alta demanda para sobremesas de domingo. Venda o pudim inteiro em embalagens de acetato forneáveis ou em fatias individuais. Um pudim bem liso e brilhante transmite profissionalismo e qualidade superior.',
    ings:[
      {o:1,q:'1',u:'lata',n:'leite condensado'},
      {o:2,q:'2',u:'lata',n:'leite integral (use a lata de leite condensado como medida)'},
      {o:3,q:'3',u:'unidade',n:'ovos inteiros'},
      {o:4,q:'1',u:'xicara',n:'açúcar (para a calda)'},
      {o:5,q:'1/2',u:'xicara',n:'água quente (para a calda)'},
    ],
    steps:[
      {o:1,t:'A calda perfeita',d:'Em uma panela, derreta o açúcar até virar um caramelo dourado. Adicione a água quente com cuidado e mexa até dissolver os torrões. Despeje na forma de pudim (18 ou 20cm), espalhando pelas laterais. Reserve.',tm:10},
      {o:2,t:'A massa - sem bolhas',d:'No liquidificador, bata o leite condensado, o leite e os ovos por apenas 1 minuto (bater demais cria ar e gera furinhos). Dica de mestre: Passe a mistura por uma peneira fina ao despejar na forma caramelizada para garantir a textura lisa.',tm:5},
      {o:3,t:'Cozimento em banho-maria',d:'Cubra a forma com papel alumínio (lado brilhante para baixo). Coloque em uma assadeira com água quente e leve ao forno preaquecido a 180°C por cerca de 45 a 60 minutos. O pudim deve estar firme, mas com o centro levemente gelatinoso.',tm:60,temp:'180°C'},
    ]
  },
  {
    id:'rec061', cat:'cat001', nome:'Mousse de Maracujá Aerado com Calda de Brilho',
    porcoes:6, dif:'facil', tempo:15,
    desc:'Uma sobremesa que equilibra perfeitamente a doçura do leite condensado com a acidez da fruta. Esta versão é prática, não vai ao fogo (exceto a calda) e tem uma textura leve que derrete na boca.',
    dicas:'O mousse de maracujá é um dos favoritos para vendas em potes (delivery). As sementes na calda dão um aspecto artesanal e sofisticado ao produto. Utilize potes transparentes para destacar o contraste entre o creme amarelo claro e a calda vibrante.',
    ings:[
      {o:1,q:'1',u:'lata',n:'leite condensado'},
      {o:2,q:'1',u:'caixa',n:'creme de leite'},
      {o:3,q:'240',u:'ml',n:'suco concentrado de maracujá (puro, sem açúcar)'},
      {o:4,q:'1/2',u:'xicara',n:'polpa de maracujá fresca com sementes (para a calda)'},
      {o:5,q:'2',u:'colher_sopa',n:'açúcar (para a calda)'},
      {o:6,q:'1/4',u:'xicara',n:'água (para a calda)'},
    ],
    steps:[
      {o:1,t:'Bater o mousse',d:'No liquidificador, coloque o leite condensado e o creme de leite. Bata por 1 minuto. Com o liquidificador ainda ligado, vá despejando o suco de maracujá aos poucos. A mistura vai engrossar instantaneamente.',tm:5},
      {o:2,t:'A calda de brilho',d:'Em uma panelinha, misture a polpa fresca, a água e o açúcar. Leve ao fogo baixo e deixe ferver até reduzir e virar uma calda levemente espessa e brilhante. Deixe esfriar completamente.',tm:7},
      {o:3,t:'Montagem',d:'Despeje o creme em uma travessa ou em potinhos individuais. Cubra com a calda já fria (para não derreter o mousse). Leve à geladeira por pelo menos 3 horas antes de servir.',tm:3},
    ]
  },
  {
    id:'rec062', cat:'cat001', nome:'Pavê de Chocolate Tradicional Camadas de Carinho',
    porcoes:8, dif:'facil', tempo:40,
    desc:'O pavê é a sobremesa oficial das reuniões de família. Esta receita intercala um creme branco aveludado, biscoitos levemente umedecidos e uma cobertura intensa de chocolate, garantindo o equilíbrio perfeito entre texturas.',
    dicas:'O pavê é excelente para venda em potes da felicidade (camadas visíveis). Para um toque profissional, decore o topo com raspas de chocolate ou granulado gourmet. É uma sobremesa que mantém a qualidade por vários dias se mantida refrigerada.',
    ings:[
      {o:1,q:'200',u:'grama',n:'biscoito maisena ou champanhe (1 pacote)'},
      {o:2,q:'1',u:'lata',n:'leite condensado'},
      {o:3,q:'2',u:'lata',n:'leite integral (medida da lata)'},
      {o:4,q:'2',u:'colher_sopa',n:'amido de milho'},
      {o:5,q:'2',u:'unidade',n:'gemas peneiradas'},
      {o:6,q:'1',u:'colher_cha',n:'essência de baunilha'},
      {o:7,q:'200',u:'grama',n:'chocolate meio amargo picado'},
      {o:8,q:'1',u:'caixa',n:'creme de leite'},
    ],
    steps:[
      {o:1,t:'O creme base',d:'Em uma panela, misture o leite condensado, o leite (reserve um pouco para dissolver o amido), as gemas e a baunilha. Adicione o amido dissolvido e cozinhe em fogo médio, mexendo sempre, até engrossar. Deixe esfriar um pouco.',tm:15},
      {o:2,t:'A cobertura - ganache',d:'Derreta o chocolate meio amargo no micro-ondas ou banho-maria. Misture o creme de leite até formar um creme brilhante e homogêneo.',tm:5},
      {o:3,t:'Montagem',d:'Em um refratário, faça uma camada de creme branco. Mergulhe rapidamente os biscoitos no leite e faça uma camada sobre o creme. Repita até acabar os ingredientes, finalizando com a ganache de chocolate. Leve à geladeira por 4 horas.',tm:20},
    ]
  },

  // ============================
  // 🤳  RECEITAS VIRAIS  (cat014)
  // ============================
  {
    id:'rec063', cat:'cat014', nome:'Morango do Amor Bombom de Morango no Espeto',
    porcoes:10, dif:'facil', tempo:30,
    desc:'Um fenômeno visual nas redes sociais. Este doce combina o frescor do morango com uma casquinha de chocolate crocante e decoração temática, perfeito para vídeos de ASMR e fotos estéticas que impulsionam as vendas.',
    dicas:'O segredo aqui é o unboxing. Venda em caixas transparentes ou sacos de celofane com laços de cetim. Como é um item altamente visual, encoraje seus clientes a marcarem seu perfil nas redes sociais ao postarem a foto.',
    ings:[
      {o:1,q:'10',u:'unidade',n:'morangos grandes e firmes'},
      {o:2,q:'300',u:'grama',n:'chocolate ao leite ou meio amargo fracionado'},
      {o:3,q:'100',u:'grama',n:'chocolate branco (para decorar)'},
      {o:4,q:'10',u:'unidade',n:'espetos de bambu ou plástico decorado'},
      {o:5,q:'1',u:'pitada',n:'granulado ou glitter comestível (opcional)'},
    ],
    steps:[
      {o:1,t:'Preparação da fruta',d:'Lave bem os morangos e seque-os completamente (qualquer umidade impede o chocolate de aderir). Mantenha as folhas verdes para um visual mais rústico ou retire-as se preferir um bombom liso. Espete cada morango pela base.',tm:10},
      {o:2,t:'Banho de chocolate',d:'Derreta o chocolate em intervalos de 30 segundos no micro-ondas. Mergulhe o morango até cobrir totalmente. Gire levemente para escorrer o excesso e coloque sobre papel manteiga para secar.',tm:10},
      {o:3,t:'Decoração viral',d:'Derreta o chocolate branco, coloque em um saquinho de confeitar e faça riscos rápidos sobre os morangos já secos. Finalize com granulados enquanto o detalhe branco ainda estiver úmido.',tm:10},
    ]
  },
  {
    id:'rec064', cat:'cat014', nome:'Uva do Amor Surpresa de Uva no Palito',
    porcoes:12, dif:'facil', tempo:25,
    desc:'A versão bite-size que conquistou o público. Pequenas explosões de sabor que utilizam a uva sem semente, sendo um doce prático para comer e muito lucrativo pelo baixo custo de produção e alta rotatividade.',
    dicas:'Venda em kits de 6 ou 12 unidades. Por serem pequenas, são ótimas para lembrancinhas de eventos corporativos ou mimos de agradecimento. O contraste da uva gelada com o chocolate é o grande diferencial.',
    ings:[
      {o:1,q:'1',u:'caixa',n:'uvas verdes sem semente (tipo Thompson ou Vitória)'},
      {o:2,q:'250',u:'grama',n:'cobertura fracionada de chocolate branco'},
      {o:3,q:'1',u:'pitada',n:'corante próprio para chocolate (opcional, para cores pastéis)'},
      {o:4,q:'12',u:'unidade',n:'palitos de dente ou mini espetos de madeira'},
      {o:5,q:'1',u:'pitada',n:'confeitos coloridos ou coco ralado'},
    ],
    steps:[
      {o:1,t:'Seleção',d:'Escolha as uvas mais firmes e lave-as. Seque uma a uma com papel toalha. Espete uma ou duas uvas em cada palito, dependendo do tamanho desejado para a porção.',tm:8},
      {o:2,t:'Coloração e banho',d:'Derreta o chocolate branco. Se quiser um visual mais pop, adicione uma gota de corante rosa ou azul. Mergulhe as uvas, garantindo que o chocolate sele o encontro do palito com a fruta.',tm:10},
      {o:3,t:'Finalização',d:'Antes do chocolate secar totalmente, passe a ponta da uva em confeitos. Deixe secar em pé (em uma base de isopor) ou deitadas sobre papel manteiga.',tm:7},
    ]
  },
  {
    id:'rec065', cat:'cat014', nome:'Biscoito Dalgona Desafio Round 6',
    porcoes:5, dif:'medio', tempo:20,
    desc:'Mais que um doce, uma experiência interativa. Baseado na série coreana, este biscoito de açúcar e bicarbonato desafia o cliente a destacar a forma central sem quebrá-la. Um sucesso absoluto de engajamento orgânico.',
    dicas:'Venda dentro de latinhas redondas de metal, exatamente como na série. Você pode criar um Desafio Visil: quem conseguir destacar a forma e postar no Instagram ganha um desconto na próxima compra.',
    ings:[
      {o:1,q:'10',u:'colher_sopa',n:'açúcar refinado'},
      {o:2,q:'1',u:'pitada',n:'bicarbonato de sódio (generosa)'},
      {o:3,q:'1',u:'pitada',n:'óleo para untar a superfície'},
      {o:4,q:'1',u:'unidade',n:'cortadores de metal (coração, estrela, círculo)'},
    ],
    steps:[
      {o:1,t:'Caramelização controlada',d:'Em uma concha de metal grande ou panela pequena, derreta 2 colheres de açúcar por vez diretamente no fogo baixo, mexendo sempre com um palito até virar um caramelo líquido e claro.',tm:5},
      {o:2,t:'A reação química',d:'Adicione uma pitada de bicarbonato e mexa rápido. O açúcar vai inflar e ficar com uma cor bege opaca. Despeje imediatamente sobre uma superfície metálica ou tapete de silicone untado.',tm:2},
      {o:3,t:'Prensagem e desenho',d:'Espere 30 segundos e pressione o doce com algo plano para achatar. Antes de endurecer (ainda morno), pressione o cortador de metal apenas para marcar o desenho, sem atravessar a massa. Deixe esfriar completamente.',tm:13},
    ]
  },

]

// ============================================================
// FUNÇÃO PRINCIPAL
// ============================================================
// ============================================================
// SUBSTITUA no arquivo seed-receitas.ts
// TUDO a partir de "async function main()" até o final
// (o array RECEITAS no topo NÃO muda)
// ============================================================

async function main() {
  console.log('\n🌱 Visil Receitas — Seed de Receitas Iniciais\n')
  console.log('─────────────────────────────────────────────')

  // 1. Buscar admin (model: User → prisma.user)
  const admin = await DB.user.findFirst({ where: { role: 'ADMIN' } })
  if (!admin) {
    console.error('❌ Nenhum admin encontrado. Faça login com o Google primeiro.')
    process.exit(1)
  }
  console.log(`✅ Admin encontrado: ${admin.email}\n`)

  // 2. Criar novas categorias (model: RecipeCategory → prisma.recipeCategory)
  const novasCats = [
    { id:'cat007', nome:'Almoço',                   slug:'almoco',                   descricao:'Refeições completas para o almoço do dia a dia' },
    { id:'cat008', nome:'Air Fryer',                 slug:'air-fryer',                descricao:'Receitas práticas e saudáveis feitas na Air Fryer' },
    { id:'cat009', nome:'Receitas Econômicas',       slug:'receitas-economicas',      descricao:'Refeições nutritivas e baratas para o dia a dia' },
    { id:'cat010', nome:'Molhos e Acompanhamentos',  slug:'molhos-e-acompanhamentos', descricao:'Molhos artesanais, farofas e guarnições' },
    { id:'cat011', nome:'Receitas Saudáveis',        slug:'receitas-saudaveis',       descricao:'Opções fit, low carb e nutritivas' },
    { id:'cat012', nome:'Datas Comemorativas',       slug:'datas-comemorativas',      descricao:'Receitas especiais para Páscoa, Natal, Festa Junina e mais' },
    { id:'cat013', nome:'Comida Regional',           slug:'comida-regional',          descricao:'Pratos típicos e tradicionais do Brasil' },
    { id:'cat014', nome:'Receitas Virais',           slug:'receitas-virais',          descricao:'Receitas em alta nas redes sociais' },
  ]

  console.log('📂 Criando novas categorias...')
  for (const c of novasCats) {
    try {
      await DB.recipeCategory.upsert({
        where:  { id: c.id },
        update: {},
        create: {
          id:       c.id,
          nome:     c.nome,
          slug:     c.slug,
          descricao: c.descricao,
          fotoUrl:  null,   // campo: fotoUrl (não foto_url)
          ativo:    true,
        }
      })
      console.log(`  ✅ ${c.nome}`)
    } catch (e: any) {
      console.error(`  ❌ Erro em ${c.nome}: ${e.message}`)
    }
  }

  // 3. Inserir receitas
  console.log(`\n🍽️  Inserindo ${RECEITAS.length} receitas...\n`)
  let criadas = 0, puladas = 0, erros = 0

  for (const r of RECEITAS) {
    try {
      // Verificar se já existe (model: Recipe → prisma.recipe)
      const existe = await DB.recipe.findUnique({ where: { id: r.id } })
      if (existe) {
        console.log(`  ⏭  Pulando: ${r.nome} (já existe)`)
        puladas++
        continue
      }

      // Criar receita — todos os campos em camelCase (Prisma fields)
      await DB.recipe.create({
        data: {
          id:                r.id,
          userId:            admin.id,          // userId  (não user_id)
          categoryId:        r.cat,             // categoryId (não category_id)
          nome:              r.nome,
          slug:              toSlug(r.nome),
          descricaoCurta:    r.desc,            // descricaoCurta (não descricao_curta)
          porcoes:           r.porcoes,
          dificuldade:       r.dif.toUpperCase() as any, // enum: FACIL | MEDIO | DIFICIL
          tempoPreparo:      r.tempo,           // tempoPreparo (não tempo_preparo_minutos)
          dicasVenda:        r.dicas ?? null,   // dicasVenda (não dicas_venda)
          status:            'APROVADA' as any, // enum RecipeStatus
          gratuita:          r.gratis ?? false,
          totalAcessos:      0,                 // totalAcessos (não total_acessos)
          totalDesbloqueios: 0,                 // totalDesbloqueios (não total_desbloqueios)
        }
      })

      // Criar ingredientes (model: RecipeIngredient → prisma.recipeIngredient)
      // ATENÇÃO: unidade é obrigatório no schema (sem ?) — default 'unidade' se undefined
      for (const ing of r.ings) {
        await DB.recipeIngredient.create({
          data: {
            id:         `${r.id}-ing-${String(ing.o).padStart(2,'0')}`,
            recipeId:   r.id,               // recipeId (não recipe_id)
            ordem:      ing.o,
            quantidade: ing.q,
            unidade:    ing.u ?? 'unidade', // obrigatório no schema — nunca null
            nome:       ing.n,
          }
        })
      }

      // Criar etapas (model: RecipeStep → prisma.recipeStep)
      for (const s of r.steps) {
        await DB.recipeStep.create({
          data: {
            id:           `${r.id}-step-${String(s.o).padStart(2,'0')}`,
            recipeId:     r.id,           // recipeId (não recipe_id)
            ordem:        s.o,
            titulo:       s.t,
            descricao:    s.d,
            tempoMinutos: s.tm  ?? null,  // tempoMinutos (não tempo_minutos)
            temperatura:  s.temp ?? null,
          }
        })
      }

      console.log(`  ✅ ${r.nome}`)
      criadas++
    } catch (e: any) {
      console.error(`  ❌ Erro em ${r.nome}: ${e.message}`)
      erros++
    }
  }

  // 4. Resumo final
  console.log('\n─────────────────────────────────────────────')
  console.log(`🎉 Seed concluído!`)
  console.log(`   ✅ Criadas:  ${criadas} receitas`)
  console.log(`   ⏭  Puladas:  ${puladas} (já existiam)`)
  console.log(`   ❌ Erros:    ${erros}`)
  console.log('─────────────────────────────────────────────\n')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())