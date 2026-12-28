import { useCallback, useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { L } from '../../i18n/lang';

/*
 * Filme pequeno e mudo da hero: cenas reais do dia a dia (praia, rua, trabalho, Cataratas, terra).
 * Fontes e licenças em .reanimate/proposta/filme-hero/FONTES.md; o crédito da praia e das Cataratas fica no fim do Laboratório.
 * Em preto e branco; a cor aparece com o mouse em cima. Sem controles na tela: clicar pausa ou continua, e no
 * celular, que não tem mouse, o toque liga e desliga a cor.
 * O celular pode recusar o play automático (iPhone com pouca energia, economia de dados). Aí o mesmo filme roda em
 * quadros desenhados na tela (Frames), sem botão. Com movimento reduzido fica a imagem parada, e tocar nela dá play.
 * Ao trocar o vídeo, refaça os quadros com .reanimate/proposta/filme-hero/quadros.ts.
 */

const FPS = 12;

/** Os quadros vêm em WebP, um atrás do outro no mesmo arquivo; o começo de cada um diz o tamanho dele. */
async function readFrames(signal: AbortSignal, add: (frame: Blob) => void) {
  const res = await fetch('/media/proposta/cenas-2-quadros.bin', { signal });
  if (!res.ok || !res.body) return;
  const reader = res.body.getReader();
  let rest = new Uint8Array(0);
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return;
    const all = new Uint8Array(rest.length + value.length);
    all.set(rest);
    all.set(value, rest.length);
    rest = all;
    while (rest.length >= 8) {
      const size = new DataView(rest.buffer, rest.byteOffset).getUint32(4, true) + 8;
      if (rest.length < size) break;
      add(new Blob([rest.slice(0, size)], { type: 'image/webp' }));
      rest = rest.subarray(size);
    }
  }
}

/** O filme sem <video>: começa assim que o primeiro quadro chega e segue enquanto o resto carrega. */
function Frames({ run }: { run: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const film = useRef({ frames: [] as Blob[], whole: false, at: 0 });

  useEffect(() => {
    const stop = new AbortController();
    const now = { frames: [] as Blob[], whole: false, at: 0 };
    film.current = now;
    readFrames(stop.signal, (f) => now.frames.push(f)).then(
      () => { now.whole = true; },
      () => { /* sem conexão, fica a imagem parada */ },
    );
    return () => stop.abort();
  }, []);

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!run || !ctx) return;
    const step = 1000 / FPS;
    let raf = 0;
    let last = 0;
    let busy = false;
    let off = false;
    const tick = (time: number) => {
      raf = requestAnimationFrame(tick);
      const f = film.current;
      if (busy || time - last < step) return;
      if (f.whole && f.at >= f.frames.length) f.at = 0;
      const frame = f.frames[f.at];
      if (!frame) return;
      last = time - ((time - last) % step);
      busy = true;
      createImageBitmap(frame).then(
        (img) => {
          if (!off) ctx.drawImage(img, 0, 0);
          img.close();
          f.at += 1;
          busy = false;
        },
        () => { f.at += 1; busy = false; },
      );
    };
    raf = requestAnimationFrame(tick);
    return () => {
      off = true;
      cancelAnimationFrame(raf);
    };
  }, [run]);

  return <canvas ref={canvas} width={480} height={480} aria-hidden />;
}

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
    video.current?.play().catch((e: DOMException) => { if (e.name === 'NotAllowedError') setRefused(true); });
  }, []);

  useEffect(() => {
    if (refused) return;
    if (!playing || !seen) {
      video.current?.pause();
      return;
    }
    start();
    // quem volta para a aba encontra o filme rodando
    const back = () => { if (!document.hidden && video.current?.paused) start(); };
    document.addEventListener('visibilitychange', back);
    return () => document.removeEventListener('visibilitychange', back);
  }, [playing, seen, refused, start]);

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
      {refused && <Frames run={playing && seen} />}
    </div>
  );
}
