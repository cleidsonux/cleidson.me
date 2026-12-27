import { useEffect, useReducer, useRef, useState, useSyncExternalStore } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Pause, Play } from '@phosphor-icons/react';
import { PhoneFrame, PhoneStatus } from './Mockups';

/*
 * Apresentação animada de um fluxo num só iPhone: troca as telas, aproxima a câmera e mostra o toque.
 * Posições (`cam`, `tap`) são frações da tela capturada, de 0 a 1. Estilos em site.css, .tour-*.
 */

export type TourShot = {
  src: string;
  /** Etapa e legenda (índices em `steps`). */
  step: number;
  screen: number;
  /** Como a tela entra: página nova, rolagem da mesma página ou só uma mudança de estado. */
  enter: 'push' | 'scroll' | 'state';
  /** Na rolagem: quanto a página andou, em alturas de tela. */
  by?: number;
  cam: [x: number, y: number, scale: number];
  tap?: [x: number, y: number];
  ms: number;
};

export type TourStep = { step: string; title: string; text: string; screens: { label: string; caption: string }[] };

type State = { i: number; prev: number; jump: boolean; phase: 'look' | 'move' | 'press' };
type Action = { to: number; jump?: boolean } | { phase: State['phase'] };

const reducer = (s: State, a: Action): State =>
  'phase' in a ? { ...s, phase: a.phase } : { i: a.to, prev: s.i, jump: !!a.jump, phase: 'look' };

const CAMERA = [0.65, 0, 0.2, 1] as const;
const IOS = [0.32, 0.72, 0, 1] as const;

const wide = typeof window === 'undefined' ? null : window.matchMedia('(min-width: 640px)');
const onWide = (cb: () => void) => {
  wide?.addEventListener('change', cb);
  return () => wide?.removeEventListener('change', cb);
};

/** Desloca o aparelho para o ponto da tela ficar no centro do palco. O aparelho mede 100 x 191,8 (ver .mk-phone-body). */
function camera([x, y, scale]: TourShot['cam'], max: number) {
  const s = Math.min(scale, max);
  if (s === 1) return { x: '0%', y: '0%', scale: 1 };
  const px = (3.2 + 93.6 * x) / 100;
  const py = (17.7 + 170.9 * y) / 191.8;
  return { x: `${(0.5 - px) * s * 100}%`, y: `${(0.5 - py) * s * 100}%`, scale: s };
}

export function PhoneTour({ shots, steps, labels }: { shots: TourShot[]; steps: TourStep[]; labels: { play: string; pause: string } }) {
  const root = useRef<HTMLDivElement>(null);
  const near = useInView(root, { margin: '600px', once: true });
  const inView = useInView(root, { amount: 0.35 });
  const still = !!useReducedMotion();
  const isWide = useSyncExternalStore(onWide, () => !!wide?.matches, () => true);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [{ i, prev, jump, phase }, go] = useReducer(reducer, { i: 0, prev: 0, jump: true, phase: 'look' });

  const playing = choice ?? !still;
  const running = playing && inView;
  const shot = shots[i];
  const step = steps[shot.step];
  const screen = step.screens[shot.screen];

  // as telas são baixadas quando a seção chega perto, para nenhuma troca piscar
  useEffect(() => {
    if (!near) return;
    for (const src of new Set(shots.map((s) => s.src))) new Image().src = src;
  }, [near, shots]);

  useEffect(() => {
    if (!running) return;
    const timers = [setTimeout(() => go({ to: (i + 1) % shots.length, jump: i + 1 === shots.length }), shot.ms)];
    if (shot.tap && !still) {
      timers.push(setTimeout(() => go({ phase: 'move' }), shot.ms - 1050), setTimeout(() => go({ phase: 'press' }), shot.ms - 330));
    }
    return () => timers.forEach(clearTimeout);
  }, [running, i, shot, shots.length, still]);

  const enter = jump || still ? 'state' : shot.enter;
  const by = shot.by ?? 0;
  const ofStep = shots.filter((s) => s.step === shot.step);
  const at = ofStep.indexOf(shot);

  return (
    <div ref={root} className="tour">
      <ol className="tour-steps">
        {steps.map((st, k) => {
          const active = k === shot.step;
          const from = active ? at / ofStep.length : k < shot.step ? 1 : 0;
          const to = active && running ? (at + 1) / ofStep.length : from;
          return (
            <li key={st.title}>
              <button type="button" aria-current={active ? 'step' : undefined} onClick={() => go({ to: shots.findIndex((s) => s.step === k), jump: true })}>
                <span aria-hidden className="tour-bar">
                  <motion.i key={active ? i : 'fora'} initial={{ scaleX: from }} animate={{ scaleX: to }} transition={{ duration: active && running ? shot.ms / 1000 : 0, ease: 'linear' }} />
                </span>
                <span className="tour-num pr-pixel">{st.step}</span>
                <span className="tour-name">{st.title}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="tour-stage" role="img" aria-label={`${step.title}. ${screen.label}: ${screen.caption}`}>
        <motion.div className="tour-phone" initial={false} animate={camera(shot.cam, still ? 1 : isWide ? 2 : 1.28)} transition={{ duration: still ? 0 : 1.1, ease: CAMERA }}>
          <PhoneFrame>
            <PhoneStatus />
            <div className="tour-view">
              {enter === 'scroll' ? (
                <div key={i} className="tour-layer">
                  <div className="tour-body">
                    <motion.img src={shots[prev].src} alt="" initial={{ y: '0%' }} animate={{ y: `${-by * 100}%` }} transition={{ duration: 0.95, ease: CAMERA }} />
                    <motion.img src={shot.src} alt="" initial={{ y: `${by * 100}%` }} animate={{ y: '0%' }} transition={{ duration: 0.95, ease: CAMERA }} />
                  </div>
                  <img className="tour-head" src={shot.src} alt="" />
                </div>
              ) : (
                <div key={i} className="tour-layer">
                  <motion.img src={shots[prev].src} alt="" initial={{ x: '0%' }} animate={{ x: enter === 'push' ? '-28%' : '0%' }} transition={{ duration: 0.55, ease: IOS }} />
                  <motion.img
                    src={shot.src}
                    alt=""
                    initial={enter === 'push' ? { x: '100%' } : { opacity: 0 }}
                    animate={enter === 'push' ? { x: '0%' } : { opacity: 1 }}
                    transition={enter === 'push' ? { duration: 0.55, ease: IOS } : { duration: still ? 0 : 0.18, ease: 'easeOut' }}
                  />
                </div>
              )}

              {shot.tap && phase !== 'look' && (
                <motion.span
                  key={`toque-${i}`}
                  className="tour-touch"
                  initial={{ left: `${shot.tap[0] * 100 + 22}%`, top: `${shot.tap[1] * 100 + 9}%`, opacity: 0, scale: 1.15 }}
                  animate={{ left: `${shot.tap[0] * 100}%`, top: `${shot.tap[1] * 100}%`, opacity: 1, scale: phase === 'press' ? 0.72 : 1 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], opacity: { duration: 0.2 }, scale: { duration: 0.16, ease: 'easeOut' } }}
                />
              )}
            </div>
          </PhoneFrame>
        </motion.div>
      </div>

      <div className="tour-foot">
        <div className="tour-captions">
          {steps.map((st, a) =>
            st.screens.map((sc, b) => (
              <p key={sc.label} aria-hidden={a !== shot.step || b !== shot.screen} data-on={a === shot.step && b === shot.screen}>
                <strong>{sc.label}</strong>
                <span>{sc.caption}</span>
              </p>
            )),
          )}
        </div>
        <button
          type="button"
          className="tour-play"
          onClick={() => {
            setChoice(!playing);
            go({ phase: 'look' });
          }}
        >
          {playing ? <Pause weight="fill" aria-hidden /> : <Play weight="fill" aria-hidden />}
          {playing ? labels.pause : labels.play}
        </button>
      </div>

      <div className="tour-texts">
        {steps.map((st, k) => (
          <p key={st.title} aria-hidden={k !== shot.step} data-on={k === shot.step}>{st.text}</p>
        ))}
      </div>
    </div>
  );
}
