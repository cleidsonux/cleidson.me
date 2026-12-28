import { useCallback, useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { Play } from '@phosphor-icons/react';
import { L } from '../../i18n/lang';

/*
 * Filme pequeno e mudo da hero: cenas reais do dia a dia (praia, rua, trabalho, Cataratas, terra).
 * Fontes e licenças em .reanimate/proposta/filme-hero/FONTES.md; o crédito da praia e das Cataratas fica no fim do Laboratório.
 * Em preto e branco; a cor aparece com o mouse em cima. Sem controles na tela: clicar pausa ou continua, e no
 * celular, que não tem mouse, o toque liga e desliga a cor.
 * O celular pode recusar o play automático (iPhone com pouca energia, economia de dados). Aí o primeiro toque em
 * qualquer lugar da página dá play, e até lá um botão aparece em cima do filme. Com movimento reduzido, só o botão dá play.
 */

export function HeroFilm() {
  const still = !!useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const seen = useInView(box, { amount: 0.2 });
  const [choice, setChoice] = useState<boolean | null>(null);
  const [refused, setRefused] = useState(false);
  const [color, setColor] = useState(false);
  const playing = choice ?? !still;

  const start = useCallback(() => {
    video.current?.play().then(
      () => setRefused(false),
      (e: DOMException) => { if (e.name === 'NotAllowedError') setRefused(true); },
    );
  }, []);

  useEffect(() => {
    if (!playing || !seen) {
      video.current?.pause();
      return;
    }
    start();
    // tenta de novo no primeiro toque e quando a pessoa volta para a aba
    const retry = (e: Event) => {
      if (video.current?.paused && !document.hidden && !box.current?.contains(e.target as Node)) start();
    };
    const events = ['touchend', 'click', 'visibilitychange'];
    events.forEach((name) => document.addEventListener(name, retry));
    return () => events.forEach((name) => document.removeEventListener(name, retry));
  }, [playing, seen, start]);

  return (
    <div ref={box} className="pr-film" data-in="foto" data-color={color}>
      <video
        ref={video}
        src="/media/proposta/cenas-2.mp4"
        poster="/media/proposta/cenas-2.jpg"
        width={640}
        height={640}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={L(
          'Cenas do dia a dia: ondas chegando na praia, gente andando na rua, café servido ao lado do celular, as Cataratas do Iguaçu, mãos fechando uma caixa, escrevendo e plantando na terra.',
          'Everyday scenes: waves reaching the beach, people walking down the street, coffee served next to a phone, Iguazu Falls, hands closing a box, writing and planting in the soil.',
        )}
        onClick={() => {
          const touch = matchMedia('(hover: none)').matches;
          if (touch) setColor((v) => !v);
          if (!touch || still) setChoice(!playing);
        }}
      />
      {(refused || (still && choice === null)) && (
        <button
          type="button"
          className="pr-film-play"
          aria-label={L('Dar play no vídeo', 'Play the video')}
          onClick={() => { setChoice(true); start(); }}
        >
          <span><Play size={20} weight="fill" aria-hidden /></span>
        </button>
      )}
    </div>
  );
}
