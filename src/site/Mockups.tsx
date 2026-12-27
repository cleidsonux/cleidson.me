import type { ReactNode } from 'react';
import { CellSignalFull, CellSignalSlash, WifiHigh, BatteryFull } from '@phosphor-icons/react';

/* Molduras padrão para as telas dos cases: iPhone e janela de navegador (estilos em site.css, .mk-*). */

/** Corpo do aparelho, com qualquer conteúdo dentro. As medidas são proporcionais à largura. */
export function PhoneFrame({ children, android }: { children: ReactNode; android?: boolean }) {
  return (
    <div className={`mk-phone ${android ? 'mk-android' : ''}`}>
      <div className="mk-phone-body">
        <span aria-hidden className="mk-key" style={{ left: '-1.1cqw', top: '21%', height: '5%' }} />
        <span aria-hidden className="mk-key" style={{ left: '-1.1cqw', top: '29%', height: '9%' }} />
        <span aria-hidden className="mk-key" style={{ left: '-1.1cqw', top: '40%', height: '9%' }} />
        <span aria-hidden className="mk-key" style={{ right: '-1.1cqw', top: '31%', height: '13%' }} />
        <div className="mk-screen">{children}</div>
      </div>
    </div>
  );
}

/** Barra de status do iPhone, desenhada em cima da captura. `off` tira o sinal e o Wi-Fi. */
export function PhoneStatus({ off }: { off?: boolean }) {
  return (
    <div aria-hidden className="mk-status">
      <span>9:41</span>
      <span className="mk-island" />
      <span className="mk-status-icons">
        {off ? <CellSignalSlash weight="fill" /> : <><CellSignalFull weight="fill" /> <WifiHigh weight="bold" /></>} <BatteryFull weight="fill" />
      </span>
    </div>
  );
}

/**
 * Tela dentro de um celular. `status` desenha a barra do iPhone em cima da captura; sem ele a captura
 * ocupa a tela toda (para as que já trazem a própria barra). `android` usa cantos menores. `ratio` corta capturas de página longa.
 */
export function PhoneMockup({ src, alt, status, android, ratio }: { src: string; alt: string; status?: boolean; android?: boolean; ratio?: string }) {
  return (
    <PhoneFrame android={android}>
      {status && <PhoneStatus />}
      <img src={src} alt={alt} loading="lazy" style={{ aspectRatio: ratio }} />
    </PhoneFrame>
  );
}

/** Tela de desktop dentro de uma janela. */
export function WindowMockup({ src, alt, title, ratio, position }: { src: string; alt: string; title: string; ratio?: string; position?: string }) {
  return (
    <div className="mk-window">
      <div aria-hidden className="mk-bar">
        <span className="mk-dots"><i /><i /><i /></span>
        <span className="mk-title">{title}</span>
      </div>
      <img src={src} alt={alt} loading="lazy" style={{ aspectRatio: ratio, objectPosition: position }} />
    </div>
  );
}
