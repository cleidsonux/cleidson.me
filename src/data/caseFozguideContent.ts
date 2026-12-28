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
        { label: "Uma ilustração para cada lugar", caption: "O desenho isométrico é o mesmo no mapa, na página do lugar e no carimbo." },
        { label: "O que ajuda a decidir", caption: "Tempo de carro, a pé e horário, com a rota a um toque." },
        { label: "Um dia já resolvido", caption: "O roteiro clássico passa por três paradas em cerca de 6 horas." },
        { label: "O sinal caiu, o guia não", caption: "Sem internet, o app avisa e segue com o mapa e os dados salvos." },
        { label: "Três idiomas", caption: "O mesmo lugar em português, espanhol e inglês." },
        { label: "A visita rende um carimbo", caption: "Depois de passar pelo lugar, ele fica pronto para ser aplicado." },
        { label: "Carimbado", caption: "Cada lugar tem o seu carimbo, e as missões liberam os mais raros." },
        { label: "fozguide.com.br", caption: "O guia honesto da tríplice fronteira." },
      ],
    },
    tag1: 'Produto próprio',
    tag2: 'Fundador · Product Designer',
    period: '2026',
    titlePart1: 'Fozguide:',
    titlePart2: 'o guia honesto da tríplice fronteira.',
    hero: 'Quando cheguei em Foz do Iguaçu, fiquei encantado com a mistura de culturas e completamente perdido no meio dela. Passei muito tempo ajudando turistas com as mesmas dúvidas, até que essas conversas viraram um produto: um guia digital gratuito, em três idiomas, que funciona até sem sinal.',
    meta: [
      { label: 'Meu papel', value: 'Fundador · Product Designer' },
      { label: 'Plataforma', value: 'PWA · PT / ES / EN' },
      { label: 'Stack', value: 'React · Supabase · MapLibre' },
      { label: 'Status', value: 'Lançamento' },
    ],
    s1Label: 'Contexto',
    s1Title: 'Três países, três idiomas e uma cidade que ninguém explica direito.',
    s1P1: 'Em Foz do Iguaçu, Brasil, Argentina e Paraguai ficam a poucos minutos um do outro. Cada lado tem sua moeda, seu idioma, seus horários e suas regras para atravessar. Eu cheguei sem saber nada disso.',
    s1P2: 'Com o tempo, virei a pessoa que os amigos e os turistas procuravam. "Vale mais o lado brasileiro ou o argentino das Cataratas?", "Como atravesso a Ponte da Amizade?", "Quanto posso gastar no Paraguai?". As perguntas se repetiam. O que eles achavam na internet era de agência, estava desatualizado ou espalhado em vários lugares.',
    s1P3: 'Daí veio a ideia de colocar essa conversa de amigo local no bolso de quem visita a cidade.',
    s1HmwLabel: 'Como poderíamos',
    s1Hmw: '"Como ser o amigo local que todo turista gostaria de ter em Foz, em três países, três idiomas e mesmo sem sinal?"',
    s2Label: 'O problema',
    s2Title: 'As mesmas dúvidas, em todo lugar.',
    s2P1: 'Juntei o que eu ouvia dos turistas em quatro dores que sempre voltavam:',
    s2Items: [
      { title: 'Sem sinal onde mais importa', text: 'A internet cai justo nas Cataratas e na fronteira, quando a pessoa mais precisa do mapa.' },
      { title: 'Informação de folheto', text: 'Conteúdo genérico, promocional ou velho, sem a "real" de quem mora aqui.' },
      { title: 'Compras no Paraguai', text: 'Cota da Receita, câmbio, travessia e segurança dão medo, e errar ali custa caro.' },
      { title: 'Três idiomas', text: 'Brasileiros, argentinos e outros estrangeiros precisam da mesma ajuda, cada um na sua língua.' },
    ],
    s3Label: 'Decisões de produto',
    s3Title: 'O que um amigo local faria.',
    s3P1: 'Foi com essa pergunta que decidi o que entrava no guia e como ele funciona.',
    s3Items: [
      { title: 'Abre no navegador', text: 'É um PWA, que dá para instalar na tela inicial. Ninguém quer baixar um app para três dias de viagem.' },
      { title: 'Offline primeiro', text: 'Mapa e conteúdo continuam funcionando quando o sinal cai nas Cataratas e na fronteira.' },
      { title: 'Usar antes de cadastrar', text: 'O guia é aberto e gratuito. A conta só aparece quando serve para alguma coisa, como guardar carimbos e roteiros.' },
      { title: '"Você já está em Foz?"', text: 'A resposta muda a home. Quem já chegou vê o que está perto e aberto, e quem ainda vai viajar começa pelos roteiros.' },
      { title: 'Idioma do aparelho', text: 'Português, espanhol ou inglês, escolhido automaticamente. Dá para trocar quando quiser.' },
      { title: 'Um desenho para cada lugar', text: 'Cada ponto ganhou uma ilustração isométrica própria, com a bandeira do país: BR, AR ou PY.' },
    ],
    screensLabel: 'O produto',
    screensTitle: 'Do mapa ao carimbo.',
    screens: [
      { src: shots.home, caption: 'Home: mapa, atalhos e lugares dos três países.' },
      { src: shots.place, caption: 'Lugar: tempo de deslocamento, horário e ingresso.' },
      { src: shots.routes, caption: 'Roteiros prontos ou montados pelo próprio turista.' },
      { src: shots.passport, caption: 'Passaporte: um carimbo por lugar visitado.' },
      { src: shots.guides, caption: 'Guias com as dúvidas que eu ouvia, das Cataratas ao Paraguai.' },
    ],
    s4Label: 'Passaporte de carimbos',
    s4Title: 'Um motivo para voltar ao app.',
    s4P1: 'Criei um passaporte em que cada lugar visitado rende um carimbo ilustrado. A raridade vai de Comum a Lendário, e as missões combinam categorias como natureza, cultura e aventura. A pessoa leva uma lembrança da viagem e tem por que abrir o app de novo.',
    s4P2: 'As 100 primeiras contas ganham o selo lendário "Fundador do Guia". Os carimbos também podem ser trocados por brindes em parceiros da cidade, o que leva o turista até o comércio local.',
    s4Loop: ['Visitar', 'Carimbar', 'Completar missões', 'Trocar por brindes'],
    s5Label: 'Marca e voz',
    s5Title: 'O guia fala como quem mora aqui.',
    s5P1: 'Escrevi o tom de voz antes das telas. O Fozguide fala como um anfitrião local de 30 e poucos anos, caloroso e honesto: diz quando algo não vale a pena e vai direto ao ponto quando o assunto é dinheiro, segurança ou fronteira.',
    s5Quote: 'O guia honesto da tríplice fronteira.',
    s5P2: 'No design system, o laranja fica reservado para ação e o resto é neutro. O turista sabe onde tocar mesmo com pressa e sol na tela.',
    s6Label: 'Além do app',
    s6Title: 'A parte que o turista não vê.',
    s6P1: 'Como fundador, desenhei também a operação por trás do guia:',
    s6Items: [
      { title: 'Painel de operação', text: 'Gestão de lugares, experiências e parceiros, com permissões validadas no servidor.' },
      { title: 'Canais de indicação', text: 'Hospedagens compartilham um link próprio, e as consultas chegam no nome delas.' },
      { title: 'Estúdio de conteúdo', text: 'Uma ferramenta própria para produzir vídeos e posts com a identidade do guia.' },
    ],
    s7Label: 'Aprendizados',
    s7Title: 'O que construir o Fozguide me ensinou.',
    s7Items: [
      { title: 'A melhor pesquisa foi ajudar pessoas', text: 'Antes de escrever um roteiro de entrevista, eu já tinha tido centenas de conversas com turistas. O produto saiu delas.' },
      { title: 'Uma boa pergunta poupa telas', text: 'Saber se a pessoa já está em Foz muda a home inteira. Essa pergunta tirou várias telas do caminho.' },
      { title: 'Ser honesto dá confiança', text: 'Um "vai cedo que lota" faz mais pelo guia do que qualquer componente bonito.' },
      { title: 'O negócio também se desenha', text: 'Operação, parceiros e conteúdo deram tanto trabalho de design quanto as telas.' },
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
    statusText: 'Em lançamento. O foco agora é conseguir os primeiros usuários e fechar parcerias com o comércio local.',
  },
  en: {
    film: {
      play: "Play",
      pause: "Pause",
      chapters: ["Discover", "Decide", "No signal", "Collect"],
      places: ["Iguazu Falls", "Parque das Aves", "Three Borders"],
      scenes: [
        { label: "Three countries on one map", caption: "Attractions in Brazil, Argentina and Paraguay show up together, each with its own illustration." },
        { label: "One question first", caption: "If you're already here, you see what's nearby. If you're still planning, you start with itineraries." },
        { label: "The home screen answers", caption: "Places show whether they're open and how many minutes away they are." },
        { label: "An illustration for every place", caption: "The isometric drawing is the same on the map, on the place page and on the stamp." },
        { label: "What helps you decide", caption: "Time by car, on foot and opening hours, with directions one tap away." },
        { label: "A day already planned", caption: "The classic itinerary covers three stops in about 6 hours." },
        { label: "The signal dropped, the guide didn't", caption: "With no internet, the app lets you know and carries on with the saved map and data." },
        { label: "Three languages", caption: "The same place in Portuguese, Spanish and English." },
        { label: "A visit earns a stamp", caption: "Once you've been to the place, it's ready to be applied." },
        { label: "Stamped", caption: "Every place has its own stamp, and missions unlock the rarest ones." },
        { label: "fozguide.com.br", caption: "The honest guide to the Triple Frontier." },
      ],
    },
    tag1: 'My own product',
    tag2: 'Founder · Product Designer',
    period: '2026',
    titlePart1: 'Fozguide:',
    titlePart2: 'the honest guide to the Triple Frontier.',
    hero: "When I moved to Foz do Iguaçu, on Brazil's border with Argentina and Paraguay, I loved the mix of cultures and was completely lost in it. I spent a long time helping tourists with the same questions, until those conversations became a product: a free digital guide, in three languages, that works even without signal.",
    meta: [
      { label: 'My role', value: 'Founder · Product Designer' },
      { label: 'Platform', value: 'PWA · PT / ES / EN' },
      { label: 'Stack', value: 'React · Supabase · MapLibre' },
      { label: 'Status', value: 'Launching' },
    ],
    s1Label: 'Context',
    s1Title: 'Three countries, three languages and a city nobody explains properly.',
    s1P1: 'In Foz do Iguaçu, Brazil, Argentina and Paraguay are a few minutes from each other. Each side has its own currency, language, opening hours and rules for crossing. I arrived knowing none of that.',
    s1P2: 'Over time I became the person friends and tourists went to. "Is the Brazilian or the Argentine side of the Falls better?", "How do I cross the Friendship Bridge?", "How much can I spend in Paraguay?". The questions kept repeating. What they found online came from travel agencies, was out of date or was scattered all over the place.',
    s1P3: 'That is where the idea came from: put that chat with a local friend in the pocket of anyone visiting the city.',
    s1HmwLabel: 'How might we',
    s1Hmw: '"How might we be the local friend every tourist wishes they had in Foz, across three countries, three languages and even without signal?"',
    s2Label: 'The problem',
    s2Title: 'The same questions, everywhere.',
    s2P1: 'I grouped what I heard from tourists into four problems that kept coming back:',
    s2Items: [
      { title: 'No signal where it matters most', text: 'The connection drops right at the Falls and at the border, when people need the map the most.' },
      { title: 'Brochure information', text: 'Generic, promotional or outdated content, without the straight talk of someone who lives here.' },
      { title: 'Shopping in Paraguay', text: 'Customs limits, exchange rates, the crossing and safety make people nervous, and mistakes there are expensive.' },
      { title: 'Three languages', text: 'Brazilians, Argentines and other foreigners need the same help, each in their own language.' },
    ],
    s3Label: 'Product decisions',
    s3Title: 'What a local friend would do.',
    s3P1: 'That was the question I used to decide what went into the guide and how it works.',
    s3Items: [
      { title: 'It opens in the browser', text: "It's a PWA you can install on your home screen. Nobody wants to download an app for a three-day trip." },
      { title: 'Offline first', text: 'The map and the content keep working when the signal drops at the Falls and at the border.' },
      { title: 'Use it before signing up', text: 'The guide is open and free. An account only comes up when it is useful for something, like saving stamps and itineraries.' },
      { title: '"Are you in Foz yet?"', text: "The answer changes the home screen. If you're here, you see what's nearby and open. If you're still planning, you start with itineraries." },
      { title: "Your device's language", text: 'Portuguese, Spanish or English, picked automatically. You can switch whenever you want.' },
      { title: 'A drawing for every place', text: "Each spot got its own isometric illustration, with the country's flag: BR, AR or PY." },
    ],
    screensLabel: 'The product',
    screensTitle: 'From the map to the stamp.',
    screens: [
      { src: shots.home, caption: 'Home: map, shortcuts and places in all three countries.' },
      { src: shots.place, caption: 'Place: travel time, opening hours and tickets.' },
      { src: shots.routes, caption: 'Itineraries, ready-made or put together by the tourist.' },
      { src: shots.passport, caption: 'Passport: one stamp per place visited.' },
      { src: shots.guides, caption: 'Guides with the questions I used to hear, from the Falls to Paraguay.' },
    ],
    s4Label: 'Stamp passport',
    s4Title: 'A reason to come back to the app.',
    s4P1: 'I created a passport where every place you visit earns an illustrated stamp. Rarity goes from Common to Legendary, and missions combine categories like nature, culture and adventure. People take home a memory of the trip and have a reason to open the app again.',
    s4P2: 'The first 100 accounts get the legendary "Guide Founder" badge. Stamps can also be exchanged for gifts at partners in the city, which brings tourists to local businesses.',
    s4Loop: ['Visit', 'Stamp', 'Complete missions', 'Exchange for gifts'],
    s5Label: 'Brand and voice',
    s5Title: 'The guide talks like someone who lives here.',
    s5P1: "I wrote the tone of voice before the screens. Fozguide talks like a local host in their early thirties, warm and honest: it says when something isn't worth it and gets straight to the point on money, safety or the border.",
    s5Quote: 'The honest guide to the Triple Frontier.',
    s5P2: 'In the design system, orange is reserved for action and everything else is neutral. Tourists know where to tap even in a hurry and with the sun on the screen.',
    s6Label: 'Beyond the app',
    s6Title: "The part tourists don't see.",
    s6P1: 'As the founder, I also designed the operation behind the guide:',
    s6Items: [
      { title: 'Operations panel', text: 'Managing places, experiences and partners, with permissions checked on the server.' },
      { title: 'Referral channels', text: 'Hotels and hostels share their own link, and enquiries arrive under their name.' },
      { title: 'Content studio', text: "A tool of my own to produce videos and posts with the guide's identity." },
    ],
    s7Label: 'Learnings',
    s7Title: 'What building Fozguide taught me.',
    s7Items: [
      { title: 'The best research was helping people', text: 'Before writing any interview guide, I had already had hundreds of conversations with tourists. The product came out of them.' },
      { title: 'A good question saves screens', text: 'Knowing whether someone is already in Foz changes the whole home screen. That question got rid of several screens.' },
      { title: 'Being honest builds trust', text: 'A "go early, it gets packed" does more for the guide than any pretty component.' },
      { title: 'The business needs design too', text: 'Operations, partners and content took as much design work as the screens.' },
    ],
    asideLabel: 'Why it exists',
    asideQuote: '"I was already my friends\' unofficial guide. Fozguide is that conversation in any tourist\'s pocket."',
    asideRows: [
      { label: 'Languages', value: 'PT · ES · EN' },
      { label: 'Countries', value: 'BR · AR · PY' },
      { label: 'Price', value: 'Free' },
      { label: 'Works', value: 'Offline' },
    ],
    asideCta: 'Open Fozguide',
    statusLabel: 'Today',
    statusText: 'Launching. The focus now is getting the first users and closing partnerships with local businesses.',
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
