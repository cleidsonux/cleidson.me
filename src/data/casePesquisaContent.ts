import type { Lang } from '../i18n/translations';

type Tema = { n: string; title: string; nps: string; dor: string; quote: string; tags: string[]; rec: string };
type Content = {
  tag1: string;
  tag2: string;
  period: string;
  titlePart1: string;
  titlePart2: string;
  hero: string;
  coverLabel: string;
  coverHeadline: string;
  coverSub: string;
  s1Title: string;
  s1P1: string;
  s1P2Label: string;
  s1P2: string;
  s1P3Label: string;
  s1P3: string;
  s1WhyTitle: string;
  s1WhyText: string;
  s2Title: string;
  s2P1: string;
  s2Items: { title: string; sub: string }[];
  s3Title: string;
  temas: Tema[];
  s4Title: string;
  priorities: { n: string; title: string; desc: string }[];
  s5Label: string;
  s5Title: string;
  s5CalloutTitle: string;
  s5CalloutText: string;
  s5P1: string;
  s5OutcomeTitle: string;
  s5Outcome: string;
  s5WhatIWouldDoTitle: string;
  s5WhatIWouldDoText: string;
  sideStrategicLabel: string;
  sideStrategic: string;
  sideNumbersLabel: string;
  sideNumbers: { label: string; value: string }[];
};

export const casePesquisaContent: Record<Lang, Content> = {
  pt: {
    tag1: 'UX Research',
    tag2: 'Pesquisa exploratória',
    period: 'Janeiro 2024',
    titlePart1: 'Pesquisa exploratória',
    titlePart2: 'contábil.',
    hero: 'Fui ouvir escritórios de contabilidade para entender o que mais incomodava no Phoenix, o sistema da Contmatic. Cruzei as entrevistas com os relatos de NPS para ajudar o time a decidir o que entrava no roadmap.',
    coverLabel: 'BU Contábil · Contmatic Phoenix',
    coverHeadline: '6 escritórios, 8 entrevistas',
    coverSub: '44 relatos de NPS · Janeiro 2024',
    s1Title: 'O que o time sabia e o que faltava saber',
    s1P1: 'A Contmatic tem um ERP contábil usado por escritórios em todo o Brasil. Pelos chamados de suporte, o time de produto sabia que havia pontos de atrito. Faltava saber o que de fato incomodava os contadores no dia a dia e o que eles faziam quando o sistema não entregava.',
    s1P2Label: 'O problema:',
    s1P2: 'Para decidir o roadmap, o time só tinha NPS e chamados de suporte. São números sem contexto, e priorizar assim é chute.',
    s1P3Label: 'O que fui fazer:',
    s1P3: 'Descobrir como os contadores usavam o sistema de verdade, que gambiarras tinham criado e o que travava o fechamento do mês.',
    s1WhyTitle: 'Por que eu',
    s1WhyText: 'Meu primeiro emprego foi como assistente administrativo na contabilidade da Cerbras. Eu conhecia o vocabulário, os fluxos de lançamento, a lógica dos extratos bancários e a pressão do fechamento mensal. Isso mudou as entrevistas: os contadores falavam sem simplificar, e eu não precisava pedir glossário.',
    s2Title: 'Como fiz a pesquisa',
    s2P1: 'Fui sem hipótese fechada. O roteiro era semiestruturado, uma lista de temas em vez de perguntas com resposta esperada, e eu deixava o contador falar sobre o dia dele.',
    s2Items: [
      { title: 'Recrutamento', sub: '6 escritórios · 8 pessoas' },
      { title: 'Coleta', sub: 'Entrevistas em profundidade' },
      { title: 'Análise', sub: 'Mapa de afinidade + 44 relatos de NPS' },
    ],
    s3Title: 'Os 4 temas que apareceram',
    temas: [
      {
        n: '01', title: 'Relatórios', nps: 'Cerca de 15 relatos de NPS · Out–Nov/2023',
        dor: 'Gerar o Razão de um período longo demora demais e, em muitos casos, o PDF nem sai. A pessoa acaba quebrando a consulta em partes. O excesso de campos e filtros também atrapalha no dia a dia.',
        quote: '"Lentidão ao gerar o Razão impacta nas rotinas, procuramos consultar sempre períodos mais curtos, senão não gera."',
        tags: ['Lentidão na geração', 'Falha no PDF', 'Filtros complexos'],
        rec: 'Melhorar o desempenho em períodos longos, simplificar os filtros e reduzir os passos até o relatório no formato desejado.',
      },
      {
        n: '02', title: 'Contador Online e Robomatic', nps: 'Cerca de 10 relatos de NPS · Out–Nov/2023',
        dor: 'Nenhum dos escritórios entrevistados usa essas ferramentas, e muitos nem sabiam que elas existiam. Quem tentou acabou desistindo: a configuração é complexa, os erros não explicam o que aconteceu e faltou treinamento.',
        quote: '"Eu não lembro como que usa, eu pra ser sincero nem lembro o que ele faz. É como eu te falei, a gente tem tanta rotina pra fazer que vai passando o mês e não consegue parar para ver o que poderia ajudar."',
        tags: ['Baixa adoção', 'Sem onboarding', 'Configuração confusa'],
        rec: 'Criar um onboarding em etapas, explicar melhor para que essas ferramentas servem e investir em treinamentos práticos e acessíveis.',
      },
      {
        n: '03', title: 'Layout do sistema', nps: 'Cerca de 9 relatos de NPS · Out–Nov/2023',
        dor: 'Quem usa acha a interface antiga e carregada. É comum selecionar um campo por engano, e a quantidade de informação na tela pesa.',
        quote: '"Às vezes, até para vender o sistema, a pessoa vê e pensa: \'o sistema parece o Windows 97\'. Então vamos colocar uma coisa mais moderna, né?"',
        tags: ['Interface antiga', 'Tela carregada', 'Campo selecionado por engano'],
        rec: 'Aliviar cada tela, agrupar as ações por contexto e modernizar a hierarquia visual.',
      },
      {
        n: '04', title: 'Lançamentos', nps: 'Cerca de 13 relatos de NPS · Out–Nov/2023',
        dor: 'Lançar à mão funciona bem. O problema é importar: como o sistema não deixa editar direto, as pessoas exportam para o Excel, corrigem e importam de novo. Os extratos em PDF do Sicoob e do Safra dão erro com frequência.',
        quote: '"Às vezes é mais fácil eu corrigir na planilha e importar do que corrigir ali no sistema."',
        tags: ['Importação frágil', 'Correção no Excel', 'Erro em PDF de banco'],
        rec: 'Permitir a edição direta dos lançamentos importados, tratar melhor os erros de importação e resolver a leitura dos extratos do Sicoob e do Safra.',
      },
    ],
    s4Title: 'O que recomendei, em ordem',
    priorities: [
      { n: '#1', title: 'Facilitar os lançamentos', desc: 'Importar direto, sem o vaivém manual, e gastar menos tempo na operação.' },
      { n: '#2', title: 'Acelerar os relatórios', desc: 'É o tema mais citado no NPS (cerca de 15 relatos), mas os usuários já conheciam um contorno. A meta é menos tarefa abandonada e mais satisfação.' },
      { n: '#3', title: 'Fazer o Contador Online ser usado', desc: 'A ferramenta é estratégica para a empresa e está fora do radar dos escritórios.' },
      { n: '#4', title: 'Fazer o Robomatic ser usado', desc: 'Mais automação e menos trabalho manual, com treinamento e uma configuração mais simples.' },
    ],
    s5Label: 'Reflexão',
    s5Title: 'O que as entrevistas mostraram e o NPS não.',
    s5CalloutTitle: 'O tema mais citado não era a dor mais cara',
    s5CalloutText: 'O time entrou na pesquisa achando que a dor principal eram os relatórios, e o volume confirmava: cerca de 15 relatos de NPS contra 13 de lançamentos. As entrevistas mostraram outra coisa. Relatório lento irritava, mas tinha um contorno simples, que era consultar períodos menores. Já os lançamentos davam retrabalho todo mês: exportar para o Excel, corrigir à mão, importar de novo e ainda lidar com extratos que o sistema não lia. Como todo mundo já tinha se adaptado, ninguém tratava isso como urgente. Foi o que inverteu a prioridade do roadmap.',
    s5P1: 'O NPS me dizia do que as pessoas reclamavam. Foi nas entrevistas que entendi o motivo, os contornos e onde elas perdiam mais tempo.',
    s5OutcomeTitle: 'O que veio depois',
    s5Outcome: 'Com isso em mãos, repriorizamos o discovery e o backlog de problemas no Jira Product Discovery. O time passou a trabalhar nas telas de lançamentos e de relatórios, com os lançamentos na frente.',
    s5WhatIWouldDoTitle: 'O que eu faria diferente',
    s5WhatIWouldDoText: 'Ouviria escritórios de portes diferentes. Os 6 que entrevistei eram, na maioria, pequenos e médios. Os maiores podem ter outras dores, principalmente em automação.',
    sideStrategicLabel: 'O que ficou',
    sideStrategic: '"Se tivesse olhado só para o NPS, o time teria priorizado a funcionalidade errada."',
    sideNumbersLabel: 'Números',
    sideNumbers: [
      { label: 'Escritórios', value: '6' },
      { label: 'Entrevistas', value: '8' },
      { label: 'Relatos de NPS', value: '44' },
      { label: 'Temas', value: '4' },
    ],
  },
  en: {
    tag1: 'UX Research',
    tag2: 'Exploratory research',
    period: 'January 2024',
    titlePart1: 'Accounting',
    titlePart2: 'exploratory research.',
    hero: "I went to listen to accounting firms to find out what bothered them most about Phoenix, Contmatic's accounting system. I cross-checked the interviews with NPS comments to help the team decide what belonged on the roadmap.",
    coverLabel: 'Accounting unit · Contmatic Phoenix',
    coverHeadline: '6 firms, 8 interviews',
    coverSub: '44 NPS comments · January 2024',
    s1Title: 'What the team knew, and what was missing',
    s1P1: "Contmatic makes an accounting ERP used by firms all over Brazil. From support tickets, the product team knew there was friction. What was missing was what really bothered accountants day to day, and what they did when the system let them down.",
    s1P2Label: 'The problem:',
    s1P2: 'To decide the roadmap, the team only had NPS and support tickets. Those are numbers without context, and prioritizing that way is guesswork.',
    s1P3Label: 'What I set out to do:',
    s1P3: 'Find out how accountants really used the system, what workarounds they had come up with and what was holding up the monthly closing.',
    s1WhyTitle: 'Why me',
    s1WhyText: "My first job was as an administrative assistant in the accounting department at Cerbras. I knew the vocabulary, the journal entry flows, the logic of bank statements and the pressure of closing the month. That changed the interviews: accountants didn't have to simplify, and I didn't need a glossary.",
    s2Title: 'How I ran the research',
    s2P1: 'I went in without fixed hypotheses. The guide was semi-structured, a list of topics instead of questions with expected answers, and I let accountants talk about their day.',
    s2Items: [
      { title: 'Recruiting', sub: '6 firms · 8 people' },
      { title: 'Fieldwork', sub: 'In-depth interviews' },
      { title: 'Analysis', sub: 'Affinity map + 44 NPS comments' },
    ],
    s3Title: 'The 4 themes that came up',
    temas: [
      {
        n: '01', title: 'Reports', nps: 'About 15 NPS comments · Oct–Nov 2023',
        dor: 'Generating the general ledger for a long period takes too long and, in many cases, the PDF never comes out. People end up splitting the query into parts. Too many fields and filters also get in the way day to day.',
        quote: '"The ledger being slow to generate affects our routine. We always try to look up shorter periods, otherwise it won\'t generate."',
        tags: ['Slow to generate', 'PDF fails', 'Complex filters'],
        rec: 'Improve performance for long periods, simplify the filters and cut the steps needed to get the report in the right format.',
      },
      {
        n: '02', title: 'Contador Online and Robomatic', nps: 'About 10 NPS comments · Oct–Nov 2023',
        dor: "None of the firms I interviewed use these tools, and many didn't know they existed. Those who tried gave up: setup is complex, errors don't explain what happened and there was no training.",
        quote: '"I don\'t remember how to use it, and to be honest I don\'t even remember what it does. Like I told you, we have so much routine work that the month goes by and we can\'t stop to see what could help."',
        tags: ['Low adoption', 'No onboarding', 'Confusing setup'],
        rec: 'Create step-by-step onboarding, explain better what these tools are for and invest in practical, accessible training.',
      },
      {
        n: '03', title: 'System layout', nps: 'About 9 NPS comments · Oct–Nov 2023',
        dor: 'Users find the interface dated and crowded. Selecting a field by mistake is common, and the amount of information on screen weighs on them.',
        quote: '"Sometimes, even when you\'re trying to sell the system, people look at it and think: \'this looks like Windows 97\'. So let\'s go for something more modern, right?"',
        tags: ['Dated interface', 'Crowded screens', 'Fields selected by mistake'],
        rec: 'Lighten each screen, group actions by context and modernize the visual hierarchy.',
      },
      {
        n: '04', title: 'Journal entries', nps: 'About 13 NPS comments · Oct–Nov 2023',
        dor: "Typing entries by hand works fine. Importing is the problem: since the system doesn't allow direct editing, people export to Excel, fix things and import again. PDF statements from two banks, Sicoob and Safra, often throw errors.",
        quote: '"Sometimes it\'s easier for me to fix it in the spreadsheet and import it than to fix it in the system."',
        tags: ['Fragile import', 'Fixing it in Excel', 'Bank PDF errors'],
        rec: 'Allow direct editing of imported entries, handle import errors better and fix the reading of Sicoob and Safra statements.',
      },
    ],
    s4Title: 'What I recommended, in order',
    priorities: [
      { n: '#1', title: 'Make journal entries easier', desc: 'Import directly, without the manual back and forth, and spend less time on operations.' },
      { n: '#2', title: 'Speed up reports', desc: 'The most-mentioned theme in NPS (about 15 comments), but users already knew a workaround. The goal is fewer abandoned tasks and happier users.' },
      { n: '#3', title: 'Get Contador Online used', desc: "The tool is strategic for the company and isn't on the firms' radar." },
      { n: '#4', title: 'Get Robomatic used', desc: 'More automation and less manual work, with training and simpler setup.' },
    ],
    s5Label: 'Reflection',
    s5Title: "What the interviews showed and NPS didn't.",
    s5CalloutTitle: "The most-mentioned theme wasn't the costliest pain",
    s5CalloutText: "The team went into the research thinking reports were the main pain, and volume agreed: about 15 NPS comments against 13 about journal entries. The interviews showed something else. Slow reports were annoying, but there was a simple workaround: look up shorter periods. Journal entries meant rework every single month: export to Excel, fix by hand, import again, and still deal with statements the system couldn't read. Since everyone had already adapted, nobody treated it as urgent. That is what flipped the roadmap priority.",
    s5P1: 'NPS told me what people complained about. It was in the interviews that I understood why, how they got around it and where they lost the most time.',
    s5OutcomeTitle: 'What came next',
    s5Outcome: 'With that in hand, we reprioritized discovery and the problem backlog in Jira Product Discovery. The team moved on to the journal entry and report screens, with journal entries first.',
    s5WhatIWouldDoTitle: "What I'd do differently",
    s5WhatIWouldDoText: "I'd talk to firms of different sizes. The 6 I interviewed were mostly small and medium. Larger ones may have other pains, especially around automation.",
    sideStrategicLabel: 'What stayed with me',
    sideStrategic: '"Looking at NPS alone, the team would have prioritized the wrong feature."',
    sideNumbersLabel: 'Numbers',
    sideNumbers: [
      { label: 'Firms', value: '6' },
      { label: 'Interviews', value: '8' },
      { label: 'NPS comments', value: '44' },
      { label: 'Themes', value: '4' },
    ],
  },
  es: {
    tag1: 'UX Research',
    tag2: 'Investigación Exploratoria',
    period: 'Enero 2024',
    titlePart1: 'Investigación Exploratoria',
    titlePart2: 'Contable.',
    hero: 'Mapeo de los principales dolores de estudios contables en el sistema Phoenix de Contmatic, triangulando entrevistas en profundidad con datos de NPS para orientar el roadmap de producto.',
    coverLabel: 'BU Contable · Contmatic Phoenix',
    coverHeadline: '6 estudios. 8 entrevistas.',
    coverSub: '44 reportes NPS · Enero 2024',
    s1Title: 'Contexto, Desafío y Objetivo',
    s1P1: 'Contmatic tiene un ERP contable usado por estudios en todo Brasil. El equipo de producto sabía que había puntos de fricción — los tickets de soporte lo dejaban claro. Lo que no sabía era qué incomodaba realmente a los contadores en el día a día, y qué hacían cuando el sistema no entregaba.',
    s1P2Label: 'El Problema:',
    s1P2: 'El equipo solo tenía NPS y tickets de soporte para tomar decisiones de roadmap. Números sin contexto. Cualquier priorización así es adivinanza.',
    s1P3Label: 'Lo que fui a hacer:',
    s1P3: 'Descubrir cómo los contadores realmente usaban el sistema. Qué soluciones improvisadas habían creado. Qué bloqueaba el cierre mensual.',
    s1WhyTitle: 'Por qué yo, y no un investigador generalista',
    s1WhyText: 'Mi primer empleo fue como asistente administrativo en la contabilidad de Cerbras. Conocía el vocabulario, los flujos de asientos, la lógica de los extractos bancarios y la presión de los cierres mensuales. Eso cambió la calidad de las entrevistas: los contadores hablaban sin simplificar, yo entendía sin pedir glosario.',
    s2Title: 'Metodología',
    s2P1: 'No entré con hipótesis cerradas. El guion era semiestructurado — una lista de temas, no de preguntas con respuesta esperada. Dejé que el contador hablara sobre su día.',
    s2Items: [
      { title: 'Reclutamiento', sub: '6 estudios · 8 personas' },
      { title: 'Recolección', sub: 'Entrevistas en profundidad' },
      { title: 'Análisis', sub: 'Affinity Map + 44 NPS' },
    ],
    s3Title: 'Los 4 Grandes Temas',
    temas: [
      {
        n: '01', title: 'Reportes', nps: 'Cerca de 15 reportes NPS · Oct–Nov/2023',
        dor: 'Lentitud crítica al generar el Mayor en períodos largos. En muchos casos, el reporte no genera PDF, obligando al usuario a fragmentar la consulta. El exceso de campos y filtros dificulta la navegación en el día a día.',
        quote: '"La lentitud al generar el Mayor afecta las rutinas; siempre buscamos consultar períodos más cortos, si no, no se genera."',
        tags: ['Lentitud al generar', 'Falla en PDF', 'Filtros complejos'],
        rec: 'Optimizar performance en períodos largos, simplificar la configuración de filtros y reducir etapas para generar reporte en el formato deseado.',
      },
      {
        n: '02', title: 'Contador Online & Robomatic', nps: 'Cerca de 10 reportes NPS · Oct–Nov/2023',
        dor: 'Ningún estudio entrevistado usa estas herramientas. Muchos ni sabían que existían. Los que intentaron desistieron por la complejidad de configuración, errores sin feedback claro y falta de capacitación.',
        quote: '"No recuerdo cómo se usa, para ser sincero ni recuerdo qué hace. Tenemos tanta rutina que pasa el mes y no logramos parar a ver qué podría ayudar."',
        tags: ['Baja adopción', 'Sin onboarding', 'Configuración opaca'],
        rec: 'Crear onboarding progresivo, reposicionar la propuesta de valor de estas herramientas e invertir en capacitaciones prácticas y accesibles.',
      },
      {
        n: '03', title: 'Layout del Sistema', nps: 'Cerca de 9 reportes NPS · Oct–Nov/2023',
        dor: 'La interfaz es percibida como visualmente desactualizada y sobrecargada. Los usuarios seleccionan campos por error con frecuencia y el exceso de información en pantalla genera carga cognitiva elevada.',
        quote: '"A veces, incluso para vender el sistema, la persona ve y piensa: \'el sistema parece Windows 97\'. Entonces vamos a poner algo más moderno."',
        tags: ['Interfaz desactualizada', 'Sobrecarga visual', 'Alto índice de error'],
        rec: 'Reducir carga cognitiva, categorizar acciones en componentes contextuales y modernizar la jerarquía visual de la interfaz.',
      },
      {
        n: '04', title: 'Asientos', nps: 'Cerca de 13 reportes NPS · Oct–Nov/2023',
        dor: 'El asiento manual funciona bien, pero la importación de datos es problemática. Los usuarios exportan a Excel, corrigen manualmente y reimportan porque no hay edición directa en el sistema. Errores recurrentes con extractos de los bancos Sicoob y Safra en PDF.',
        quote: '"A veces es más fácil corregir en la planilla e importar que corregir ahí en el sistema."',
        tags: ['Importación frágil', 'Workaround vía Excel', 'Errores PDF bancos'],
        rec: 'Habilitar edición directa de asientos importados, mejorar el tratamiento de errores en la importación y resolver compatibilidad con extractos Sicoob y Safra.',
      },
    ],
    s4Title: 'Recomendaciones Priorizadas',
    priorities: [
      { n: '#1', title: 'Optimizar eficiencia en asientos', desc: 'Eliminar workarounds manuales y reducir tiempo de operación vía importación directa.' },
      { n: '#2', title: 'Optimizar generación de reportes', desc: 'Reducir abandono de tarea y aumentar satisfacción: tema más citado en el NPS (cerca de 15 relatos), pero con una solución alternativa que los usuarios ya conocían.' },
      { n: '#3', title: 'Facilitar adopción del Contador Online', desc: 'Activar herramienta estratégica que está completamente fuera del radar operativo de los estudios.' },
      { n: '#4', title: 'Facilitar adopción del Robomatic', desc: 'Aumentar automatización y reducir carga operativa vía capacitaciones y configuración simplificada.' },
    ],
    s5Label: 'Reflexión',
    s5Title: 'El insight que nadie esperaba.',
    s5CalloutTitle: 'El insight que cambió la priorización: el tema más citado no era el dolor más caro',
    s5CalloutText: 'El equipo entraba en la investigación con la hipótesis de que reportes era el dolor principal, y el volumen lo confirmaba: cerca de 15 relatos de NPS contra 13 de asientos. Las entrevistas mostraron otra cosa. Los reportes lentos molestaban, pero tenían una solución simple (consultar períodos más cortos). Los asientos generaban retrabajo todos los meses: exportar a Excel, corregir a mano, reimportar, además de extractos bancarios que el sistema no leía. Era un dolor silencioso porque los usuarios ya se habían adaptado, y por eso nadie lo veía como urgente. Contar relatos mostraba dónde la gente se quejaba; las entrevistas mostraron dónde perdía más tiempo. Eso invirtió la priorización del roadmap.',
    s5P1: 'La triangulación entre NPS y entrevistas fue lo que hizo posible este hallazgo. El NPS apuntaba al qué. Las entrevistas revelaron el porqué y el cómo las personas lo sorteaban.',
    s5OutcomeTitle: "Lo que vino después",
    s5Outcome: "Con el hallazgo, repriorizamos el discovery y el backlog de problemas en Jira Product Discovery, y el equipo pasó a trabajar en las pantallas de asientos y de reportes, con asientos primero.",
    s5WhatIWouldDoTitle: 'Lo que haría diferente',
    s5WhatIWouldDoText: 'Habría ampliado la muestra para incluir estudios de diferentes tamaños. Los 6 estudios entrevistados eran mayormente de pequeño y mediano porte — estudios mayores pueden tener dolores diferentes, especialmente en automatización.',
    sideStrategicLabel: 'Aprendizaje Estratégico',
    sideStrategic: '"El NPS apunta al qué. La entrevista revela el porqué. Sin ambos juntos, el equipo habría priorizado la feature equivocada."',
    sideNumbersLabel: 'Números',
    sideNumbers: [
      { label: 'Estudios', value: '6' },
      { label: 'Entrevistas', value: '8' },
      { label: 'Reportes NPS', value: '44' },
      { label: 'Temas extraídos', value: '4' },
    ],
  },
};
