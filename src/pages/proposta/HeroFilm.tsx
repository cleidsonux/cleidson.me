import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { L } from '../../i18n/lang';

/*
 * Filme pequeno e mudo da hero: cenas reais do dia a dia (praia, rua, trabalho, Cataratas, terra).
 * Fontes e licenças em .reanimate/proposta/filme-hero/FONTES.md; o crédito da praia e das Cataratas fica no fim do Laboratório.
 * Em preto e branco; a cor aparece com o mouse em cima. Sem controles na tela: clicar pausa ou continua, e no
 * celular, que não tem mouse, o toque liga e desliga a cor. Com movimento reduzido, começa parado e o toque dá play.
 */

export function HeroFilm() {
  const still = !!useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const seen = useInView(video, { amount: 0.2 });
  const [choice, setChoice] = useState<boolean | null>(null);
  const [color, setColor] = useState(false);
  const playing = choice ?? !still;

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (playing && seen) v.play().catch(() => {});
    else v.pause();
  }, [playing, seen]);

  return (
    <video
      ref={video}
      className="pr-film"
      data-in="foto"
      data-color={color}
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
  );
}
