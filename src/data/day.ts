import type { Lang } from '../i18n/translations';

export type DayMoment = {
  time: string;
  image: string;
  alt: Record<Lang, string>;
  title: Record<Lang, string>;
  text: Record<Lang, string>;
};

const img = (name: string) => `/media/fora-da-tela/${name}.jpg`;

/** "Off screen" — a day told through illustrations, morning to weekend. */
export const dayMoments: DayMoment[] = [
  {
    time: '07:30',
    image: img('cafe-macbook-figma-estilo-flat'),
    alt: { pt: 'Café ao lado de um MacBook com o Figma aberto', en: 'Coffee next to a MacBook with Figma open', es: 'Café junto a un MacBook con Figma abierto' },
    title: { pt: 'Café antes do primeiro frame.', en: 'Coffee before the first frame.', es: 'Café antes del primer frame.' },
    text: {
      pt: 'O dia começa devagar: café passado, luz entrando pela janela e o Figma aberto sem pressa de desenhar nada ainda.',
      en: 'The day starts slow: fresh coffee, light through the window and Figma open with no rush to draw anything yet.',
      es: 'El día empieza despacio: café recién hecho, luz por la ventana y Figma abierto sin prisa por dibujar nada todavía.',
    },
  },
  {
    time: '09:00',
    image: img('cafe-macbook-figjam-fluxograma'),
    alt: { pt: 'Fluxograma no FigJam na tela do notebook', en: 'Flowchart in FigJam on the laptop screen', es: 'Diagrama de flujo en FigJam en la pantalla' },
    title: { pt: 'Fluxos antes de telas.', en: 'Flows before screens.', es: 'Flujos antes que pantallas.' },
    text: {
      pt: 'Antes de qualquer interface, o fluxo. Caixas, setas e regras até o problema fazer sentido para todo mundo.',
      en: 'Before any interface, the flow. Boxes, arrows and rules until the problem makes sense to everyone.',
      es: 'Antes de cualquier interfaz, el flujo. Cajas, flechas y reglas hasta que el problema tenga sentido para todos.',
    },
  },
  {
    time: '11:00',
    image: img('jovem-trabalhando-macbook-estilo-flat'),
    alt: { pt: 'Rapaz trabalhando no notebook com uma planta ao lado', en: 'Young man working on a laptop next to a plant', es: 'Joven trabajando en el portátil junto a una planta' },
    title: { pt: 'Luz natural, foco longo.', en: 'Natural light, long focus.', es: 'Luz natural, foco largo.' },
    text: {
      pt: 'Os blocos mais profundos do dia acontecem aqui: notificações em silêncio e uma decisão de cada vez.',
      en: 'The deepest blocks of the day happen here: notifications muted and one decision at a time.',
      es: 'Los bloques más profundos del día pasan aquí: notificaciones en silencio y una decisión a la vez.',
    },
  },
  {
    time: '12:30',
    image: img('rapaz-cortando-verduras-cozinha-apartamento'),
    alt: { pt: 'Rapaz cortando legumes na cozinha', en: 'Young man chopping vegetables in the kitchen', es: 'Joven cortando verduras en la cocina' },
    title: { pt: 'Cozinhar para desligar.', en: 'Cooking to switch off.', es: 'Cocinar para desconectar.' },
    text: {
      pt: 'Cortar, temperar, esperar. Cozinhar é o jeito mais rápido de tirar a cabeça da tela — e muitas ideias aparecem aqui.',
      en: 'Chop, season, wait. Cooking is the fastest way to get my head off the screen — and plenty of ideas show up here.',
      es: 'Cortar, sazonar, esperar. Cocinar es la forma más rápida de sacar la cabeza de la pantalla — y muchas ideas aparecen aquí.',
    },
  },
  {
    time: '15:00',
    image: img('costela-de-adao-vaso-bege-janela'),
    alt: { pt: 'Costela-de-adão num vaso bege perto da janela', en: 'Monstera in a beige pot by the window', es: 'Costilla de Adán en una maceta beige junto a la ventana' },
    title: { pt: 'Cuidar do que cresce devagar.', en: 'Tending what grows slowly.', es: 'Cuidar lo que crece despacio.' },
    text: {
      pt: 'Plantas lembram que nem tudo responde a sprint. Algumas coisas só precisam de luz, constância e paciência.',
      en: 'Plants are a reminder that not everything answers to a sprint. Some things just need light, consistency and patience.',
      es: 'Las plantas recuerdan que no todo responde a un sprint. Algunas cosas solo necesitan luz, constancia y paciencia.',
    },
  },
  {
    time: '18:00',
    image: img('dois-meninos-brincando-sala-apartamento'),
    alt: { pt: 'Duas crianças montando blocos na sala', en: 'Two children building blocks in the living room', es: 'Dos niños armando bloques en la sala' },
    title: { pt: 'O melhor intervalo do dia.', en: 'The best break of the day.', es: 'El mejor intervalo del día.' },
    text: {
      pt: 'Blocos no tapete, torres que caem e recomeçam. Ninguém prototipa tão rápido quanto uma criança.',
      en: 'Blocks on the rug, towers that fall and start again. Nobody prototypes as fast as a child.',
      es: 'Bloques en la alfombra, torres que caen y vuelven a empezar. Nadie prototipa tan rápido como un niño.',
    },
  },
  {
    time: '20:30',
    image: img('pizza-napolitana-na-mesa-estilo-flat'),
    alt: { pt: 'Pizza napolitana sobre a mesa', en: 'Neapolitan pizza on the table', es: 'Pizza napolitana sobre la mesa' },
    title: { pt: 'Pizza napolitana, sem pressa.', en: 'Neapolitan pizza, no rush.', es: 'Pizza napolitana, sin prisa.' },
    text: {
      pt: 'Massa de longa fermentação, poucos ingredientes e bem escolhidos. No fundo, é o mesmo princípio de um bom produto.',
      en: 'Long-fermented dough, few and well-chosen ingredients. Deep down, the same principle as a good product.',
      es: 'Masa de larga fermentación, pocos ingredientes y bien elegidos. En el fondo, el mismo principio de un buen producto.',
    },
  },
  {
    time: 'Sáb',
    image: img('rapaz-cataratas-iguacu-sueter-preto-gorro-verde'),
    alt: { pt: 'Rapaz de gorro verde diante das Cataratas do Iguaçu', en: 'Young man in a green beanie at Iguazu Falls', es: 'Joven con gorro verde frente a las Cataratas del Iguazú' },
    title: { pt: 'As Cataratas, aqui do lado.', en: 'The Falls, right next door.', es: 'Las Cataratas, aquí al lado.' },
    text: {
      pt: 'Morar no Paraná tem disso: no fim de semana, uma das maravilhas do mundo fica a poucos minutos. Bom lembrete de escala.',
      en: 'Living in Paraná has this: on weekends, one of the wonders of the world is minutes away. A good reminder of scale.',
      es: 'Vivir en Paraná tiene esto: el fin de semana, una de las maravillas del mundo queda a pocos minutos. Buen recordatorio de escala.',
    },
  },
];
