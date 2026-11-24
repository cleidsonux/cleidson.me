/**
 * Exploration articles (long-form, Portuguese).
 *
 * Content describes ideas and learnings only — never data from real projects
 * the tools were used on.
 *
 * `draft: true` on a prompt marks it as reconstructed from the project's
 * documented steps, to be replaced with the original prompt.
 */

export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'figure'; caption: string }
  | { type: 'prompt'; step: string; title: string; text: string; draft?: boolean }
  | { type: 'learning'; title: string; text: string };

export type ArticleSection = { id: string; title: string; blocks: Block[] };

export type Article = {
  slug: string;
  title: string;
  accent: string;
  lede: string;
  date: string;
  readMin: number;
  tags: string[];
  sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    slug: 'ux-board',
    title: 'UX Board:',
    accent: 'construindo minha própria ferramenta de discovery com IA.',
    lede: 'Personas no FigJam, glossário em planilha, insights em documentos soltos. Em vez de procurar mais uma ferramenta, construí a minha — conversando com IA, sem escrever o código na mão. Aqui estão o processo, os prompts e o que aprendi.',
    date: 'Nov 2026',
    readMin: 7,
    tags: ['Discovery', 'IA', 'Ferramentas', 'Figma'],
    sections: [
      {
        id: 'problema',
        title: 'O problema',
        blocks: [
          {
            type: 'p',
            text: 'Todo discovery que eu conduzia terminava espalhado. As personas viviam num quadro do FigJam, o vocabulário do domínio numa planilha, os roteiros e achados de pesquisa em documentos, e os números de mercado em abas de navegador. Nada conversava com nada.',
          },
          {
            type: 'p',
            text: 'O custo aparecia na hora de decidir: para responder "essa dor foi validada por qual pesquisa?" eu precisava abrir quatro lugares e confiar na memória.',
          },
          {
            type: 'quote',
            text: 'Eu não precisava de mais um lugar para guardar coisas. Precisava de um lugar onde as coisas se conectassem.',
          },
        ],
      },
      {
        id: 'o-que-e',
        title: 'O que é o UX Board',
        blocks: [
          {
            type: 'p',
            text: 'Uma ferramenta local, que roda no meu computador, com cinco tipos de quadro que se referenciam entre si:',
          },
          {
            type: 'list',
            items: [
              'Personas — mapa visual com perfis, dores, necessidades e fluxos conectados.',
              'Glossário — termos do domínio, sinônimos e jargões, com links automáticos.',
              'Pesquisas — kanban de discovery, roteiros, hub de insights e relatório executivo.',
              'Estudos & dados — repositório de dados de mercado e indicadores para consulta rápida.',
              'Jornadas — etapas, pontos de contato, dores, oportunidades e curva de emoção.',
            ],
          },
          { type: 'figure', caption: 'Ilustração do board — personas conectadas, notas, colunas de pesquisa e busca global.' },
          {
            type: 'p',
            text: 'Por cima disso: busca global com ⌘K em todos os quadros, uma seção "Referenciado em" que mostra onde cada item é citado, exportação para Figma e FigJam e um Product Discovery Brief gerado a partir de tudo que foi mapeado.',
          },
        ],
      },
      {
        id: 'processo',
        title: 'Como construí',
        blocks: [
          {
            type: 'p',
            text: 'Tratei a IA como um par de engenharia e eu fiquei no papel que conheço: produto. Defini o problema, as regras e os limites; ela implementou; eu testei usando de verdade e voltei com o próximo recorte.',
          },
          {
            type: 'list',
            items: [
              'Restrições desde o primeiro dia: Python nativo, SQLite e JavaScript puro — nada de pip ou npm.',
              'Um módulo por tipo de quadro, para cada parte poder evoluir sem quebrar as outras.',
              'Ciclos curtos: uma capacidade por vez, usada no dia a dia antes de seguir para a próxima.',
              'Documentação viva: o README cresceu junto com o produto e virou o contrato entre mim e a IA.',
            ],
          },
        ],
      },
      {
        id: 'prompts',
        title: 'Os prompts',
        blocks: [
          {
            type: 'p',
            text: 'Os prompts abaixo seguem as etapas do projeto, na ordem em que as capacidades foram surgindo. O padrão que funcionou: contexto, o que eu quero, restrições explícitas e como saber que ficou pronto.',
          },
          {
            type: 'prompt',
            step: '01',
            title: 'Fundação',
            draft: true,
            text: 'Quero uma ferramenta local para discovery de produto. Backend em Python 3 nativo, sem nenhuma dependência externa, salvando em SQLite. Front-end em HTML, CSS e JavaScript puros. Comece com quatro tipos de quadro: Personas, Glossário, Pesquisas e Estudos & dados — cada um em seu próprio módulo. Ao terminar, me diga como iniciar com um duplo clique no Mac.',
          },
          {
            type: 'prompt',
            step: '02',
            title: 'Nunca perder dados',
            draft: true,
            text: 'Perder dados é inaceitável. Cada edição deve virar um rascunho local na hora. As gravações no servidor precisam enviar a revisão carregada; se o banco mudou em outra aba, bloqueie a gravação e me deixe escolher qual versão manter. Faça backup automático ao iniciar, a cada 10 minutos e antes de qualquer exclusão, mantendo os 40 mais recentes. Adicione lixeira de 30 dias e desfazer/refazer.',
          },
          {
            type: 'prompt',
            step: '03',
            title: 'Tudo conectado',
            draft: true,
            text: 'Adicione uma busca global com ⌘K que pesquise em todos os quadros ao mesmo tempo, sem diferenciar acentos e destacando o trecho encontrado. Em cada persona, termo, pesquisa, estudo e etapa de jornada, mostre uma seção "Referenciado em" com os lugares que citam aquele item e navegação em um clique.',
          },
          {
            type: 'prompt',
            step: '04',
            title: 'De volta para o Figma',
            draft: true,
            text: 'Preciso levar o quadro de personas para o FigJam como elementos editáveis, não como imagem. Crie um plugin local de importação que gere um grupo por persona, notas e conectores nativos, sem frame geral, preservando posições relativas, cores e o sentido das setas. O plugin não pode acessar a rede.',
          },
          {
            type: 'prompt',
            step: '05',
            title: 'O brief',
            draft: true,
            text: 'Consolide o projeto inteiro num Product Discovery Brief em Markdown: sumário, personas, jornadas com sentimentos, pesquisas com hipóteses e insights validados, estudos com métricas e o glossário. Quero uma prévia dentro da ferramenta, com opção de copiar e de salvar em PDF.',
          },
          {
            type: 'prompt',
            step: '06',
            title: 'Testes que não tocam no real',
            draft: true,
            text: 'Escreva testes para o backend e para a persistência do navegador. Regra: nenhum teste pode alterar o banco real nem os backups existentes. Documente no README como rodar cada suíte.',
          },
        ],
      },
      {
        id: 'aprendizados',
        title: 'O que aprendi',
        blocks: [
          {
            type: 'learning',
            title: 'Comece pelo dado, não pela tela',
            text: 'As decisões mais difíceis foram de modelagem. Uma persona é um cadastro único ou um balão no mapa? A resposta — cadastro compartilhado, ocorrências independentes — definiu como reutilizar personas entre fluxos. A interface ficou fácil depois.',
          },
          {
            type: 'learning',
            title: 'Em ferramenta pessoal, confiança é a feature',
            text: 'Se eu não confio que meus dados estão salvos, paro de usar. Rascunho local, controle de revisão, conflitos explícitos e backups automáticos deram mais trabalho que qualquer quadro — e foram o que fez a ferramenta virar hábito.',
          },
          {
            type: 'learning',
            title: 'Zero dependências envelhece bem',
            text: 'Sem pip, sem npm, sem build. A ferramenta abre com um duplo clique hoje e vai continuar abrindo daqui a anos. A restrição também deixou cada pedido para a IA mais claro.',
          },
          {
            type: 'learning',
            title: 'Exportar é tão importante quanto criar',
            text: 'Meu time vive no Figma, então o board precisava voltar para lá. Colar um SVG não bastou; o importador do FigJam passou por três versões até as setas se conectarem ao grupo inteiro da persona e as conexões laterais pararem de sumir.',
          },
          {
            type: 'learning',
            title: 'Restrições explícitas valem mais que prompts longos',
            text: '"Sem dependências", "não toque no banco real", "bloqueie em vez de sobrescrever". As frases que mais melhoraram o resultado foram limites, não descrições.',
          },
          {
            type: 'learning',
            title: 'Construir muda como eu desenho produto',
            text: 'Migração de dados, conflito de versão, compatibilidade com backups antigos — coisas que eu via de longe agora fazem parte de como penso uma feature. Isso deixou minhas conversas com engenharia muito melhores.',
          },
        ],
      },
      {
        id: 'proximos-passos',
        title: 'Próximos passos',
        blocks: [
          {
            type: 'p',
            text: 'O UX Board continua sendo uma ferramenta de uso próprio. Os próximos experimentos são sincronizar o caminho inverso, do FigJam para o board, e transformar os modelos de pesquisa em pontos de partida que outras pessoas possam usar.',
          },
        ],
      },
    ],
  },
];
