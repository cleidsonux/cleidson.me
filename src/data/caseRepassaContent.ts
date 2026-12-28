import type { Lang } from '../i18n/translations';

type Content = {
  tag1: string;
  tag2: string;
  period: string;
  titlePart1: string;
  titlePart2: string;
  hero: string;
  meta: { label: string; value: string }[];
  coverLabel: string;
  coverHeadline: string;
  coverSub: string;
  s1Label: string;
  s1Title: string;
  s1P1: string;
  s1P2: string;
  s1P3: string;
  s1HmwLabel: string;
  s1Hmw: string;
  s2Label: string;
  s2Title: string;
  s2P1: string;
  s2RejectLabel: string;
  s2RejectValue: string;
  s2RejectText: string;
  s2TicketLabel: string;
  s2TicketValue: string;
  s2TicketText: string;
  s2NoFormTitle: string;
  s2NoFormText: string;
  s3Label: string;
  s3Title: string;
  s3P1: string;
  s3P2: string;
  s3Items: { title: string; text: string }[];
  s4Label: string;
  s4Title: string;
  s4P1: string;
  s4Layers: { title: string; text: string }[];
  s5Label: string;
  s5Title: string;
  s5P1: string;
  s5Steps: { step: string; title: string; text: string; screens: { label: string; caption: string }[] }[];
  s5Tour: { play: string; pause: string };
  s5CalloutTitle: string;
  s5CalloutText: string;
  s5bLabel: string;
  s5bTitle: string;
  s5bP1: string;
  s5bItems: { title: string; text: string }[];
  s6Label: string;
  s6Title: string;
  s6P1: string;
  s6Caption: string;
  s6DashCaption: string;
  s7Label: string;
  s7Title: string;
  s7Decisions: { title: string; text: string }[];
  s8Label: string;
  s8Title: string;
  s8P1: string;
  s8KeyApproval: string;
  s8KeyApprovalSub: string;
  s8KeyApprovalNote: string;
  s8KeyTicket: string;
  s8KeyTicketSub: string;
  s8KeyTicketLabel: string;
  s8PiecesLabel: string;
  s8PiecesValue: string;
  s8PiecesSub: string;
  s8SatLabel: string;
  s8SatValue: string;
  s8SatSub: string;
  s8SubsLabel: string;
  s8SubsValue: string;
  s8SubsSub: string;
  s8TimeLabel: string;
  s8TimeValue: string;
  s8TimeSub: string;
  s8BrandsTitle: string;
  s9Label: string;
  s9Title: string;
  s9P1: string;
  s9P2: string;
  s9Lessons: { title: string; text: string }[];
  s9Final: string;
  sideStrategicLabel: string;
  sideStrategic: string;
  sideBusinessLabel: string;
  sideBusiness: { label: string; value: string }[];
  sideStackLabel: string;
};

export const caseRepassaContent: Record<Lang, Content> = {
  pt: {
    tag1: 'IA & NoCode',
    tag2: 'Produto digital',
    period: '2024–2026',
    titlePart1: 'Repassa:',
    titlePart2: 'Captação\nInteligente.',
    hero: 'A Repassa ficou 5 meses sem captar peças e, na hora de voltar, ainda não sabia o que queria receber nem como explicar isso a quem vende. O time de dev não tinha espaço na esteira. Entrei com uma solução NoCode, feita com marketing, comercial e diretoria. A aprovação na triagem foi de 47% para 74%, e o ticket médio das peças, de cerca de R$ 75 para cerca de R$ 150.',
    meta: [
      { label: 'Empresa', value: 'Repassa · Grupo Renner' },
      { label: 'Meu papel', value: 'Product Designer · NoCode Lead' },
      { label: 'Ferramentas', value: 'Figma · Figma Make · Supabase · SendGrid' },
      { label: 'Duração do projeto', value: '6 meses' },
    ],
    coverLabel: 'Painel da captação',
    coverHeadline: '149.670 peças pré-aprovadas',
    coverSub: 'em produção · 2025–2026',
    s1Label: 'Problema',
    s1Title: '5 meses parada, e ainda sem saber o que queria receber.',
    s1P1: 'A Repassa é a plataforma de moda circular do Grupo Renner. Em certo momento, a empresa decidiu parar a captação de peças por 5 meses para se replanejar: entender que tipo de peça queria receber e organizar os critérios antes de reabrir.',
    s1P2: 'Os 5 meses passaram e a dúvida continuou. Ainda não estava claro quais peças aceitar nem como explicar isso ao vendedor, e o canal precisava reabrir.',
    s1P3: 'No modelo antigo, a pessoa comprava uma sacola, enchia com o que tinha em casa e mandava. Nada explicava os critérios no caminho. A maior parte das peças era reprovada no centro de distribuição (CD), depois de já ter custado transporte e trabalho de triagem.',
    s1HmwLabel: 'Como poderíamos',
    s1Hmw: '"Como reabrir a captação ensinando ao vendedor o que é aceito, sem depender do time de dev, que estava com a esteira cheia?"',
    s2Label: 'Antes da solução',
    s2Title: 'Como estava quando eu cheguei.',
    s2P1: 'O canal ia reabrir com o mesmo fluxo de sempre: comprar a sacola, encher e mandar. Em nenhum momento alguém dizia ao vendedor o que a Repassa aceitava.',
    s2RejectLabel: 'Taxa de reprovação no CD',
    s2RejectValue: '53%',
    s2RejectText: 'Só 47% das sacolas triadas eram aprovadas. O vendedor mandava sem conhecer os critérios.',
    s2TicketLabel: 'Ticket médio das peças recebidas',
    s2TicketValue: '≈ R$ 75',
    s2TicketText: 'Sem filtro na entrada, vinha de tudo, e o ticket médio mostrava isso.',
    s2NoFormTitle: 'Nada avisava o vendedor antes do envio',
    s2NoFormText: 'Nenhuma tela ou mensagem explicava quais marcas eram aceitas ou em que estado a peça precisava estar. Toda a triagem acontecia no CD, no fim da cadeia, onde corrigir sai mais caro.',
    s3Label: 'Meu papel',
    s3Title: 'Entrei porque o time de dev não tinha espaço e a captação precisava voltar.',
    s3P1: 'Não havia sprint livre nem estimativa viável. A captação teria que reabrir sem esperar a engenharia.',
    s3P2: 'Trabalhei direto com marketing, comercial e diretoria para decidir quais critérios contar ao vendedor, o que era inegociável e até onde o MVP podia ser imperfeito. Tinha que ser NoCode. E tinha que gerar dado de verdade, para o time aprender com ele.',
    s3Items: [
      { title: 'Combinar os critérios', text: 'Sessões com marketing, comercial e diretoria para definir as peças aceitas, o tom da comunicação e o que o formulário precisava ensinar antes do envio.' },
      { title: 'Desenhar e construir o formulário', text: 'Um passo a passo que explica as marcas aceitas e o estado das peças, com retorno antes do envio final. Usei IA para construir: no Figma Make, eu descrevia a tela e a regra, e ele gerava o código.' },
      { title: 'Automatizar com Supabase e SendGrid', text: 'Marca não aceita é bloqueada na entrada, o vendedor recebe e-mail automático e o time é avisado a cada cadastro. A operação roda sem a engenharia.' },
      { title: 'Montar o painel de acompanhamento', text: 'Submissões, aprovações, reprovações e ticket médio em tempo real, para o time ver se o formulário estava mesmo trazendo peças dentro do critério.' },
    ],
    s4Label: 'Solução',
    s4Title: 'Um formulário, as automações e um painel.',
    s4P1: 'São três partes ligadas entre si:',
    s4Layers: [
      { title: '1. O formulário do vendedor', text: 'Valida as marcas aceitas, dá opções claras de estado das peças e pede confirmação antes do envio. Esse atrito é de propósito e reduziu os cadastros fora do critério logo na entrada.' },
      { title: '2. As automações', text: 'O próprio formulário barra marcas não aceitas, cada cadastro novo avisa o time por e-mail e o vendedor recebe o resultado da análise automaticamente. Tudo com Supabase e SendGrid.' },
      { title: '3. O painel da operação', text: 'Feito com Supabase e Figma Make. Mostra em tempo real o total de submissões, as peças aprovadas e reprovadas, o tempo médio de análise, os vendedores sem conversão e as marcas mais enviadas.' },
    ],
    s5Label: 'O formulário em detalhe',
    s5Title: '4 etapas que explicam antes de aceitar.',
    s5P1: 'A ideia era o vendedor entender as regras antes de se comprometer. Cada tela tira uma dúvida, explica um critério ou separa o que a Repassa não recebe.',
    s5Steps: [
      { step: "Etapa 1/4", title: "Boas-vindas", text: "Antes de pedir qualquer dado, o formulário diz o que vende bem, quanto o vendedor recebe e o que a curadoria procura.", screens: [
        { label: "Marcas em alta", caption: "O que tem saída aparece primeiro" },
        { label: "Comissão com exemplo", caption: "De uma peça de R$ 100, ficam R$ 42 para quem vende" },
        { label: "O que buscamos", caption: "Conservação, marca, demanda e tendência" },
      ] },
      { step: "Etapa 2/4", title: "Seus dados", text: "O e-mail vem sozinho e decide o caminho: quem é novo completa o cadastro, quem volta encontra o que já enviou.", screens: [
        { label: "Só o e-mail", caption: "Um campo para começar" },
        { label: "Contato e aceite", caption: "Contato, histórico de venda e aceite do uso dos dados" },
        { label: "De volta", caption: "Envios anteriores, com o link da sacola em cada um" },
      ] },
      { step: "Etapa 3/4", title: "Suas peças", text: "A regra de aceite aparece na hora da escolha. Marca fora do critério não entra no cadastro.", screens: [
        { label: "Bloqueio na busca", caption: "A Shein aparece riscada e não pode ser marcada" },
        { label: "Lista completa", caption: "As 30 marcas não aceitas, a um toque" },
        { label: "Total e estado", caption: "Um cadastro geral, em vez de peça por peça" },
      ] },
      { step: "Etapa 4/4", title: "Confirmação", text: "O cadastro termina dizendo o que fazer em seguida, sem deixar ninguém esperando um retorno.", screens: [
        { label: "Sacola do Bem", caption: "36 peças cadastradas, 2 sacolas sugeridas" },
        { label: "Avaliação", caption: "Nota baixa abre um campo para dizer o motivo" },
        { label: "Próximos passos", caption: "O que fazer agora e como achar o link depois" },
      ] },
    ],
    s5Tour: { play: 'Continuar', pause: 'Pausar' },
    s5CalloutTitle: 'A decisão que mais pesou: mostrar o que NÃO é aceito',
    s5CalloutText: 'Enquanto pesquisa uma marca, o vendedor vê a lista de "Marcas não aceitas" (Shein, C&A, Forever 21, Riachuelo, Marisa e outras 25) e não consegue selecioná-las. Foi a mudança que mais atacou a principal causa de reprovação, porque ele descobre a regra antes de enviar a sacola.',
    s5bLabel: "Como evoluiu",
    s5bTitle: "De setembro a fevereiro, o fluxo foi ficando mais curto.",
    s5bP1: "Construí e mantive o formulário no Figma Make, que gera o código com IA. Supabase e SendGrid ficam por trás. Estas são as mudanças que mais mexeram no produto entre setembro de 2025 e fevereiro de 2026.",
    s5bItems: [
      { title: "Set 2025 · Cortei o cadastro peça por peça", text: "A primeira versão pedia marca, categoria e estado de cada peça. Tentei um limite, individual para poucas peças e geral para muitas, e fiquei só com o geral: tipos, marcas e total." },
      { title: "Nov 2025 · O aviso virou bloqueio", text: "Por um período, o vendedor ainda podia escolher marcas não aceitas. Elas passaram a aparecer riscadas e sem seleção." },
      { title: "Nov 2025 · O painel passou a trabalhar em lote", text: "Submissões em tabela, aprovação e reprovação de várias de uma vez, alerta para marcas restritas e exportação para planilha." },
      { title: "Jan 2026 · Fechei a brecha do espaço", text: "Digitar o nome de uma marca não aceita com um espaço no fim liberava o cadastro como marca nova. O texto passou a ser normalizado antes da comparação, e a lista foi de 6 para 30 marcas." },
      { title: "Fev 2026 · Tirei a espera do caminho", text: "Antes, o link da sacola dependia da aprovação do cadastro. Ele passou a aparecer na última tela, com a estimativa de sacolas, e pode ser reencontrado só com o e-mail." },
    ],
    s6Label: "Fluxo operacional",
    s6Title: "Do cadastro ao CD: o fluxo da pré-triagem.",
    s6P1: "Desenhei o fluxo inteiro da pré-triagem, do cadastro do vendedor à aprovação no CD, para marketing, comercial e operações combinarem quem decide o quê em cada etapa. O painel admin acompanhava esse fluxo: submissões, aprovações, reprovações e ranking de marcas.",
    s6Caption: "Fluxograma da pré-triagem (FigJam) · do cadastro à aprovação no CD",
    s6DashCaption: "Painel admin · renderizado a partir do código real do projeto, com dados fictícios (os dados de produção são confidenciais)",
    s7Label: 'Decisões de design',
    s7Title: 'O que abri mão para ganhar o quê.',
    s7Decisions: [
      { title: 'Um formulário mais longo, de propósito', text: 'Incluímos etapas de validação de marca antes do envio. Leva mais tempo para preencher, e chega muito menos cadastro fora do critério.' },
      { title: 'Celular primeiro', text: 'É pelo celular que o vendedor cadastra as peças. Desenhei tudo para rolagem vertical e o mínimo de digitação.' },
      { title: 'Erro avisado na hora', text: 'Cada campo é validado enquanto a pessoa preenche. Ela descobre o problema ali mesmo, antes do passo final.' },
      { title: 'Um painel para agir', text: 'Ele avisa o que está pendente de análise e quais vendedores seguem sem conversão. O time abre o painel para decidir o que fazer no dia.' },
    ],
    s8Label: 'Resultados',
    s8Title: 'A aprovação na triagem foi de 47% para 74%.',
    s8P1: 'O negócio olhava para dois números, a taxa de aprovação na triagem e o ticket médio das peças, e os dois subiram bastante. O formulário não explica tudo sozinho: os critérios de aceite foram redefinidos durante a pausa, então parte do ganho vem da regra nova. O que ele fez foi levar essa regra ao vendedor antes do envio, enquanto ainda era barato corrigir.',
    s8KeyApproval: 'Taxa de aprovação na triagem',
    s8KeyApprovalSub: 'aprovação das sacolas triadas no CD (+27 p.p.)',
    s8KeyApprovalNote: 'Conhecendo a regra antes, o vendedor mandou muito menos peça fora do critério.',
    s8KeyTicket: 'Ticket médio das peças recebidas',
    s8KeyTicketSub: 'por peça, em torno do dobro dos ≈ R$ 75 de antes.',
    s8KeyTicketLabel: '≈ R$ 150',
    s8PiecesLabel: 'Peças pré-aprovadas',
    s8PiecesValue: '149.670',
    s8PiecesSub: 'no formulário, antes do envio ao CD',
    s8SatLabel: 'Satisfação dos vendedores',
    s8SatValue: '4,0',
    s8SatSub: '339 avaliações coletadas',
    s8SubsLabel: 'Submissões processadas',
    s8SubsValue: '2.410',
    s8SubsSub: '152.101 peças avaliadas no formulário',
    s8TimeLabel: 'Tempo médio de análise',
    s8TimeValue: '25,7h',
    s8TimeSub: 'Da submissão até a decisão final',
    s8BrandsTitle: 'As 10 marcas mais enviadas',
    s9Label: 'Aprendizados',
    s9Title: 'O que funcionou, o que não funcionou e o que eu faria diferente.',
    s9P1: 'Trabalhar sem dev me obrigou a ser claro: com NoCode, cada decisão tinha que fazer sentido para quem não programa. Os dados do painel também guiaram o que veio depois. A operação mudou a logística para acelerar a análise, e o negócio ajustou as regras e deixou de receber peças masculinas e marcas de baixo desempenho.',
    s9P2: 'O que mais me surpreendeu foi o ticket médio praticamente dobrar, de cerca de R$ 75 para cerca de R$ 150. Sabendo o que era aceito, o vendedor passou a mandar peças de mais valor. O formulário virou uma curadoria sem querer.',
    s9Lessons: [
      { title: 'Eu separaria os 845 vendedores desde o dia 1', text: 'O painel mostrou que 845 vendedores nunca tinham vendido nenhuma peça. Só enxergamos esse grupo quando ele entrou em produção, semanas depois do lançamento.' },
      { title: 'Subestimei as 25,7h de análise', text: 'O formulário trouxe mais cadastros dentro do critério, e o gargalo passou para a análise humana no CD. Eram 25,7h em média, com o vendedor esperando sem nenhum retorno.' },
    ],
    s9Final: 'Um painel só ajuda se mostrar o problema enquanto ainda dá tempo de resolver. O nosso chegou semanas depois do lançamento.',
    sideStrategicLabel: 'O que ficou',
    sideStrategic: '"Quem entendia os critérios mandava peças melhores. No fim, explicar a regra antes do envio foi um experimento de negócio."',
    sideBusinessLabel: 'Resultados de negócio',
    sideBusiness: [
      { label: 'Aprovação na triagem', value: '47% → 74%' },
      { label: 'Ticket médio', value: '≈ R$ 75 → 150' },
    ],
    sideStackLabel: 'Ferramentas',
  },
  en: {
    tag1: 'AI & NoCode',
    tag2: 'Digital product',
    period: '2024–2026',
    titlePart1: 'Repassa:',
    titlePart2: 'Smart\nIntake.',
    hero: "Repassa, a resale marketplace, stopped taking in clothes for 5 months. When it was time to reopen, the company still didn't know what it wanted to receive or how to explain that to sellers, and the dev team had no room. I stepped in with a NoCode solution built with marketing, sales and leadership. Screening approval went from 47% to 74%, and the average price of an item from around R$ 75 to around R$ 150.",
    meta: [
      { label: 'Company', value: 'Repassa · Grupo Renner' },
      { label: 'My role', value: 'Product Designer · NoCode Lead' },
      { label: 'Tools', value: 'Figma · Figma Make · Supabase · SendGrid' },
      { label: 'Project length', value: '6 months' },
    ],
    coverLabel: 'Intake dashboard',
    coverHeadline: '149,670 items pre-approved',
    coverSub: 'in production · 2025–2026',
    s1Label: 'Problem',
    s1Title: 'Closed for 5 months, and still unsure what to accept.',
    s1P1: "Repassa is the secondhand fashion platform of Grupo Renner, one of Brazil's fashion retail groups. At one point the company paused all item intake for 5 months to replan: work out what kind of pieces it wanted and sort out the criteria before reopening.",
    s1P2: "Five months went by and the question was still open. It wasn't clear which items to accept or how to explain that to sellers, and the channel had to reopen.",
    s1P3: 'In the old model, people bought a bag, filled it with whatever they had at home and sent it in. Nothing along the way explained the criteria. Most items were rejected at the distribution center (DC), after the company had already paid for shipping and screening work.',
    s1HmwLabel: 'How might we',
    s1Hmw: '"How might we reopen intake and teach sellers what we accept, without relying on a dev team whose pipeline was full?"',
    s2Label: 'Before',
    s2Title: 'What I walked into.',
    s2P1: 'The channel was about to reopen with the same old flow: buy the bag, fill it, send it. At no point did anyone tell sellers what Repassa accepted.',
    s2RejectLabel: 'Rejection rate at the DC',
    s2RejectValue: '53%',
    s2RejectText: 'Only 47% of screened bags were approved. Sellers were shipping without knowing the criteria.',
    s2TicketLabel: 'Average price of items received',
    s2TicketValue: '≈ R$ 75',
    s2TicketText: 'With no filter at the door, everything came in, and the average price showed it.',
    s2NoFormTitle: 'Nothing warned sellers before they shipped',
    s2NoFormText: 'No screen or message explained which brands were accepted or what condition items had to be in. All screening happened at the DC, at the end of the chain, where fixing things costs the most.',
    s3Label: 'My role',
    s3Title: 'I came in because dev had no room and intake had to come back.',
    s3P1: 'There was no free sprint and no workable estimate. Intake would have to reopen without waiting for engineering.',
    s3P2: 'I worked directly with marketing, sales and leadership to decide which criteria to share with sellers, what was non-negotiable and how rough the MVP could be. It had to be NoCode. And it had to produce real data the team could learn from.',
    s3Items: [
      { title: 'Agreeing on the criteria', text: 'Sessions with marketing, sales and leadership to define which items to accept, the tone of voice and what the form had to teach before anything was shipped.' },
      { title: 'Designing and building the form', text: 'A step-by-step flow that explains accepted brands and item condition, with feedback before the final submission. I used AI to build it: in Figma Make, I described the screen and the rule, and it generated the code.' },
      { title: 'Automating with Supabase and SendGrid', text: 'Brands we don’t accept are blocked at entry, sellers get automatic emails and the team is alerted on every new submission. Operations run without engineering.' },
      { title: 'Setting up the dashboard', text: 'Submissions, approvals, rejections and average price in real time, so the team could see whether the form was really bringing in items that met the criteria.' },
    ],
    s4Label: 'Solution',
    s4Title: 'A form, the automations and a dashboard.',
    s4P1: 'Three parts, all connected:',
    s4Layers: [
      { title: '1. The seller form', text: 'It checks brands, gives clear options for item condition and asks for confirmation before submitting. That friction is on purpose, and it cut off-criteria submissions right at the door.' },
      { title: '2. The automations', text: 'The form blocks brands we don’t accept, each new submission emails the team, and sellers get their review result automatically. All of it on Supabase and SendGrid.' },
      { title: '3. The operations dashboard', text: 'Built with Supabase and Figma Make. It shows total submissions, approved and rejected items, average review time, sellers with no conversion and the most-sent brands, in real time.' },
    ],
    s5Label: 'The form up close',
    s5Title: '4 steps that explain before they accept.',
    s5P1: 'The point was for sellers to understand the rules before committing. Each screen answers a question, explains a criterion or filters out what Repassa doesn’t take.',
    s5Steps: [
      { step: "Step 1/4", title: "Welcome", text: "Before asking for any data, the form says what sells well, how much the seller gets and what our curators look for.", screens: [
        { label: "In-demand brands", caption: "What sells comes first" },
        { label: "Commission, with an example", caption: "From a R$ 100 item, the seller keeps R$ 42" },
        { label: "What we look for", caption: "Condition, brand, demand and trend" },
      ] },
      { step: "Step 2/4", title: "Your details", text: "Email comes on its own and sets the path: new sellers complete their details, returning ones find what they already sent.", screens: [
        { label: "Just the email", caption: "One field to start" },
        { label: "Contact and consent", caption: "Contact, selling history and data consent" },
        { label: "Coming back", caption: "Past submissions, each with its bag link" },
      ] },
      { step: "Step 3/4", title: "Your items", text: "The rule shows up at the moment of choice. Brands that don't meet the criteria can't be added.", screens: [
        { label: "Blocked in search", caption: "Shein shows struck through and can't be selected" },
        { label: "Full list", caption: "All 30 brands we don't accept, one tap away" },
        { label: "Total and condition", caption: "One general form instead of item by item" },
      ] },
      { step: "Step 4/4", title: "Confirmation", text: "The form ends by saying what to do next, so nobody is left waiting for a reply.", screens: [
        { label: "The bag", caption: "36 items registered, 2 bags suggested" },
        { label: "Rating", caption: "A low score opens a field to say why" },
        { label: "Next steps", caption: "What to do now and how to find the link later" },
      ] },
    ],
    s5Tour: { play: 'Play', pause: 'Pause' },
    s5CalloutTitle: "The decision that mattered most: showing what we DON'T accept",
    s5CalloutText: 'While searching for a brand, sellers see the list of "Brands we don\'t accept" (Shein, C&A, Forever 21, Riachuelo, Marisa and 25 others) and can\'t select them. No other change went after the main cause of rejection as directly, because sellers now learn the rule before shipping the bag.',
    s5bLabel: "How it evolved",
    s5bTitle: "From September to February, the flow kept getting shorter.",
    s5bP1: "I built and maintained the form in Figma Make, which generates the code with AI. Supabase and SendGrid run behind it. These are the changes that shaped the product the most between September 2025 and February 2026.",
    s5bItems: [
      { title: "Sep 2025 · I cut the item-by-item form", text: "The first version asked for the brand, category and condition of every item. I tried a threshold, individual for a few items and general for many, then kept only the general one: types, brands and total." },
      { title: "Nov 2025 · The warning became a block", text: "For a while, sellers could still pick brands we don't accept. Now they show up struck through and can't be selected." },
      { title: "Nov 2025 · The dashboard went bulk", text: "Submissions in a table, approving or rejecting several at once, alerts for restricted brands and spreadsheet export." },
      { title: "Jan 2026 · I closed the trailing-space loophole", text: "Typing a blocked brand with a space at the end let it through as a new brand. Text is now normalized before the comparison, and the list went from 6 to 30 brands." },
      { title: "Feb 2026 · I took the wait out", text: "The bag link used to depend on approval. It now appears on the last screen, with an estimate of how many bags you need, and you can find it again with just your email." },
    ],
    s6Label: "Operational flow",
    s6Title: "From sign-up to the DC: the pre-screening flow.",
    s6P1: "I mapped the whole pre-screening flow, from seller sign-up to approval at the DC, so marketing, sales and operations could agree on who decides what at each step. The admin panel tracked that flow: submissions, approvals, rejections and brand ranking.",
    s6Caption: "Pre-screening flowchart (FigJam) · from sign-up to approval at the DC",
    s6DashCaption: "Admin panel · rendered from the project's real code, with made-up data (production data is confidential)",
    s7Label: 'Design decisions',
    s7Title: 'What I gave up, and what I got for it.',
    s7Decisions: [
      { title: 'A longer form, on purpose', text: 'We added brand checks before submission. The form takes longer to fill in, and far fewer off-criteria submissions come through.' },
      { title: 'Mobile first', text: 'Sellers register their items on their phones. I designed everything for vertical scrolling and as little typing as possible.' },
      { title: 'Errors caught on the spot', text: 'Each field is checked as people fill it in. They find the problem right there, before the last step.' },
      { title: 'A dashboard for acting', text: 'It flags what is waiting for review and which sellers still have no conversion. The team opens it to decide what to do that day.' },
    ],
    s8Label: 'Results',
    s8Title: 'Screening approval went from 47% to 74%.',
    s8P1: "The business watched two numbers, screening approval and average item price, and both went up a lot. The form doesn't explain all of it: the acceptance criteria were redefined during the pause, so part of the gain comes from the new rules. What the form did was get those rules to sellers before they shipped, while fixing things was still cheap.",
    s8KeyApproval: 'Screening approval rate',
    s8KeyApprovalSub: 'approval of bags screened at the DC (+27 pp)',
    s8KeyApprovalNote: 'Knowing the rule up front, sellers sent far fewer off-criteria items.',
    s8KeyTicket: 'Average price of items received',
    s8KeyTicketSub: 'per item, around double the previous ≈ R$ 75.',
    s8KeyTicketLabel: '≈ R$ 150',
    s8PiecesLabel: 'Items pre-approved',
    s8PiecesValue: '149,670',
    s8PiecesSub: 'in the form, before shipping to the DC',
    s8SatLabel: 'Seller satisfaction',
    s8SatValue: '4.0',
    s8SatSub: '339 ratings collected',
    s8SubsLabel: 'Submissions processed',
    s8SubsValue: '2,410',
    s8SubsSub: '152,101 items assessed in the form',
    s8TimeLabel: 'Average review time',
    s8TimeValue: '25.7h',
    s8TimeSub: 'From submission to final decision',
    s8BrandsTitle: 'The 10 most-sent brands',
    s9Label: 'Learnings',
    s9Title: "What worked, what didn't and what I'd do differently.",
    s9P1: "Working without developers forced me to be clear: with NoCode, every decision had to make sense to someone who doesn't code. The dashboard data also guided what came next. Operations changed the logistics to speed up review, and the business adjusted the rules and stopped taking menswear and low-performing brands.",
    s9P2: 'What surprised me most was the average price nearly doubling, from around R$ 75 to around R$ 150. Once sellers knew what was accepted, they started sending more valuable pieces. The form ended up curating by accident.',
    s9Lessons: [
      { title: "I'd segment the 845 sellers from day 1", text: 'The dashboard showed that 845 sellers had never sold a single item. We only saw that group once it went live, weeks after launch.' },
      { title: 'I underestimated the 25.7h review time', text: 'The form brought in more submissions that met the criteria, and the bottleneck moved to human review at the DC. It took 25.7h on average, with sellers waiting and hearing nothing.' },
    ],
    s9Final: 'A dashboard only helps if it shows the problem while there is still time to fix it. Ours arrived weeks after launch.',
    sideStrategicLabel: 'What stayed with me',
    sideStrategic: '"Sellers who understood the criteria sent better items. In the end, explaining the rule up front was a business experiment."',
    sideBusinessLabel: 'Business results',
    sideBusiness: [
      { label: 'Screening approval', value: '47% → 74%' },
      { label: 'Average item price', value: '≈ R$ 75 → 150' },
    ],
    sideStackLabel: 'Tools',
  },
  es: {
    tag1: 'IA & NoCode',
    tag2: 'Producto Digital',
    period: '2024–2026',
    titlePart1: 'Repassa:',
    titlePart2: 'Captación\nInteligente.',
    hero: 'Repassa había pausado la captación de piezas durante 5 meses y, al retomar, aún no sabía qué quería recibir ni cómo comunicarlo. Con el equipo de dev sin disponibilidad, entré con una solución NoCode — trabajando con marketing, comercial y dirección — que llevó la aprobación en selección del 47% al 74% y llevó el ticket promedio de las piezas de cerca de R$ 75 a cerca de R$ 150.',
    meta: [
      { label: 'Empresa', value: 'Repassa · Grupo Renner' },
      { label: 'Mi rol', value: 'Product Designer · NoCode Lead' },
      { label: 'Herramientas', value: 'Figma · Figma Make · Supabase · SendGrid' },
      { label: 'Duración del proyecto', value: '6 meses' },
    ],
    coverLabel: 'Dashboard de Captación',
    coverHeadline: '149.670 piezas preaprobadas',
    coverSub: 'en producción · 2025–2026',
    s1Label: 'Problema',
    s1Title: '5 meses pausada. Al retomar, aún sin saber qué quería recibir.',
    s1P1: 'Repassa es la plataforma de moda circular del Grupo Renner. En un momento, la empresa decidió pausar completamente la captación de piezas durante 5 meses — el objetivo era replanificar, entender mejor el perfil de piezas que querían recibir y organizar los criterios antes de reabrir el canal.',
    s1P2: 'El problema es que, después de 5 meses, la empresa aún estaba en el limbo. No había claridad sobre qué piezas aceptar ni cómo comunicar esos criterios al vendedor. Y el canal necesitaba reabrir.',
    s1P3: 'El modelo anterior no tenía ningún formulario educativo: el usuario compraba una bolsa, la llenaba con lo que tenía en casa y la enviaba. El resultado llegaba al centro de distribución y la mayoría de las piezas era rechazada — un costo operativo enorme, tanto logístico como humano, para procesar piezas que nunca debieron haber entrado al flujo.',
    s1HmwLabel: 'How Might We',
    s1Hmw: '"¿Cómo reabrir la captación educando al vendedor sobre lo que es aceptado, sin depender del equipo de dev que estaba sin capacidad?"',
    s2Label: 'Antes de la solución',
    s2Title: 'El escenario que encontré al entrar al proyecto.',
    s2P1: 'El canal de captación se estaba reabriendo después de 5 meses sin operar. El modelo antiguo no tenía ninguna capa de educación — el flujo era simple y brutal: compra la bolsa, pon lo que tienes en casa, envía.',
    s2RejectLabel: 'Tasa de rechazo en CD',
    s2RejectValue: '53%',
    s2RejectText: 'Solo el 47% de las bolsas seleccionadas se aprobaba: la mayoría de las piezas que llegaban al centro de distribución eran rechazadas. El vendedor no tenía información sobre criterios antes de enviar.',
    s2TicketLabel: 'Ticket promedio de piezas recibidas',
    s2TicketValue: '≈ R$ 75',
    s2TicketText: "Sin filtro en la entrada, cualquier pieza entraba, y el ticket promedio lo reflejaba.",
    s2NoFormTitle: 'No existía ningún formulario educativo',
    s2NoFormText: 'No había pantalla, flujo ni comunicación alguna explicando al vendedor qué marcas eran aceptadas o en qué estado debían estar las piezas. La selección era 100% hecha en el CD, al final de la cadena, donde corregir cuesta más.',
    s3Label: 'Mi Rol',
    s3Title: 'Entré cuando el equipo de dev no tenía espacio, y se necesitaba resultado rápido.',
    s3P1: 'El equipo de dev no tenía espacio. Ningún sprint disponible, ninguna estimación viable. La captación necesitaba reabrir, pero no podía depender de ingeniería.',
    s3P2: 'Trabajé directamente con marketing, comercial y dirección para definir qué necesitaba existir: qué criterios comunicar al vendedor, qué era innegociable y hasta dónde un MVP podía ser imperfecto. La solución tenía que ser NoCode, y tenía que generar datos reales para que el equipo aprendiera de ellos.',
    s3Items: [
      { title: 'Alineación cross-funcional', text: 'Sesiones con marketing, comercial y dirección para definir criterios de piezas aceptadas, tono de comunicación y qué necesitaba enseñar el formulario antes del envío.' },
      { title: 'Diseño & construcción del formulario educativo', text: 'Flujo step-by-step que educara al vendedor sobre marcas aceptadas y estado de las piezas, con feedback antes del envío final.' },
      { title: 'Automatizaciones con Supabase + SendGrid', text: 'Bloqueo de marcas no aceptadas en la entrada, correos automáticos al vendedor y aviso al equipo por cada registro nuevo, sin depender de ingeniería para operar.' },
      { title: 'Dashboard de monitoreo en tiempo real', text: 'Panel admin que permitió al equipo estudiar si el formulario realmente traía piezas calificables, con datos de envíos, aprobaciones, rechazos y ticket promedio.' },
    ],
    s4Label: 'Solución',
    s4Title: 'Un ecosistema de captación, no solo un formulario.',
    s4P1: 'La solución se arquitectó en tres capas integradas:',
    s4Layers: [
      { title: 'Capa 1: Experiencia del Vendedor', text: 'Formulario guiado con validación contextual de marcas aceptadas, opciones claras de estado de las piezas y confirmación antes del envío. La fricción positiva redujo envíos descalificados en la entrada.' },
      { title: 'Capa 2: Automatización & Selección', text: 'El propio formulario bloquea marcas no aceptadas, cada registro nuevo avisa al equipo por correo, y el vendedor recibe el resultado del análisis automáticamente, con Supabase y SendGrid.' },
      { title: 'Capa 3: Dashboard Operativo', text: 'Panel admin construido con Supabase + Figma Make, mostrando métricas en tiempo real: total de envíos, piezas aprobadas, rechazos, tiempo promedio de análisis, vendedores sin conversión y ranking de marcas más enviadas.' },
    ],
    s5Label: 'El Formulario en Detalle',
    s5Title: '4 etapas que educaban antes de aceptar.',
    s5P1: 'El formulario fue construido para que el vendedor entendiera las reglas de la plataforma antes de comprometerse. Cada pantalla tenía una función: reducir incertidumbre, establecer criterios y filtrar piezas incompatibles desde el pre-análisis.',
    s5Steps: [
      { step: "Etapa 1/4", title: "Bienvenida", text: "Antes de pedir datos, el formulario muestra qué se vende bien, cuánto recibe el vendedor y qué busca la curaduría.", screens: [
        { label: "Marcas con demanda", caption: "Lo que se vende aparece primero" },
        { label: "Comisión con ejemplo", caption: "De una prenda de R$ 100, quedan R$ 42 para quien vende" },
        { label: "Qué buscamos", caption: "Conservación, marca, demanda y tendencia" },
      ] },
      { step: "Etapa 2/4", title: "Tus datos", text: "El correo viene solo y define el camino: quien es nuevo completa el registro, quien vuelve encuentra lo que ya envió.", screens: [
        { label: "Solo el correo", caption: "Un campo para empezar" },
        { label: "Contacto y consentimiento", caption: "Contacto, historial de venta y consentimiento de datos" },
        { label: "De vuelta", caption: "Envíos anteriores, cada uno con el enlace de la bolsa" },
      ] },
      { step: "Etapa 3/4", title: "Tus prendas", text: "La regla de aceptación aparece al momento de elegir. Una marca fuera del criterio no entra.", screens: [
        { label: "Bloqueo en la búsqueda", caption: "Shein aparece tachada y no se puede marcar" },
        { label: "Lista completa", caption: "Las 30 marcas no aceptadas, a un toque" },
        { label: "Total y estado", caption: "Un registro general, en vez de prenda por prenda" },
      ] },
      { step: "Etapa 4/4", title: "Confirmación", text: "El registro termina con el próximo paso en la mano, sin esperar respuesta.", screens: [
        { label: "La bolsa", caption: "36 prendas registradas, 2 bolsas sugeridas" },
        { label: "Evaluación", caption: "Una nota baja abre un campo para decir el motivo" },
        { label: "Próximos pasos", caption: "Qué hacer ahora y cómo encontrar el enlace después" },
      ] },
    ],
    s5Tour: { play: 'Continuar', pause: 'Pausar' },
    s5CalloutTitle: 'La decisión de diseño más importante: mostrar lo que NO se acepta',
    s5CalloutText: "En la etapa de marcas, mientras el vendedor busca, ve la lista de \"Marcas no aceptadas\" (Shein, C&A, Forever 21, Riachuelo, Marisa y otras 25) y no puede seleccionarlas. Fue el cambio que más atacó la principal causa de rechazo: el vendedor descubre que la marca no se acepta antes de enviar, y no en el CD.",
    s5bLabel: "Cómo evolucionó",
    s5bTitle: "De septiembre a febrero, el flujo se fue acortando.",
    s5bP1: "Construí y mantuve el formulario en Figma Make, con Supabase y SendGrid detrás. Entre septiembre de 2025 y febrero de 2026, estos cambios fueron los que más movieron el producto.",
    s5bItems: [
      { title: "Sep 2025 · Quité el registro prenda por prenda", text: "La primera versión pedía marca, categoría y estado de cada prenda. Probé un límite, individual para pocas y general para muchas, y me quedé solo con el general: tipos, marcas y total." },
      { title: "Nov 2025 · El aviso se volvió bloqueo", text: "Por un período, el vendedor aún podía elegir marcas no aceptadas. Pasaron a aparecer tachadas y sin selección." },
      { title: "Nov 2025 · El panel pasó a trabajar por lotes", text: "Envíos en tabla, aprobación y rechazo de varios a la vez, alerta de marcas restringidas y exportación a planilla." },
      { title: "Ene 2026 · Cerré la brecha del espacio", text: "Escribir una marca no aceptada con un espacio al final permitía registrarla como nueva. El texto pasó a normalizarse antes de comparar, y la lista fue de 6 a 30 marcas." },
      { title: "Feb 2026 · Quité la espera", text: "Antes, el enlace de la bolsa dependía de la aprobación. Pasó a aparecer en la última pantalla, con la estimación de bolsas, y se puede reencontrar solo con el correo." },
    ],
    s6Label: "Flujo operativo",
    s6Title: "Del registro al CD: el flujo de la preselección.",
    s6P1: "Diseñé el flujo completo de la preselección, del registro del vendedor a la aprobación en el CD, para alinear marketing, comercial y operaciones sobre quién decide qué en cada etapa. Sobre él, el panel admin seguía envíos, aprobaciones, rechazos y ranking de marcas.",
    s6Caption: "Diagrama de flujo de la preselección (FigJam) · del registro a la aprobación en el CD",
    s6DashCaption: "Panel admin · renderizado a partir del código real del proyecto, con datos ficticios (los datos de producción son confidenciales)",
    s7Label: 'Decisiones de Diseño',
    s7Title: 'Trade-offs que guiaron el producto.',
    s7Decisions: [
      { title: 'Fricción Positiva en el Formulario', text: 'Agregamos pasos de validación de marcas antes del envío. Esto aumentó el tiempo del formulario, pero redujo drásticamente envíos fuera de criterio.' },
      { title: 'Mobile-First por defecto', text: 'Los vendedores registran las piezas por celular. Todo el flujo fue diseñado para scroll vertical natural, con mínimo de tipeo.' },
      { title: 'Feedback Inmediato de Errores', text: 'Validaciones async por campo. El vendedor descubre incompatibilidades antes del paso final, no después de completar 8 pasos.' },
      { title: 'Dashboard como producto, no reporte', text: 'El panel admin fue diseñado para decisión, no solo consulta. Alertas de pendientes en análisis y vendedores sin conversión hacen la gestión proactiva.' },
    ],
    s8Label: 'Resultados',
    s8Title: "Educar antes del envío llevó la aprobación del 47% al 74%.",
    s8P1: 'Los dos números que más importaban para el negocio — tasa de aprobación en selección y ticket promedio de piezas — cambiaron de forma significativa. Una salvedad honesta: los criterios de aceptación fueron redefinidos por el negocio durante la pausa, así que parte de la mejora viene de las reglas nuevas. El papel del formulario fue llevar esas reglas al vendedor antes del envío, y no después, en el centro de distribución, donde corregir cuesta más.',
    s8KeyApproval: 'Impacto principal · Tasa de aprobación en selección',
    s8KeyApprovalSub: 'aprobación de bolsas seleccionadas en el CD (+27 p.p.)',
    s8KeyApprovalNote: 'Educar al vendedor antes del envío redujo drásticamente las piezas fuera de criterio.',
    s8KeyTicket: 'Impacto principal · Ticket promedio de piezas recibidas',
    s8KeyTicketSub: 'por pieza, cerca del doble de los ≈ R$ 75 de antes.',
    s8KeyTicketLabel: '≈ R$ 150',
    s8PiecesLabel: 'Piezas preaprobadas',
    s8PiecesValue: '149.670',
    s8PiecesSub: 'en el formulario, antes del envío al CD',
    s8SatLabel: 'Satisfacción de Vendedores',
    s8SatValue: '4.0',
    s8SatSub: '339 evaluaciones recolectadas',
    s8SubsLabel: 'Envíos procesados',
    s8SubsValue: '2.410',
    s8SubsSub: '152.101 piezas evaluadas en el formulario',
    s8TimeLabel: 'Tiempo promedio de análisis',
    s8TimeValue: '25.7h',
    s8TimeSub: 'Del envío a la decisión final',
    s8BrandsTitle: 'Top 10 Marcas Más Enviadas',
    s9Label: 'Aprendizajes',
    s9Title: 'Lo que funcionó, lo que no, y lo que haría diferente.',
    s9P1: 'Trabajar sin dev fue lo que forzó claridad. Con NoCode, cada decisión tenía que tener sentido para alguien que no programa. Y los datos del panel orientaron los pasos siguientes: después de esta evaluación, la operación cambió la logística para acelerar el análisis y el negocio ajustó las reglas, dejando de recibir piezas masculinas y marcas de bajo desempeño.',
    s9P2: 'El resultado que más me sorprendió fue que el ticket promedio prácticamente se duplicó, de cerca de R$ 75 a cerca de R$ 150. Al enseñar al vendedor lo que era aceptado, filtramos naturalmente piezas de mayor valor. El formulario se convirtió en curación involuntaria.',
    s9Lessons: [
      { title: 'Lo que haría diferente: segmentar a los 845 vendedores desde el día 1', text: 'El dashboard reveló que 845 vendedores nunca habían vendido ninguna pieza. Ese grupo solo se volvió visible cuando el panel entró a producción, semanas después del lanzamiento.' },
      { title: 'Lo que subestimé: el tiempo promedio de análisis de 25,7h', text: 'El formulario trajo más envíos calificados, pero el cuello de botella se desplazó al análisis humano en el CD. Con 25,7h de promedio, el vendedor esperaba sin feedback.' },
    ],
    s9Final: 'Los dashboards no son reportes — son instrumentos de decisión. Si el panel no hace visible lo que importa antes de que se vuelva problema, llegó tarde.',
    sideStrategicLabel: 'Aprendizaje Estratégico',
    sideStrategic: '"Educar al vendedor antes del envío no fue solo UX — fue un experimento de negocio. Quienes entendían los criterios enviaban piezas mejores."',
    sideBusinessLabel: 'Resultados de negocio',
    sideBusiness: [
      { label: 'Aprobación en selección', value: '47% → 74%' },
      { label: 'Ticket promedio', value: '≈ R$ 75 → 150' },
    ],
    sideStackLabel: 'Stack técnico',
  },
};
