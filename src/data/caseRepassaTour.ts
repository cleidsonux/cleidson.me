import type { TourShot } from '../site/PhoneTour';

/* Roteiro da apresentação do formulário: telas reais, com dados fictícios, em public/media/Repassa/tour. */

const t = (name: string) => `/media/Repassa/tour/${name}.jpg`;

export const repassaTour: TourShot[] = [
  { step: 0, screen: 0, src: t('01-boas-vindas'), enter: 'push', cam: [0.5, 0.5, 1], ms: 2600 },
  { step: 0, screen: 1, src: t('02-comissao'), enter: 'scroll', by: 0.562, cam: [0.5, 0.76, 1.6], ms: 3600 },
  { step: 0, screen: 2, src: t('03-criterios'), enter: 'scroll', by: 0.687, cam: [0.5, 0.74, 1.5], tap: [0.5, 0.938], ms: 3600 },

  { step: 1, screen: 0, src: t('04-email-vazio'), enter: 'push', cam: [0.5, 0.46, 1.5], tap: [0.4, 0.465], ms: 2500 },
  { step: 1, screen: 0, src: t('05-email'), enter: 'state', cam: [0.5, 0.46, 1.5], tap: [0.5, 0.636], ms: 2000 },
  { step: 1, screen: 2, src: t('06-historico'), enter: 'push', cam: [0.5, 0.62, 1.35], tap: [0.5, 0.917], ms: 3800 },
  { step: 1, screen: 1, src: t('07-dados-vazio'), enter: 'push', cam: [0.5, 0.58, 1.3], tap: [0.5, 0.3], ms: 2200 },
  { step: 1, screen: 1, src: t('08-dados'), enter: 'state', cam: [0.5, 0.58, 1.3], tap: [0.5, 0.904], ms: 2600 },

  { step: 2, screen: 0, src: t('09-pecas-vazio'), enter: 'push', cam: [0.5, 0.5, 1.35], tap: [0.3, 0.52], ms: 2100 },
  { step: 2, screen: 0, src: t('10-pecas'), enter: 'state', cam: [0.5, 0.5, 1.35], ms: 1300 },
  { step: 2, screen: 0, src: t('11-marcas-vazio'), enter: 'scroll', by: 0.538, cam: [0.5, 0.42, 1.75], tap: [0.45, 0.376], ms: 2500 },
  { step: 2, screen: 0, src: t('12-shein'), enter: 'state', cam: [0.5, 0.41, 1.9], ms: 3400 },
  { step: 2, screen: 1, src: t('11-marcas-vazio'), enter: 'state', cam: [0.5, 0.45, 1.6], tap: [0.793, 0.473], ms: 1800 },
  { step: 2, screen: 1, src: t('13-lista'), enter: 'state', cam: [0.5, 0.5, 1.12], tap: [0.5, 0.852], ms: 3400 },
  { step: 2, screen: 2, src: t('14-marcas'), enter: 'state', cam: [0.5, 0.5, 1.45], ms: 2400 },
  { step: 2, screen: 2, src: t('15-estado'), enter: 'scroll', by: 0.642, cam: [0.5, 0.55, 1.35], ms: 2700 },
  { step: 2, screen: 2, src: t('16-observacoes'), enter: 'scroll', by: 0.577, cam: [0.5, 0.7, 1.35], tap: [0.5, 0.916], ms: 2500 },

  { step: 3, screen: 0, src: t('17-confirmacao'), enter: 'push', cam: [0.5, 0.42, 1.6], ms: 3800 },
  { step: 3, screen: 1, src: t('18-resumo'), enter: 'scroll', by: 0.4775, cam: [0.5, 0.36, 1.6], tap: [0.377, 0.331], ms: 2500 },
  { step: 3, screen: 1, src: t('18b-nota'), enter: 'state', cam: [0.5, 0.4, 1.6], ms: 2800 },
  { step: 3, screen: 2, src: t('19-proximos'), enter: 'scroll', by: 0.987, cam: [0.5, 0.5, 1], ms: 4000 },
];
