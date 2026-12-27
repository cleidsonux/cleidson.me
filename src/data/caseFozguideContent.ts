import type { Lang } from '../i18n/translations';
import type { FilmText } from '../site/FozFilm';

type Item = { title: string; text: string };

export type CaseFozguideContent = {
  tag1: string;
  tag2: string;
  period: string;
  titlePart1: string;
  titlePart2: string;
  hero: string;
  meta: { label: string; value: string }[];
  film: FilmText;
  // context
  s1Label: string;
  s1Title: string;
  s1P1: string;
  s1P2: string;
  s1P3: string;
  s1HmwLabel: string;
  s1Hmw: string;
  // problem
  s2Label: string;
  s2Title: string;
  s2P1: string;
  s2Items: Item[];
  // decisions
  s3Label: string;
  s3Title: string;
  s3P1: string;
  s3Items: Item[];
  // screens
  screensLabel: string;
  screensTitle: string;
  screens: { src: string; caption: string }[];
  // passport
  s4Label: string;
  s4Title: string;
  s4P1: string;
  s4P2: string;
  s4Loop: string[];
  // brand
  s5Label: string;
  s5Title: string;
  s5P1: string;
  s5Quote: string;
  s5P2: string;
  // operation
  s6Label: string;
  s6Title: string;
  s6P1: string;
  s6Items: Item[];
  // learnings
  s7Label: string;
  s7Title: string;
  s7Items: Item[];
  // aside
  asideLabel: string;
  asideQuote: string;
  asideRows: { label: string; value: string }[];
  asideCta: string;
  statusLabel: string;
  statusText: string;
};

const shots = {
  home: '/media/fozguide/home.jpg',
  place: '/media/fozguide/lugar.jpg',
  routes: '/media/fozguide/roteiros.jpg',
  passport: '/media/fozguide/passaporte.jpg',
  guides: '/media/fozguide/guias.jpg',
};

export const caseFozguideContent: Record<Lang, CaseFozguideContent> = {
  pt: {
    film: {
      play: "Continuar",
      pause: "Pausar",
      chapters: ["Descobrir", "Decidir", "Sem sinal", "Colecionar"],
      places: ["Cataratas", "Parque das Aves", "Três Fronteiras"],
      scenes: [
        { label: "Três países num mapa só", caption: "As atrações do Brasil, da Argentina e do Paraguai aparecem juntas, cada uma com a sua ilustração." },
        { label: "Uma pergunta antes de tudo", caption: "Quem já chegou vê o que está perto. Quem ainda vai viajar começa pelos roteiros." },
        { label: "A home responde", caption: "Os lugares mostram se estão abertos e a quantos minutos ficam." },
        { label: "Lugares com rosto próprio", caption: "Cada ponto tem uma ilustração isométrica só dele, que acompanha o turista pelo app." },
        { label: "O que ajuda a decidir", caption: "Tempo de carro, a pé e horário, com a rota a um toque." },
        { label: "Um dia já resolvido", caption: "O roteiro clássico passa por três paradas em cerca de 6 horas." },
        { label: "O sinal caiu, o guia não", caption: "Sem internet, o app avisa e segue com o mapa e os dados salvos." },
        { label: "Três idiomas", caption: "O mesmo lugar em português, espanhol e inglês." },
        { label: "Visitar vira colecionar", caption: "Depois da visita, o carimbo fica pronto para ser aplicado." },
        { label: "Carimbado", caption: "Cada lugar tem o seu carimbo, e as missões liberam os mais raros." },
        { label: "fozguide.com.br", caption: "O guia honesto da tríplice fronteira." },
      ],
    },
    tag1: 'Produto próprio',
    tag2: 'Fundador · Product Designer',
    period: '2026',
    titlePart1: 'Fozguide:',
    titlePart2: 'o guia honesto da tríplice fronteira.',
    hero: 'Quando cheguei em Foz do Iguaçu fiquei fascinado — e completamente perdido — com tanta diversidade cultural. Depois de muito tempo ajudando turistas com as mesmas dúvidas, transformei essas conversas num produto: um guia digital gratuito, em três idiomas, que funciona até sem sinal.',
    meta: [
      { label: 'Meu papel', value: 'Fundador · Product Designer' },
      { label: 'Plataforma', value: 'PWA · PT / ES / EN' },
      { label: 'Stack', value: 'React · Supabase · MapLibre' },
      { label: 'Status', value: 'Lançamento' },
    ],
    s1Label: 'Contexto',
    s1Title: 'Três países, três idiomas e uma cidade que ninguém explica direito.',
    s1P1: 'Foz do Iguaçu é uma fronteira viva: Brasil, Argentina e Paraguai a poucos minutos um do outro, cada um com sua moeda, seu idioma, suas regras de travessia e seus horários. Quando cheguei, essa mistura me encantou — e me deixou perdido.',
    s1P2: 'Com o tempo, virei a pessoa que os amigos e os turistas procuravam. "Vale mais o lado brasileiro ou o argentino das Cataratas?", "Como atravesso a Ponte da Amizade?", "Quanto posso gastar no Paraguai?". As perguntas se repetiam, e as respostas que eles encontravam on-line eram de agência, desatualizadas ou espalhadas.',
    s1P3: 'Foi aí que a ideia apareceu: e se aquela conversa de amigo local coubesse no bolso de qualquer visitante?',
    s1HmwLabel: 'Como poderíamos',
    s1Hmw: '"Como ser o amigo local que todo turista gostaria de ter em Foz — em três países, três idiomas e mesmo sem sinal?"',
    s2Label: 'O problema',
    s2Title: 'As mesmas dúvidas, em todo lugar.',
    s2P1: 'Organizei tudo que eu ouvia dos turistas em quatro dores recorrentes:',
    s2Items: [
      { title: 'Sem sinal onde mais importa', text: 'A internet cai justamente nas Cataratas e na fronteira — quando a pessoa mais precisa de mapa e informação.' },
      { title: 'Informação de folheto', text: 'Conteúdo genérico, promocional ou desatualizado, sem a "real" de quem mora aqui.' },
      { title: 'Compras no Paraguai', text: 'Cota da Receita, câmbio, travessia e segurança geram medo e erros caros.' },
      { title: 'Três idiomas', text: 'Brasileiros, argentinos e estrangeiros precisam da mesma ajuda em línguas diferentes.' },
    ],
    s3Label: 'Decisões de produto',
    s3Title: 'Tirar todo atrito entre o turista e a cidade.',
    s3P1: 'Cada decisão partiu de uma pergunta simples: o que um amigo local faria?',
    s3Items: [
      { title: 'PWA, não app de loja', text: 'Abre no navegador e pode ser instalado na tela inicial. Ninguém quer baixar um app para três dias de viagem.' },
      { title: 'Offline primeiro', text: 'Mapa e conteúdo continuam funcionando quando o sinal cai nas Cataratas e na fronteira.' },
      { title: 'Usar antes de cadastrar', text: 'O guia é aberto e gratuito. A conta só aparece quando traz valor — guardar carimbos e roteiros.' },
      { title: 'Uma pergunta muda tudo', text: '"Você já está em Foz?" — quem já chegou vê o que está perto e aberto; quem ainda vai viajar começa pelos roteiros.' },
      { title: 'Idioma do aparelho', text: 'Português, espanhol e inglês, escolhidos automaticamente e trocáveis a qualquer momento.' },
      { title: 'Lugares que dá vontade de colecionar', text: 'Cada ponto ganhou uma ilustração isométrica própria, com a bandeira do país — BR, AR ou PY.' },
    ],
    screensLabel: 'O produto',
    screensTitle: 'Do mapa ao carimbo.',
    screens: [
      { src: shots.home, caption: 'Home — mapa, atalhos e lugares dos três países.' },
      { src: shots.place, caption: 'Lugar — tempo de deslocamento, horário e ingresso.' },
      { src: shots.routes, caption: 'Roteiros — prontos ou montados pelo próprio turista.' },
      { src: shots.passport, caption: 'Passaporte — carimbos colecionáveis por lugar visitado.' },
      { src: shots.guides, caption: 'Guias — as dúvidas reais, das Cataratas ao Paraguai.' },
    ],
    s4Label: 'Passaporte de carimbos',
    s4Title: 'Visitar vira colecionar.',
    s4P1: 'Para transformar uma visita em lembrança — e dar motivo para voltar ao app — criei um passaporte: cada lugar visitado vira um carimbo ilustrado, com raridade de Comum a Lendário e missões que combinam categorias, como natureza, cultura e aventura.',
    s4P2: 'As 100 primeiras contas ganham o selo lendário "Fundador do Guia". E os carimbos podem ser trocados por brindes de parceiros locais, o que liga o engajamento do turista ao comércio da cidade.',
    s4Loop: ['Visitar', 'Carimbar', 'Completar missões', 'Trocar por brindes'],
    s5Label: 'Marca e voz',
    s5Title: 'Um anfitrião, não um folheto.',
    s5P1: 'Escrevi um guia de tom de voz antes de escrever as telas. O Fozguide fala como um anfitrião local dos seus 30 e poucos: caloroso, mas honesto — diz quando algo não vale a pena e fica direto quando o assunto é dinheiro, segurança ou fronteira.',
    s5Quote: 'O guia honesto da tríplice fronteira.',
    s5P2: 'No design system, o laranja é reservado para ação; todo o resto é neutro. Assim o turista sempre sabe onde tocar, mesmo com pressa e sol na tela.',
    s6Label: 'Além do app',
    s6Title: 'Um produto inteiro, não só telas.',
    s6P1: 'Ser fundador me fez desenhar também o que o turista não vê:',
    s6Items: [
      { title: 'Painel de operação', text: 'Gestão de lugares, experiências e parceiros, com permissões validadas no servidor.' },
      { title: 'Canais de indicação', text: 'Hospedagens compartilham um link próprio e as consultas chegam atribuídas a elas.' },
      { title: 'Estúdio de conteúdo', text: 'Uma ferramenta própria para produzir vídeos e posts com a identidade do guia.' },
    ],
    s7Label: 'Aprendizados',
    s7Title: 'O que construir o Fozguide me ensinou.',
    s7Items: [
      { title: 'A melhor pesquisa foi ajudar pessoas', text: 'Antes de qualquer roteiro de entrevista, eu já tinha centenas de conversas reais com turistas. O produto nasceu delas.' },
      { title: 'Contexto vale mais que funcionalidade', text: 'Saber se a pessoa já está em Foz muda a home inteira. Uma pergunta bem feita substituiu várias telas.' },
      { title: 'Voz também é interface', text: 'Ser honesto ("vai cedo que lota") gera mais confiança que qualquer componente bonito.' },
      { title: 'Fundar é desenhar o negócio', text: 'Operação, parceiros e conteúdo exigiram o mesmo cuidado de design que as telas.' },
    ],
    asideLabel: 'Por que existe',
    asideQuote: '"Eu já era o guia informal dos meus amigos. O Fozguide é essa conversa no bolso de qualquer turista."',
    asideRows: [
      { label: 'Idiomas', value: 'PT · ES · EN' },
      { label: 'Países', value: 'BR · AR · PY' },
      { label: 'Preço', value: 'Gratuito' },
      { label: 'Funciona', value: 'Offline' },
    ],
    asideCta: 'Abrir o Fozguide',
    statusLabel: 'Hoje',
    statusText: 'Em lançamento, com foco em engajamento, primeiros usuários e parcerias com o comércio local.',
  },
  en: {
    film: {
      play: "Play",
      pause: "Pause",
      chapters: ["Discover", "Decide", "No signal", "Collect"],
      places: ["Iguaçu Falls", "Bird Park", "Three Borders"],
      scenes: [
        { label: "Three countries, one map", caption: "Places in Brazil, Argentina and Paraguay appear together, each with its own illustration." },
        { label: "One question first", caption: "If you're already here, you see what's nearby. If you're still planning, you start with itineraries." },
        { label: "The home answers", caption: "Places show whether they're open and how many minutes away they are." },
        { label: "Places with a face", caption: "Every spot has its own isometric illustration, which follows the visitor through the app." },
        { label: "What helps you decide", caption: "Driving time, walking time and hours, with directions one tap away." },
        { label: "A day already planned", caption: "The classic itinerary has three stops in about 6 hours." },
        { label: "Signal dropped, guide didn't", caption: "Offline, the app says so and carries on with the saved map and data." },
        { label: "Three languages", caption: "The same place in Portuguese, Spanish and English." },
        { label: "Visiting becomes collecting", caption: "After the visit, the stamp is ready to be applied." },
        { label: "Stamped", caption: "Each place has its own stamp, and missions unlock the rarest ones." },
        { label: "fozguide.com.br", caption: "The honest guide to the triple border." },
      ],
    },
    tag1: 'Own product',
    tag2: 'Founder · Product Designer',
    period: '2026',
    titlePart1: 'Fozguide:',
    titlePart2: 'the honest guide to the triple border.',
    hero: 'When I arrived in Foz do Iguaçu I was fascinated — and completely lost — by so much cultural diversity. After a long time helping tourists with the same questions, I turned those conversations into a product: a free digital guide, in three languages, that works even without signal.',
    meta: [
      { label: 'My role', value: 'Founder · Product Designer' },
      { label: 'Platform', value: 'PWA · PT / ES / EN' },
      { label: 'Stack', value: 'React · Supabase · MapLibre' },
      { label: 'Status', value: 'Launching' },
    ],
    s1Label: 'Context',
    s1Title: 'Three countries, three languages and a city nobody explains properly.',
    s1P1: 'Foz do Iguaçu is a living border: Brazil, Argentina and Paraguay minutes apart, each with its own currency, language, crossing rules and opening hours. When I arrived, that mix enchanted me — and left me lost.',
    s1P2: 'Over time, I became the person friends and tourists turned to. "Is the Brazilian or the Argentine side of the Falls better?", "How do I cross the Friendship Bridge?", "How much can I spend in Paraguay?". The questions kept repeating, and the answers they found online were from agencies, outdated or scattered.',
    s1P3: 'That is when the idea showed up: what if that local-friend conversation fit in any visitor’s pocket?',
    s1HmwLabel: 'How might we',
    s1Hmw: '"How might we be the local friend every tourist wishes they had in Foz — across three countries, three languages and even without signal?"',
    s2Label: 'The problem',
    s2Title: 'The same questions, everywhere.',
    s2P1: 'I organised everything I heard from tourists into four recurring pains:',
    s2Items: [
      { title: 'No signal where it matters', text: 'Connection drops right at the Falls and at the border — exactly when people need maps and information most.' },
      { title: 'Brochure information', text: 'Generic, promotional or outdated content, without the honest take of someone who lives here.' },
      { title: 'Shopping in Paraguay', text: 'Customs allowance, exchange rates, crossing and safety cause fear and costly mistakes.' },
      { title: 'Three languages', text: 'Brazilians, Argentines and foreigners need the same help in different languages.' },
    ],
    s3Label: 'Product decisions',
    s3Title: 'Remove every bit of friction between the tourist and the city.',
    s3P1: 'Every decision started from a simple question: what would a local friend do?',
    s3Items: [
      { title: 'PWA, not a store app', text: 'Opens in the browser and can be installed on the home screen. Nobody wants to download an app for a three-day trip.' },
      { title: 'Offline first', text: 'Map and content keep working when the signal drops at the Falls and at the border.' },
      { title: 'Use before signing up', text: 'The guide is open and free. An account only appears when it adds value — saving stamps and itineraries.' },
      { title: 'One question changes everything', text: '"Are you already in Foz?" — those who arrived see what is nearby and open; those still planning start with itineraries.' },
      { title: 'Device language', text: 'Portuguese, Spanish and English, picked automatically and switchable at any time.' },
      { title: 'Places worth collecting', text: 'Each spot got its own isometric illustration, flagged by country — BR, AR or PY.' },
    ],
    screensLabel: 'The product',
    screensTitle: 'From map to stamp.',
    screens: [
      { src: shots.home, caption: 'Home — map, shortcuts and places from all three countries.' },
      { src: shots.place, caption: 'Place — travel time, opening hours and tickets.' },
      { src: shots.routes, caption: 'Itineraries — ready-made or built by the tourist.' },
      { src: shots.passport, caption: 'Passport — collectible stamps for each place visited.' },
      { src: shots.guides, caption: 'Guides — the real questions, from the Falls to Paraguay.' },
    ],
    s4Label: 'Stamp passport',
    s4Title: 'Visiting becomes collecting.',
    s4P1: 'To turn a visit into a memory — and give a reason to come back to the app — I created a passport: every place visited becomes an illustrated stamp, with rarity from Common to Legendary and missions that combine categories such as nature, culture and adventure.',
    s4P2: 'The first 100 accounts earn the legendary "Guide Founder" seal. And stamps can be traded for perks from local partners, linking tourist engagement to the city’s businesses.',
    s4Loop: ['Visit', 'Stamp', 'Complete missions', 'Redeem perks'],
    s5Label: 'Brand and voice',
    s5Title: 'A host, not a brochure.',
    s5P1: 'I wrote a tone-of-voice guide before writing the screens. Fozguide speaks like a local host in their early 30s: warm but honest — it says when something isn’t worth it and gets straight to the point on money, safety and the border.',
    s5Quote: 'The honest guide to the triple border.',
    s5P2: 'In the design system, orange is reserved for action; everything else is neutral. So tourists always know where to tap, even in a hurry with sun on the screen.',
    s6Label: 'Beyond the app',
    s6Title: 'A whole product, not just screens.',
    s6P1: 'Being the founder meant designing what tourists don’t see too:',
    s6Items: [
      { title: 'Operations panel', text: 'Management of places, experiences and partners, with permissions validated on the server.' },
      { title: 'Referral channels', text: 'Hotels share their own link and inquiries arrive attributed to them.' },
      { title: 'Content studio', text: 'An in-house tool to produce videos and posts with the guide’s identity.' },
    ],
    s7Label: 'Learnings',
    s7Title: 'What building Fozguide taught me.',
    s7Items: [
      { title: 'The best research was helping people', text: 'Before any interview script, I already had hundreds of real conversations with tourists. The product was born from them.' },
      { title: 'Context beats features', text: 'Knowing whether someone is already in Foz changes the whole home. One well-asked question replaced several screens.' },
      { title: 'Voice is interface too', text: 'Being honest ("go early, it gets crowded") builds more trust than any pretty component.' },
      { title: 'Founding is designing the business', text: 'Operations, partners and content demanded the same design care as the screens.' },
    ],
    asideLabel: 'Why it exists',
    asideQuote: '"I was already my friends’ informal guide. Fozguide is that conversation in any tourist’s pocket."',
    asideRows: [
      { label: 'Languages', value: 'PT · ES · EN' },
      { label: 'Countries', value: 'BR · AR · PY' },
      { label: 'Price', value: 'Free' },
      { label: 'Works', value: 'Offline' },
    ],
    asideCta: 'Open Fozguide',
    statusLabel: 'Today',
    statusText: 'Launching, focused on engagement, first users and partnerships with local businesses.',
  },
  es: {
    film: {
      play: "Continuar",
      pause: "Pausar",
      chapters: ["Descubrir", "Decidir", "Sin señal", "Coleccionar"],
      places: ["Cataratas", "Parque das Aves", "Tres Fronteras"],
      scenes: [
        { label: "Tres países en un solo mapa", caption: "Las atracciones de Brasil, Argentina y Paraguay aparecen juntas, cada una con su ilustración." },
        { label: "Una pregunta antes de todo", caption: "Quien ya llegó ve lo que está cerca. Quien todavía va a viajar empieza por los itinerarios." },
        { label: "La home responde", caption: "Los lugares muestran si están abiertos y a cuántos minutos quedan." },
        { label: "Lugares con rostro propio", caption: "Cada punto tiene su propia ilustración isométrica, que acompaña al turista por la app." },
        { label: "Lo que ayuda a decidir", caption: "Tiempo en auto, a pie y horario, con la ruta a un toque." },
        { label: "Un día ya resuelto", caption: "El itinerario clásico pasa por tres paradas en unas 6 horas." },
        { label: "Se cayó la señal, la guía no", caption: "Sin internet, la app avisa y sigue con el mapa y los datos guardados." },
        { label: "Tres idiomas", caption: "El mismo lugar en portugués, español e inglés." },
        { label: "Visitar es coleccionar", caption: "Después de la visita, el sello queda listo para aplicarse." },
        { label: "Sellado", caption: "Cada lugar tiene su sello, y las misiones liberan los más raros." },
        { label: "fozguide.com.br", caption: "La guía honesta de la triple frontera." },
      ],
    },
    tag1: 'Producto propio',
    tag2: 'Fundador · Product Designer',
    period: '2026',
    titlePart1: 'Fozguide:',
    titlePart2: 'la guía honesta de la triple frontera.',
    hero: 'Cuando llegué a Foz do Iguaçu quedé fascinado — y completamente perdido — con tanta diversidad cultural. Después de mucho tiempo ayudando a turistas con las mismas dudas, convertí esas conversaciones en un producto: una guía digital gratuita, en tres idiomas, que funciona incluso sin señal.',
    meta: [
      { label: 'Mi rol', value: 'Fundador · Product Designer' },
      { label: 'Plataforma', value: 'PWA · PT / ES / EN' },
      { label: 'Stack', value: 'React · Supabase · MapLibre' },
      { label: 'Estado', value: 'Lanzamiento' },
    ],
    s1Label: 'Contexto',
    s1Title: 'Tres países, tres idiomas y una ciudad que nadie explica bien.',
    s1P1: 'Foz do Iguaçu es una frontera viva: Brasil, Argentina y Paraguay a pocos minutos, cada uno con su moneda, su idioma, sus reglas de cruce y sus horarios. Cuando llegué, esa mezcla me encantó — y me dejó perdido.',
    s1P2: 'Con el tiempo, me volví la persona a la que acudían amigos y turistas. "¿Conviene más el lado brasileño o el argentino de las Cataratas?", "¿Cómo cruzo el Puente de la Amistad?", "¿Cuánto puedo gastar en Paraguay?". Las preguntas se repetían, y las respuestas que encontraban en internet eran de agencias, desactualizadas o dispersas.',
    s1P3: 'Ahí apareció la idea: ¿y si esa conversación de amigo local cupiera en el bolsillo de cualquier visitante?',
    s1HmwLabel: 'Cómo podríamos',
    s1Hmw: '"¿Cómo ser el amigo local que todo turista quisiera tener en Foz — en tres países, tres idiomas e incluso sin señal?"',
    s2Label: 'El problema',
    s2Title: 'Las mismas dudas, en todas partes.',
    s2P1: 'Organicé todo lo que escuchaba de los turistas en cuatro dolores recurrentes:',
    s2Items: [
      { title: 'Sin señal donde más importa', text: 'La conexión se cae justo en las Cataratas y en la frontera — cuando más se necesita mapa e información.' },
      { title: 'Información de folleto', text: 'Contenido genérico, promocional o desactualizado, sin la mirada honesta de quien vive aquí.' },
      { title: 'Compras en Paraguay', text: 'La cuota aduanera, el cambio, el cruce y la seguridad generan miedo y errores caros.' },
      { title: 'Tres idiomas', text: 'Brasileños, argentinos y extranjeros necesitan la misma ayuda en idiomas distintos.' },
    ],
    s3Label: 'Decisiones de producto',
    s3Title: 'Quitar toda fricción entre el turista y la ciudad.',
    s3P1: 'Cada decisión partió de una pregunta simple: ¿qué haría un amigo local?',
    s3Items: [
      { title: 'PWA, no app de tienda', text: 'Se abre en el navegador y se puede instalar en la pantalla de inicio. Nadie quiere descargar una app para tres días de viaje.' },
      { title: 'Offline primero', text: 'El mapa y el contenido siguen funcionando cuando la señal se cae en las Cataratas y en la frontera.' },
      { title: 'Usar antes de registrarse', text: 'La guía es abierta y gratuita. La cuenta solo aparece cuando aporta valor — guardar sellos y recorridos.' },
      { title: 'Una pregunta lo cambia todo', text: '"¿Ya estás en Foz?" — quien llegó ve lo que está cerca y abierto; quien todavía viajará empieza por los recorridos.' },
      { title: 'Idioma del dispositivo', text: 'Portugués, español e inglés, elegidos automáticamente y modificables en cualquier momento.' },
      { title: 'Lugares que dan ganas de coleccionar', text: 'Cada punto tiene su propia ilustración isométrica, con la bandera del país — BR, AR o PY.' },
    ],
    screensLabel: 'El producto',
    screensTitle: 'Del mapa al sello.',
    screens: [
      { src: shots.home, caption: 'Inicio — mapa, accesos y lugares de los tres países.' },
      { src: shots.place, caption: 'Lugar — tiempo de traslado, horario y entradas.' },
      { src: shots.routes, caption: 'Recorridos — listos o armados por el propio turista.' },
      { src: shots.passport, caption: 'Pasaporte — sellos coleccionables por lugar visitado.' },
      { src: shots.guides, caption: 'Guías — las dudas reales, de las Cataratas a Paraguay.' },
    ],
    s4Label: 'Pasaporte de sellos',
    s4Title: 'Visitar se vuelve coleccionar.',
    s4P1: 'Para convertir una visita en recuerdo — y dar un motivo para volver a la app — creé un pasaporte: cada lugar visitado se vuelve un sello ilustrado, con rareza de Común a Legendario y misiones que combinan categorías como naturaleza, cultura y aventura.',
    s4P2: 'Las primeras 100 cuentas ganan el sello legendario "Fundador de la Guía". Y los sellos se pueden canjear por beneficios de socios locales, uniendo el engagement del turista con el comercio de la ciudad.',
    s4Loop: ['Visitar', 'Sellar', 'Completar misiones', 'Canjear beneficios'],
    s5Label: 'Marca y voz',
    s5Title: 'Un anfitrión, no un folleto.',
    s5P1: 'Escribí una guía de tono de voz antes de escribir las pantallas. Fozguide habla como un anfitrión local de treinta y pocos: cálido pero honesto — dice cuando algo no vale la pena y va directo cuando el tema es dinero, seguridad o frontera.',
    s5Quote: 'La guía honesta de la triple frontera.',
    s5P2: 'En el design system, el naranja está reservado para la acción; todo lo demás es neutro. Así el turista siempre sabe dónde tocar, incluso con prisa y sol en la pantalla.',
    s6Label: 'Más allá de la app',
    s6Title: 'Un producto entero, no solo pantallas.',
    s6P1: 'Ser fundador me hizo diseñar también lo que el turista no ve:',
    s6Items: [
      { title: 'Panel de operación', text: 'Gestión de lugares, experiencias y socios, con permisos validados en el servidor.' },
      { title: 'Canales de referencia', text: 'Los alojamientos comparten su propio enlace y las consultas llegan atribuidas a ellos.' },
      { title: 'Estudio de contenido', text: 'Una herramienta propia para producir videos y posts con la identidad de la guía.' },
    ],
    s7Label: 'Aprendizajes',
    s7Title: 'Lo que construir Fozguide me enseñó.',
    s7Items: [
      { title: 'La mejor investigación fue ayudar a personas', text: 'Antes de cualquier guion de entrevista, ya tenía cientos de conversaciones reales con turistas. El producto nació de ellas.' },
      { title: 'El contexto vale más que las funciones', text: 'Saber si la persona ya está en Foz cambia todo el inicio. Una pregunta bien hecha reemplazó varias pantallas.' },
      { title: 'La voz también es interfaz', text: 'Ser honesto ("ve temprano que se llena") genera más confianza que cualquier componente bonito.' },
      { title: 'Fundar es diseñar el negocio', text: 'La operación, los socios y el contenido exigieron el mismo cuidado de diseño que las pantallas.' },
    ],
    asideLabel: 'Por qué existe',
    asideQuote: '"Ya era el guía informal de mis amigos. Fozguide es esa conversación en el bolsillo de cualquier turista."',
    asideRows: [
      { label: 'Idiomas', value: 'PT · ES · EN' },
      { label: 'Países', value: 'BR · AR · PY' },
      { label: 'Precio', value: 'Gratis' },
      { label: 'Funciona', value: 'Offline' },
    ],
    asideCta: 'Abrir Fozguide',
    statusLabel: 'Hoy',
    statusText: 'En lanzamiento, con foco en engagement, primeros usuarios y alianzas con el comercio local.',
  },
};
