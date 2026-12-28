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
  s2P2: string;
  s2Items: { title: string; text: string }[];
  s3Label: string;
  s3Title: string;
  s3P1: string;
  s3Step1Title: string;
  s3Step1Text: string;
  s3Step2Title: string;
  s3Step2P: string;
  s3Params: string[];
  s3Step3Title: string;
  s3Step3P: string;
  s3Tags: string[];
  s3Arrow: string;
  s3Example: string;
  s3Step4Title: string;
  s3Step4Text: string;
  s4Label: string;
  s4Title: string;
  s4P1: string;
  s4Screens: string[];
  s4Callout: string;
  s4CalloutText: string;
  s5Label: string;
  s5Title: string;
  s5P1: string;
  s5Caption: string;
  /* Resultados */
  s6Label: string;
  s6Title: string;
  s6P1: string;
  s6Metric1Label: string;
  s6Metric1Value: string;
  s6Metric1Text: string;
  s6Metric2Label: string;
  s6Metric2Value: string;
  s6Metric2Text: string;
  s6Kpis: { value: string; label: string }[];
  s6CalloutTitle: string;
  s6CalloutText: string;
  /* Decisões de Arquitetura */
  s7Label: string;
  s7Title: string;
  s7Decisions: { title: string; text: string }[];
  /* Aprendizados */
  s8Label: string;
  s8Title: string;
  s8P1: string;
  s8P2: string;
  s8Lessons: { title: string; text: string }[];
  s8FinalLabel: string;
  s8Final: string;
  /* Sidebar */
  sideStrategicLabel: string;
  sideStrategic: string;
  sideDeliveryLabel: string;
  sideDelivery: { label: string; value: string }[];
  sideStackLabel: string;
};

export const caseFavoritasContent: Record<Lang, Content> = {
  pt: {
    tag1: 'Produto digital',
    tag2: 'Backoffice · Frontend',
    period: '2024–2026',
    titlePart1: 'Repassa:',
    titlePart2: 'Favoritas &\nInfluencers.',
    hero: 'A Repassa já tinha influencers vendendo no marketplace, mas o sistema tratava essas pessoas como qualquer outro vendedor. Desenhei a jornada do zero: os planos e as regras de bônus no backoffice e, no app, as vitrines em que o comprador encontra esses perfis.',
    meta: [
      { label: 'Empresa', value: 'Repassa · Grupo Renner' },
      { label: 'Meu papel', value: 'Product Designer · Arquitetura da jornada' },
      { label: 'Ferramentas', value: 'Figma · Miro' },
      { label: 'Times envolvidos', value: 'Produto · Engenharia · Negócios' },
    ],
    coverLabel: 'Programa de influencers',
    coverHeadline: 'Do zero ao ar.',
    coverSub: 'backoffice + frontend · 2024–2026',
    s1Label: 'Contexto',
    s1Title: 'Havia influencers vendendo no marketplace, e o sistema não sabia.',
    s1P1: 'A Repassa é o marketplace de moda circular do Grupo Renner. Conforme a plataforma cresceu, um grupo de vendedores foi se destacando: influencers de moda, com audiência própria, que usavam o app para vender as peças do closet e as de seus seguidores.',
    s1P2: 'Para o backoffice, uma influencer com 500 mil seguidores era igual a qualquer vendedor cadastrado. Ela não tinha plano nem comissão diferentes, e ninguém a encontrava no app, porque não existia vitrine.',
    s1P3: 'O negócio queria que esses perfis ajudassem a vender mais, só que não havia nada pronto para isso, no backoffice ou no app.',
    s1HmwLabel: 'Como poderíamos',
    s1Hmw: '"Como criar uma estrutura que diferencie influencers de vendedores comuns, com planos próprios e vitrines visíveis, sem dar dois sistemas paralelos para a engenharia manter?"',
    s2Label: 'Meu papel',
    s2Title: 'Desenhei o caminho inteiro, do plano à vitrine.',
    s2P1: 'A maior parte do trabalho foi modelo de dados e regra de negócio. Tínhamos que decidir o que era um "plano", quais parâmetros ele controlava, como agrupar os vendedores e como isso chegaria ao comprador no app.',
    s2P2: 'Fiz o fluxograma da arquitetura, defini as regras de clusterização, conduzi os fluxos do backoffice e desenhei as vitrines. Fiquei entre produto, engenharia e negócios, puxando as decisões difíceis para antes do lançamento.',
    s2Items: [
      { title: 'Arquitetura', text: 'Lógica dos planos e regras' },
      { title: 'Backoffice', text: 'Gerenciador de planos' },
      { title: 'Frontend', text: 'Vitrines e perfis' },
    ],
    s3Label: 'Arquitetura dos planos',
    s3Title: 'A lógica que montei com produto e engenharia.',
    s3P1: 'Começamos pelo modelo. Um plano precisava controlar os parâmetros financeiros e os de clusterização separadamente, então um simples rótulo no cadastro não resolvia. E cada vendedor ficaria em um plano por vez, para as regras não se atropelarem.',
    s3Step1Title: 'Criar o plano',
    s3Step1Text: 'Nome, descrição e responsável. Exemplos: "Favoritas", "Influencer", "Vendedor comum".',
    s3Step2Title: 'Vincular regras de bonificação',
    s3Step2P: '8 parâmetros configuráveis por plano:',
    s3Params: ['Adesão taxa', 'Adesão frete', 'Reversa frete', 'Reprovadas taxa', 'Reprovadas frete', 'Comissão padrão', 'Tarifa fixa', 'Cupom subsidiado'],
    s3Step3Title: 'Regras de clusterização → bonificação adicional',
    s3Step3P: 'Até 2 regras por plano. Critérios:',
    s3Tags: ['Departamento', 'Categoria', 'Marca', 'Vigência', 'Faixa de preço'],
    s3Arrow: '→ % bonificação',
    s3Example: 'Ex: Feminino · Jaquetas · Zara · R$100–200 · vigência 10/07 → 80% bônus',
    s3Step4Title: 'Vincular vendedor ao plano',
    s3Step4Text: 'Um a um ou em massa, por CSV. Cada vendedor fica em um plano por vez.',
    s4Label: 'Backoffice',
    s4Title: 'O gerenciador de planos.',
    s4P1: 'Os planos são geridos no backoffice da Repassa. Projetei os fluxos de criação, edição, clusterização e vinculação direto com a engenharia.',
    s4Screens: ['Gerenciador de planos', 'Criar plano · dados básicos', 'Criar plano · bonificações', 'Criar plano · regras de clusterização'],
    s4Callout: 'A decisão que mais pesou: 1 plano por vendedor',
    s4CalloutText: 'Debati isso com a engenharia antes de desenhar qualquer tela. Com dois planos ao mesmo tempo, um vendedor poderia ganhar bônus em dobro sobre a mesma venda. Fechar a regra na arquitetura evitou uma dívida técnica difícil de desfazer depois.',
    s5Label: 'Frontend · A vitrine',
    s5Title: 'Influencers visíveis para quem compra.',
    s5P1: 'Nada do backoffice importaria se o comprador não visse diferença. No app, dei aos influencers um lugar próprio: destaque na home, perfil com a cara de cada um e busca por pessoas.',
    s5Caption: 'Influencers em destaque · Perfil da Raka Minelli · Home com busca de pessoas',
    s6Label: 'Resultados',
    s6Title: 'Recorde de vendas em novembro e dois influencers com estoque zerado.',
    s6P1: 'Com as vitrines no ar e os planos configurados, dois influencers em destaque venderam todas as peças que tinham em novembro, o que nunca tinha acontecido na plataforma. O preço médio dos produtos subiu e o CMV melhorou. Para dar contexto: o e-commerce fechou outubro a fevereiro com R$1,7 milhão em receita e, no ano, registrou mais de R$2 milhões de economia em CMV. Esses números são da operação inteira. Como não medimos as vitrines desde o lançamento (conto isso na Reflexão), não consigo separar quanto veio só dos influencers. O que dá para atribuir ao programa são os dois estoques zerados e o recorde de novembro.',
    s6Metric1Label: 'Contexto · receita e-commerce out/25–fev/26',
    s6Metric1Value: 'R$1,7 mi',
    s6Metric1Text: 'Receita total do e-commerce depois do lançamento. Inclui o programa, mas não veio só dele.',
    s6Metric2Label: 'Contexto · economia em CMV no ano',
    s6Metric2Value: '+R$2 mi',
    s6Metric2Text: 'Economia no custo de mercadoria vendida de toda a operação. O programa contribuiu com peças mais valorizadas.',
    s6Kpis: [
      { value: '3,3 mil', label: 'Compradores do programa' },
      { value: '1,2 mil', label: 'Desses, novos compradores' },
      { value: '2', label: 'Influencers zeraram estoque' },
      { value: 'Nov', label: 'Recorde de vendas' },
    ],
    s6CalloutTitle: 'Por que o preço médio subiu e o CMV melhorou',
    s6CalloutText: 'Influencers atraem quem gasta mais e vendem peças que eles mesmos escolheram. Com isso entraram mais marcas premium, com preço médio acima do resto da plataforma, o que reduziu o custo de mercadoria vendida e aumentou a margem.',
    s7Label: 'Decisões de arquitetura',
    s7Title: 'O que escolhemos e por quê.',
    s7Decisions: [
      { title: 'Um plano por vendedor', text: 'Planos simultâneos dariam conflito nas regras de bônus. Fechamos isso antes do design para não carregar o problema na estrutura.' },
      { title: 'Regras por combinação', text: 'Criar um plano para cada marca não teria fim. Combinando departamento, categoria, marca e preço, cobrimos mais casos com menos configuração.' },
      { title: 'Upload em massa por CSV', text: 'Vincular influencers um por um não escalava. Com a lista e o histórico de processamento, dá para ativar centenas de vendedores de uma vez sem pedir nada à engenharia.' },
      { title: 'Sinais visuais no app', text: 'O selo "Influencer", os cards de fundo roxo e a seção no menu mostram ao comprador que aquele perfil é diferente e levam para quem historicamente converte mais.' },
    ],
    s8Label: 'Reflexão',
    s8Title: 'Onde insisti e onde errei.',
    s8P1: 'Passei mais tempo discutindo modelo de dados do que desenhando tela. Definir as regras de negócio e os limites da arquitetura com a engenharia, antes do design, é o que deixa o produto de pé até hoje.',
    s8P2: 'Dá vontade de resolver tudo na interface. Aqui não dava: a vitrine do app só funciona porque a lógica dos planos por trás dela é sólida.',
    s8Lessons: [
      { title: 'Onde errei: não medimos as vitrines desde o lançamento', text: 'Desenhamos as vitrines pensando em conversão e não combinamos com o time de dados quais eventos capturar desde o primeiro dia. Nos primeiros meses, sabíamos que as vendas tinham subido, mas não quanto vinha de cada influencer. Essa medição deveria ter sido requisito de lançamento, e virou tarefa para depois.' },
      { title: 'Onde insisti: nada de dois planos ao mesmo tempo', text: 'O time de negócios queria colocar um vendedor em dois planos para atender algumas parcerias. Mantive a regra de um plano e propus resolver os casos especiais por clusterização. A discussão durou duas semanas. Ceder teria criado um conflito de bônus sem solução limpa, e eu sabia disso antes de conseguir provar.' },
    ],
    s8FinalLabel: 'O que levo daqui',
    s8Final: 'Uma regra definida no backoffice chega a milhares de pessoas, às vezes de um jeito que ninguém previu. Defender uma restrição técnica sob pressão do negócio faz parte do trabalho, e funciona melhor quando explico o risco em dinheiro e operação, na língua de quem está pressionando.',
    sideStrategicLabel: 'O que ficou',
    sideStrategic: '"A decisão mais importante foi de modelagem: 1 plano por vendedor, definido antes de existir qualquer tela."',
    sideDeliveryLabel: 'Entregas principais',
    sideDelivery: [
      { label: 'Influencers c/ estoque zerado', value: '2' },
      { label: 'Recorde de vendas', value: 'Nov/25' },
      { label: 'Backoffice', value: 'Do zero' },
      { label: 'Frontend', value: 'App + Web' },
    ],
    sideStackLabel: 'Ferramentas',
  },
  en: {
    tag1: 'Digital product',
    tag2: 'Back office · Front end',
    period: '2024–2026',
    titlePart1: 'Repassa:',
    titlePart2: 'Favoritas &\nInfluencers.',
    hero: 'Repassa already had influencers selling on its marketplace, but the system treated them like any other seller. I designed the journey from scratch: the plans and bonus rules in the back office and, in the app, the storefronts where buyers find those profiles.',
    meta: [
      { label: 'Company', value: 'Repassa · Grupo Renner' },
      { label: 'My role', value: 'Product Designer · Journey architecture' },
      { label: 'Tools', value: 'Figma · Miro' },
      { label: 'Teams involved', value: 'Product · Engineering · Business' },
    ],
    coverLabel: 'Influencer program',
    coverHeadline: 'From zero to live.',
    coverSub: 'back office + front end · 2024–2026',
    s1Label: 'Context',
    s1Title: "Influencers were selling on the marketplace, and the system didn't know it.",
    s1P1: "Repassa is Grupo Renner's secondhand fashion marketplace. As the platform grew, one group of sellers started to stand out: fashion influencers with their own audience, using the app to sell pieces from their closets and from their followers'.",
    s1P2: 'To the back office, an influencer with 500 thousand followers was the same as any other registered seller. She had no special plan or commission, and nobody could find her in the app, because there was no storefront.',
    s1P3: 'The business wanted these profiles to help sell more, but nothing was in place for that, in the back office or in the app.',
    s1HmwLabel: 'How might we',
    s1Hmw: '"How might we set influencers apart from regular sellers, with their own plans and visible storefronts, without giving engineering two parallel systems to maintain?"',
    s2Label: 'My role',
    s2Title: 'I designed the whole path, from the plan to the storefront.',
    s2P1: 'Most of the work was data model and business rules. We had to decide what a "plan" was, which parameters it controlled, how to group sellers and how all of that would reach the buyer in the app.',
    s2P2: 'I drew the architecture flowchart, defined the clustering rules, led the back-office flows and designed the storefronts. I sat between product, engineering and business, pulling the hard decisions to before launch.',
    s2Items: [
      { title: 'Architecture', text: 'Plan logic and rules' },
      { title: 'Back office', text: 'Plan manager' },
      { title: 'Front end', text: 'Storefronts and profiles' },
    ],
    s3Label: 'Plan architecture',
    s3Title: 'The logic I put together with product and engineering.',
    s3P1: "We started with the model. A plan had to control financial and clustering parameters separately, so a simple label on the account wouldn't do. And each seller would be in one plan at a time, so the rules wouldn't collide.",
    s3Step1Title: 'Create the plan',
    s3Step1Text: 'Name, description and owner. Examples: "Favoritas", "Influencer", "Regular seller".',
    s3Step2Title: 'Attach bonus rules',
    s3Step2P: '8 configurable parameters per plan:',
    s3Params: ['Sign-up fee', 'Sign-up shipping', 'Return shipping', 'Rejected items fee', 'Rejected items shipping', 'Standard commission', 'Flat fee', 'Subsidized coupon'],
    s3Step3Title: 'Clustering rules → extra bonus',
    s3Step3P: 'Up to 2 rules per plan. Criteria:',
    s3Tags: ['Department', 'Category', 'Brand', 'Valid until', 'Price range'],
    s3Arrow: '→ % bonus',
    s3Example: 'E.g. Women · Jackets · Zara · R$100–200 · valid until Jul 10 → 80% bonus',
    s3Step4Title: 'Assign the seller to the plan',
    s3Step4Text: 'One by one or in bulk, by CSV. Each seller is in one plan at a time.',
    s4Label: 'Back office',
    s4Title: 'The plan manager.',
    s4P1: "Plans are managed in Repassa's back office. I designed the flows for creating, editing, clustering and assigning, working directly with engineering.",
    s4Screens: ['Plan manager', 'Create plan · basic details', 'Create plan · bonuses', 'Create plan · clustering rules'],
    s4Callout: 'The decision that mattered most: 1 plan per seller',
    s4CalloutText: 'I debated this with engineering before drawing any screen. With two plans at once, a seller could earn a double bonus on the same sale. Settling the rule in the architecture avoided technical debt that would have been hard to undo later.',
    s5Label: 'Front end · The storefront',
    s5Title: 'Influencers that buyers can see.',
    s5P1: 'None of the back-office work would matter if buyers saw no difference. In the app I gave influencers a place of their own: a spot on the home screen, a profile with their personality and search by people.',
    s5Caption: "Featured influencers · Raka Minelli's profile · Home with people search",
    s6Label: 'Results',
    s6Title: 'Record sales in November, and two influencers sold out.',
    s6P1: "With the storefronts live and the plans set up, two featured influencers sold every piece they had in November, something that had never happened on the platform. The average product price went up and COGS improved. For context: e-commerce closed October to February with R$1.7 million in revenue and, over the year, saved more than R$2 million in COGS. Those numbers are for the whole operation. Since we didn't measure the storefronts from launch (more on that in Reflection), I can't separate how much came from influencers alone. What I can attribute to the program is the two sold-out closets and the November record.",
    s6Metric1Label: 'Context · e-commerce revenue Oct 2025–Feb 2026',
    s6Metric1Value: 'R$1.7M',
    s6Metric1Text: "Total e-commerce revenue after launch. It includes the program but didn't come from it alone.",
    s6Metric2Label: 'Context · COGS savings in the year',
    s6Metric2Value: '+R$2M',
    s6Metric2Text: 'Savings in cost of goods sold across the whole operation. The program contributed with higher-value pieces.',
    s6Kpis: [
      { value: '3.3k', label: 'Program buyers' },
      { value: '1.2k', label: 'Of those, new buyers' },
      { value: '2', label: 'Influencers sold out' },
      { value: 'Nov', label: 'Record sales' },
    ],
    s6CalloutTitle: 'Why the average price rose and COGS improved',
    s6CalloutText: 'Influencers attract people who spend more, and they sell pieces they picked themselves. That brought in more premium brands, with an average price above the rest of the platform, which lowered the cost of goods sold and raised the margin.',
    s7Label: 'Architecture decisions',
    s7Title: 'What we chose, and why.',
    s7Decisions: [
      { title: 'One plan per seller', text: 'Simultaneous plans would make bonus rules conflict. We settled this before design so the problem would not be built into the structure.' },
      { title: 'Rules by combination', text: 'One plan per brand would never end. By combining department, category, brand and price, we cover more cases with less setup.' },
      { title: 'Bulk upload by CSV', text: "Assigning influencers one by one didn't scale. With the list and a processing history, the team can activate hundreds of sellers at once without asking engineering for anything." },
      { title: 'Visual cues in the app', text: 'The "Influencer" badge, the purple cards and the menu section show buyers that a profile is different, and lead them to the sellers who have historically converted best.' },
    ],
    s8Label: 'Reflection',
    s8Title: 'Where I held my ground, and where I got it wrong.',
    s8P1: 'I spent more time discussing the data model than drawing screens. Setting the business rules and the architecture limits with engineering, before design, is what keeps the product standing today.',
    s8P2: "It's tempting to solve everything in the interface. That wasn't possible here: the storefront in the app only works because the plan logic behind it is solid.",
    s8Lessons: [
      { title: "Where I got it wrong: we didn't measure the storefronts from launch", text: "We designed the storefronts with conversion in mind and didn't agree with the data team on which events to capture from day one. For the first months we knew sales had gone up, but not how much came from each influencer. That should have been a launch requirement, and it became a task for later." },
      { title: 'Where I held my ground: no two plans at once', text: 'The business team wanted to put a seller in two plans to cover a few partnerships. I kept the one-plan rule and proposed handling special cases through clustering. The discussion lasted two weeks. Giving in would have created a bonus conflict with no clean fix, and I knew that before I could prove it.' },
    ],
    s8FinalLabel: 'What I take from it',
    s8Final: 'A rule set in the back office reaches thousands of people, sometimes in ways nobody saw coming. Defending a technical constraint under business pressure is part of the job, and it works better when I explain the risk in money and operations, in the language of whoever is pushing.',
    sideStrategicLabel: 'What stayed with me',
    sideStrategic: '"The most important decision was about modeling: 1 plan per seller, settled before any screen existed."',
    sideDeliveryLabel: 'Main deliverables',
    sideDelivery: [
      { label: 'Influencers sold out', value: '2' },
      { label: 'Record sales', value: 'Nov 2025' },
      { label: 'Back office', value: 'From scratch' },
      { label: 'Front end', value: 'App + Web' },
    ],
    sideStackLabel: 'Tools',
  },
  es: {
    tag1: 'Producto Digital',
    tag2: 'Backoffice · Frontend',
    period: '2024–2026',
    titlePart1: 'Repassa:',
    titlePart2: 'Favoritas e\nInfluencers.',
    hero: 'Repassa tenía influencers vendiendo en el marketplace, pero el sistema los trataba como cualquier otro vendedor. Estructuré desde cero toda la jornada — desde la arquitectura de los planes y reglas de bonificación en el backoffice hasta los escaparates que destacaban esos perfiles para el comprador en la app.',
    meta: [
      { label: 'Empresa', value: 'Repassa · Grupo Renner' },
      { label: 'Mi rol', value: 'Product Designer · Arquitecto de la Jornada' },
      { label: 'Herramientas', value: 'Figma · Miro' },
      { label: 'Equipos', value: 'Producto · Ingeniería · Negocio' },
    ],
    coverLabel: 'Programa de Influencers',
    coverHeadline: 'De cero al aire.',
    coverSub: 'backoffice + frontend · 2024–2026',
    s1Label: 'Contexto',
    s1Title: 'Influencers reales vendiendo en el marketplace, pero invisibles para el sistema.',
    s1P1: 'Repassa es el marketplace de moda circular del Grupo Renner. Con el crecimiento de la plataforma, un grupo de vendedores ganó relevancia propia: influencers de moda con audiencia real que usaban la app para vender su propio armario y el de sus seguidores.',
    s1P2: 'El problema era sistémico: el backoffice trataba a una influencer con 500 mil seguidores exactamente igual que a cualquier vendedor registrado. No había plan diferenciado, no había comisión especial, no había escaparate.',
    s1P3: 'El negocio quería activar estos perfiles como canal estratégico de conversión. Pero no existía ninguna infraestructura para eso — ni en backoffice ni en frontend.',
    s1HmwLabel: 'How Might We',
    s1Hmw: '"¿Cómo crear una estructura que diferenciara influencers de vendedores comunes, con planes personalizados y escaparates visibles, sin crear dos sistemas paralelos para que ingeniería mantenga?"',
    s2Label: 'Mi Rol',
    s2Title: 'Arquitectar la jornada completa, del plan al escaparate.',
    s2P1: 'El trabajo principal no fue de interfaz. Fue de modelo de datos y lógica de negocio. Teníamos que decidir qué era un "plan", qué parámetros controlaba, cómo agrupar vendedores y cómo eso aparecería en la app al comprador.',
    s2P2: 'Creé el flujograma de la arquitectura, definí las reglas de clusterización, conduje los flujos de backoffice y diseñé los escaparates. Me mantuve entre producto, ingeniería y negocio — asegurando que las decisiones difíciles se tomaran antes, no después del lanzamiento.',
    s2Items: [
      { title: 'Arquitectura', text: 'Lógica de planes y reglas' },
      { title: 'Backoffice', text: 'Gestor de planes' },
      { title: 'Frontend', text: 'Escaparates y perfiles' },
    ],
    s3Label: 'Arquitectura de Planes',
    s3Title: 'La lógica que estructuré con producto e ingeniería.',
    s3P1: 'La primera decisión fue definir el modelo: un plan no podía ser solo una "etiqueta", tenía que controlar parámetros financieros y de clusterización de forma independiente. Y cada vendedor solo podía pertenecer a un plan a la vez, evitando conflictos de reglas.',
    s3Step1Title: 'Crear el plan',
    s3Step1Text: 'Nombre, descripción y responsable. Ejemplos: "Favoritas", "Influencer", "Vendedor común".',
    s3Step2Title: 'Vincular reglas de bonificación',
    s3Step2P: '8 parámetros configurables por plan:',
    s3Params: ['Tasa adhesión', 'Adhesión envío', 'Reversa envío', 'Rechazo tasa', 'Rechazo envío', 'Comisión estándar', 'Tarifa fija', 'Cupón subsidiado'],
    s3Step3Title: 'Reglas de clusterización → bonificación adicional',
    s3Step3P: 'Hasta 2 reglas por plan. Criterios:',
    s3Tags: ['Departamento', 'Categoría', 'Marca', 'Vigencia', 'Rango de precio'],
    s3Arrow: '→ % bonificación',
    s3Example: 'Ej: Mujer · Chaquetas · Zara · R$100–200 · vigencia 10/07 → 80% bono',
    s3Step4Title: 'Vincular vendedor al plan',
    s3Step4Text: 'Individual o en masa vía CSV. Cada vendedor solo puede pertenecer a un plan a la vez — decisión de arquitectura prioritaria para evitar conflicto de reglas.',
    s4Label: 'Backoffice',
    s4Title: 'El gestor de planes que construimos desde cero.',
    s4P1: 'Toda la gestión de planes vive en el backoffice de Repassa. Diseñé los flujos de creación, edición, clusterización y vinculación, trabajando directamente con ingeniería.',
    s4Screens: ['Gestor de planes', 'Crear plan · datos básicos', 'Crear plan · bonificaciones', 'Crear plan · reglas de clusterización'],
    s4Callout: 'La decisión más importante: 1 plan por vendedor',
    s4CalloutText: 'La unicidad de plan por vendedor fue debatida con ingeniería antes de que se diseñara cualquier pantalla. Múltiples planes simultáneos crearían conflictos de reglas — un vendedor podría ganar % doble sobre la misma venta. Priorizar esto en la arquitectura evitó una deuda técnica imposible de deshacer después.',
    s5Label: 'Frontend · El Escaparate',
    s5Title: 'Influencers visibles para quien compra.',
    s5P1: 'Todo el trabajo de backoffice tenía que traducirse en algo real para el comprador. Diseñé la experiencia en la app para que los influencers tuvieran presencia propia — escaparates que comunicaban identidad y generaban conversión.',
    s5Caption: 'Influencers Destacados · Perfil de Raka Minelli · Home con búsqueda de personas',
    s6Label: 'Resultados',
    s6Title: 'Récord de ventas en noviembre. Dos influencers agotaron su stock.',
    s6P1: 'Con los escaparates al aire y los planes configurados, los resultados llegaron rápido. En noviembre, dos influencers destacados agotaron completamente su propio stock de piezas — algo sin precedente en la plataforma. El precio promedio de los productos subió y el CMV mejoró. Como contexto: el e-commerce cerró octubre a febrero con R$1,7 millones en ingresos y registró más de R$2 millones de ahorro en CMV en el año. Esas cifras son de toda la operación, no solo del programa. Como no instrumentamos los escaparates desde el lanzamiento (ver Reflexión), no puedo aislar cuánto vino solo de los influencers. Lo atribuible al programa son los dos stocks agotados y el récord de noviembre.',
    s6Metric1Label: 'Contexto · ingresos e-commerce oct/25–feb/26',
    s6Metric1Value: 'R$1,7 M',
    s6Metric1Text: 'Ingresos totales del e-commerce tras el lanzamiento: incluye el programa, pero no es atribuible solo a él',
    s6Metric2Label: 'Contexto · ahorro en CMV en el año',
    s6Metric2Value: '+R$2 M',
    s6Metric2Text: 'Ahorro de la operación en el costo de mercadería vendida, con un mix de piezas más valorizado al que contribuyó el programa',
    s6Kpis: [
      { value: '3,3 mil', label: 'Compradores del programa' },
      { value: '1,2 mil', label: 'De ellos, nuevos compradores' },
      { value: '2', label: 'Influencers agotaron stock' },
      { value: 'Nov', label: 'Récord de ventas' },
    ],
    s6CalloutTitle: 'El precio promedio subió, el CMV mejoró',
    s6CalloutText: 'Los influencers atraen compradores de mayor ticket y venden piezas con curación propia. El resultado directo fue un mix de productos más valorizado: piezas de marcas premium con precio promedio por encima de la plataforma general, lo que redujo el costo de mercadería vendida y aumentó el margen.',
    s7Label: 'Decisiones de Arquitectura',
    s7Title: 'Trade-offs que definieron el producto.',
    s7Decisions: [
      { title: 'Un plan por vendedor', text: 'Permitir planes simultáneos crearía conflicto de reglas de bonificación. La decisión de unicidad se tomó antes del diseño para evitar deuda técnica estructural.' },
      { title: 'Clusterización por dimensiones combinadas', text: 'En vez de crear planes infinitos por marca, usamos combinaciones de dimensiones (departamento + categoría + marca + precio) que cubren más escenarios con menos configuración.' },
      { title: 'Upload en masa vía CSV', text: 'Vincular influencers uno por uno no escalaba. El upload de lista con historial de procesamiento permitió activar cientos de vendedores de una vez sin demandar ingeniería adicional.' },
      { title: 'Diferenciación visual en el frontend', text: 'El badge "Influencer", los cards con fondo morado y la sección dedicada en el menú no son decoración — son señales que aumentan la percepción de valor y dirigen al comprador hacia perfiles con mayor conversión histórica.' },
    ],
    s8Label: 'Reflexión',
    s8Title: 'Lo que funcionó, lo que resistí, y lo que haría diferente.',
    s8P1: 'Pasé más tiempo discutiendo el modelo de datos que diseñando pantallas. Definir las reglas de negocio y las restricciones de arquitectura junto con ingeniería, antes de que el diseño existiera, fue lo que hizo el producto sostenible.',
    s8P2: 'La tentación de resolver todo en la interfaz siempre existe. Pero aquí quedó claro: el backoffice bien pensado es lo que hace posible el frontend. El escaparate bonito en la app solo funciona porque existe una lógica sólida de planes detrás.',
    s8Lessons: [
      { title: 'Lo que haría diferente: métricas de escaparate desde el lanzamiento', text: 'Diseñamos los escaparates con foco en conversión, pero no definimos junto al equipo de datos qué eventos de analytics se capturarían desde el día 1. Resultado: en los primeros meses sabíamos que las ventas subieron, pero no podíamos atribuir con precisión cuánto vino de cada influencer. La instrumentación de métricas por escaparate debió ser requisito de lanzamiento, no una tarea futura.' },
      { title: 'Lo que resistí, y tenía razón: múltiples planes simultáneos', text: 'El equipo de negocio quería permitir que un vendedor pudiera estar en dos planes al mismo tiempo para cubrir casos específicos de alianza. Mantuve la restricción de un plan por vendedor y propuse que los casos especiales se resolvieran vía clusterización. La resistencia duró dos semanas. Ceder habría creado un conflicto de reglas de bonificación sin solución limpia, y yo lo sabía antes de poder probarlo.' },
    ],
    s8FinalLabel: 'El aprendizaje que me llevo',
    s8Final: 'Un producto de marketplace es un sistema. Las reglas que defines hoy en el backoffice afectarán a miles de usuarios, a veces de formas que no previste. Defender una restricción técnica contra la presión de negocio es parte del trabajo. Pero necesitas explicar el riesgo en lenguaje de negocio, no de ingeniería.',
    sideStrategicLabel: 'Aprendizaje Estratégico',
    sideStrategic: '"La decisión más importante fue de modelado, no de interfaz. Definir 1 plan por vendedor antes de diseñar protegió al producto de una deuda imposible."',
    sideDeliveryLabel: 'Resultados principales',
    sideDelivery: [
      { label: 'Influencers agotaron stock', value: '2' },
      { label: 'Récord de ventas', value: 'Nov/25' },
      { label: 'Backoffice', value: 'Desde cero' },
      { label: 'Frontend', value: 'App + Web' },
    ],
    sideStackLabel: 'Stack',
  },
};
