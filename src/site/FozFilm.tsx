import { useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Pause, Play, WifiSlash } from '@phosphor-icons/react';
import { PhoneFrame, PhoneStatus } from './Mockups';

/*
 * Filme do Fozguide: um palco só, onde o mapa, as ilustrações dos lugares, o celular e os carimbos
 * mudam de posição a cada cena. Telas, ilustrações e carimbos são os do próprio produto.
 * Posições são frações do palco (0 a 1); tamanhos são frações da altura do palco. Estilos em site.css, .film-*.
 */

const M = '/media/fozguide/filme/';

export type FilmText = { play: string; pause: string; chapters: string[]; scenes: { label: string; caption: string }[]; places: [string, string, string] };

type Scene = { chapter: number; ms: number; tap?: [number, number] };

const SCENES: Scene[] = [
  { chapter: 0, ms: 5200 }, // 0 mapa
  { chapter: 0, ms: 4000, tap: [0.5, 0.735] }, // 1 pergunta
  { chapter: 0, ms: 5200, tap: [0.27, 0.66] }, // 2 home
  { chapter: 1, ms: 4600 }, // 3 lugar
  { chapter: 1, ms: 4200 }, // 4 como chegar
  { chapter: 1, ms: 5200 }, // 5 roteiro
  { chapter: 2, ms: 4600 }, // 6 sem sinal
  { chapter: 2, ms: 4800 }, // 7 idiomas
  { chapter: 3, ms: 3200, tap: [0.26, 0.48] }, // 8 passaporte
  { chapter: 3, ms: 5000 }, // 9 carimbada
  { chapter: 3, ms: 4800 }, // 10 fim
];

/** Tela de cada cena; `bar` é a cor atrás da barra de status e `end`, a gaveta que sobe no meio da cena. */
const SCREENS: { src: string; bar: string; end?: string }[] = [
  { src: 'pergunta', bar: '#959391' },
  { src: 'pergunta', bar: '#959391' },
  { src: 'home', bar: '#f8f4f0', end: 'home-2' },
  { src: 'lugar', bar: '#f4f4f4' },
  { src: 'lugar-2', bar: '#f4f4f4' },
  { src: 'roteiro', bar: '#ffffff' },
  { src: 'offline', bar: '#141414' },
  { src: 'lugar', bar: '#f4f4f4' },
  { src: 'passaporte', bar: '#ece0bd' },
  { src: 'passaporte-2', bar: '#ece0bd' },
  { src: 'passaporte-2', bar: '#ece0bd' },
];

type Pose = { x: number; y: number; s: number; o: number; r?: number };
const p = (x: number, y: number, s: number, o = 1, r = 0): Pose => ({ x, y, s, o, r });

/** Celular: `s` é a altura do aparelho em alturas do palco. */
function phonePose(i: number, narrow: boolean): Pose {
  if (narrow) {
    return [
      p(0.5, 1.6, 0.86, 1), p(0.5, 0.52, 0.9), p(0.5, 0.52, 0.9), p(0.36, 0.62, 0.86, 1, -3), p(0.5, 0.42, 1.36),
      p(0.27, 0.56, 0.86, 1, -3), p(0.5, 0.56, 0.9), p(0.5, 0.53, 0.66), p(0.5, 0.52, 0.9), p(0.34, 0.57, 0.86, 1, -3), p(0.34, 1.6, 0.86, 1, -3),
    ][i];
  }
  return [
    p(0.6, 1.62, 0.9, 1), p(0.6, 0.52, 0.92), p(0.6, 0.52, 0.92), p(0.5, 0.54, 0.92, 1, -4), p(0.68, 0.42, 1.62),
    p(0.5, 0.53, 0.92, 1, -3), p(0.62, 0.52, 0.92), p(0.655, 0.52, 0.8), p(0.6, 0.52, 0.92), p(0.52, 0.53, 0.92, 1, -4), p(0.52, 1.62, 0.92, 1, -4),
  ][i];
}

type Place = { id: string; map: [number, number]; mapM: [number, number]; size: number };

/** `map` é a posição real de cada lugar nas imagens mapa.webp e mapa-m.webp. */
const PLACES: Place[] = [
  { id: 'itaipu-binacional', map: [0.563, 0.174], mapM: [0.35, 0.156], size: 0.2 },
  { id: 'ponte-amizade', map: [0.538, 0.366], mapM: [0.292, 0.323], size: 0.19 },
  { id: 'cataratas-py', map: [0.488, 0.527], mapM: [0.172, 0.464], size: 0.18 },
  { id: 'tres-fronteiras', map: [0.556, 0.613], mapM: [0.335, 0.539], size: 0.2 },
  { id: 'cataratas-ar', map: [0.767, 0.9], mapM: [0.837, 0.79], size: 0.22 },
  { id: 'parque-aves', map: [0.724, 0.688], mapM: [0.733, 0.605], size: 0.2 },
  { id: 'cataratas', map: [0.729, 0.689], mapM: [0.746, 0.606], size: 0.25 },
];

const ROUTE = ['cataratas', 'parque-aves', 'tres-fronteiras'];
const ROUTE_AT = { wide: [[0.75, 0.22], [0.91, 0.5], [0.76, 0.79]], narrow: [[0.76, 0.17], [0.8, 0.49], [0.76, 0.82]] };

function placePose(pl: Place, k: number, i: number, narrow: boolean, mounted: boolean): Pose {
  const size = pl.size * (narrow ? 0.72 : 1);
  const [mx, my] = narrow ? pl.mapM : pl.map;
  // a base da ilustração, e não o centro, fica em cima do ponto do mapa
  const onMap = p(mx, my - size * 0.22, size);
  if (i === 0) {
    if (pl.id === 'parque-aves') return { ...onMap, o: 0 };
    return mounted ? onMap : { ...onMap, y: onMap.y - 0.35, o: 0 };
  }
  const ph = phonePose(i, narrow);
  if (i === 5 && ROUTE.includes(pl.id)) {
    const [x, y] = ROUTE_AT[narrow ? 'narrow' : 'wide'][ROUTE.indexOf(pl.id)];
    return p(x, y, narrow ? 0.2 : 0.3);
  }
  if (pl.id === 'cataratas') {
    if (i === 3) return narrow ? p(0.72, 0.24, 0.38) : p(0.81, 0.46, 0.62);
    if (i < 3) return p(ph.x, ph.y + 0.36, 0.1, 0);
  }
  if (i === 10) {
    // no fim, todos voltam em fila, do menor para o maior no centro
    const slot = [1, 5, 0, 4, 6, 2, 3][k];
    const mid = Math.abs(slot - 3);
    return narrow ? p(0.5 + (slot - 3) * 0.145, 0.68 + mid * 0.012, 0.19 - mid * 0.018) : p(0.5 + (slot - 3) * 0.128, 0.71 + mid * 0.012, 0.3 - mid * 0.035);
  }
  return p(ph.x, Math.min(ph.y, 0.6), 0.06, 0);
}

const STAMPS = ['1-cataratas', '1-aves', '1-marco', '1-ponte', '1-itaipu', '1-templo', '4-triplice-jornada'];
const STAMP_AT: { wide: Pose[]; narrow: Pose[] } = {
  wide: [p(0.8, 0.5, 0.52, 1, -9), p(0.7, 0.17, 0.2, 1, 8), p(0.86, 0.13, 0.17, 1, -12), p(0.95, 0.31, 0.19, 1, 10), p(0.95, 0.72, 0.2, 1, -6), p(0.7, 0.85, 0.2, 1, 12), p(0.84, 0.88, 0.18, 1, -4)],
  narrow: [p(0.76, 0.42, 0.31, 1, -9), p(0.68, 0.12, 0.15, 1, 8), p(0.88, 0.2, 0.13, 1, -12), p(0.9, 0.62, 0.13, 1, 10), p(0.7, 0.66, 0.14, 1, -6), p(0.86, 0.79, 0.15, 1, 12), p(0.68, 0.87, 0.13, 1, -4)],
};

const CAMERA = [0.65, 0, 0.2, 1] as const;
const OUT = [0.16, 1, 0.3, 1] as const;
const IOS = [0.32, 0.72, 0, 1] as const;

type State = { i: number; prev: number; phase: 'look' | 'move' | 'press' };
type Action = { to: number } | { phase: State['phase'] };
const reducer = (s: State, a: Action): State => ('phase' in a ? { ...s, phase: a.phase } : { i: a.to, prev: s.i, phase: 'look' });

const Screen = ({ i, off }: { i: number; off?: boolean }) => (
  <div style={{ background: SCREENS[i].bar, color: off ? '#fff' : undefined }}>
    <PhoneStatus off={off} />
  </div>
);

export function FozFilm({ text }: { text: FilmText }) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const near = useInView(root, { margin: '600px', once: true });
  const inView = useInView(root, { amount: 0.3 });
  const seen = useInView(stage, { amount: 0.3, once: true });
  const still = !!useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const [{ i, prev, phase }, go] = useReducer(reducer, { i: 0, prev: 0, phase: 'look' });
  const [{ w, h }, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const narrow = w < 720;
  const playing = choice ?? !still;
  const running = playing && inView;
  const scene = SCENES[i];

  useEffect(() => {
    if (!near) return;
    for (const s of SCREENS) for (const n of [s.src, s.end]) if (n) new Image().src = `${M}${n}.webp`;
  }, [near]);

  useEffect(() => {
    if (!running) return;
    const timers = [setTimeout(() => go({ to: (i + 1) % SCENES.length }), scene.ms)];
    if (scene.tap && !still) timers.push(setTimeout(() => go({ phase: 'move' }), scene.ms - 1100), setTimeout(() => go({ phase: 'press' }), scene.ms - 330));
    return () => timers.forEach(clearTimeout);
  }, [running, i, scene, still]);

  const d = (s: number) => (still ? 0 : s);
  /** Converte a pose para transform; `base` é o tamanho, em px, com que o elemento foi desenhado. */
  const at = (q: Pose, base: number) => ({ x: q.x * w, y: q.y * h, scale: base ? (q.s * h) / base : 1, opacity: q.o, rotate: q.r ?? 0 });

  const phone = phonePose(i, narrow);
  const phoneH = h * 0.92;
  const pieceBase = h * 0.6;
  const dark = i === 6;
  const tight = narrow ? 0.33 : 0.232;
  const [r1, r2, r3] = ROUTE_AT[narrow ? 'narrow' : 'wide'].map(([x, y]) => [x * w, (y + 0.07) * h]);
  const mode = i === 3 || i === 5 || i === 8 ? 'push' : i === 4 ? 'scroll' : 'state';
  const line = text.scenes[i];

  return (
    <div ref={root} className="film" data-dark={dark} data-running={running}>
      <div ref={stage} className="film-stage" role="img" aria-label={`${line.label}. ${line.caption}`}>
        {h > 0 && (
          <>
            <motion.div
              className="film-map"
              initial={false}
              animate={i === 0 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: d(i === 0 ? 1.4 : 0.8), ease: i === 0 ? OUT : CAMERA }}
              style={{ backgroundImage: `url(${M}${narrow ? 'mapa-m' : 'mapa'}.webp)`, transformOrigin: '60% 55%' }}
            />
            <motion.div className="film-night" initial={false} animate={{ opacity: dark ? 1 : 0 }} transition={{ duration: d(0.6), ease: 'easeOut' }} />

            <svg className="film-route" viewBox={`0 0 ${w} ${h}`} aria-hidden>
              <motion.path
                d={`M${r1} C${r1[0] + w * 0.12},${r1[1]} ${r2[0]},${r2[1] - h * 0.18} ${r2} S${r3[0] + w * 0.1},${r3[1]} ${r3}`}
                initial={false}
                animate={{ pathLength: i === 5 ? 1 : 0, opacity: i === 5 ? 1 : 0 }}
                transition={{ pathLength: { duration: d(i === 5 ? 1.9 : 0), delay: d(i === 5 ? 0.9 : 0), ease: CAMERA }, opacity: { duration: d(0.25), delay: d(i === 5 ? 0.9 : 0) } }}
              />
            </svg>

            {/* três idiomas: o mesmo lugar em outros dois aparelhos, atrás do principal */}
            {(['es', 'en'] as const).map((l, k) => {
              const side = k ? 1 : -1;
              const q = i === 7 ? p(phone.x + side * tight, 0.55, narrow ? 0.56 : 0.7, 1, side * 4) : p(phone.x, 0.55, 0.6, 0);
              return (
                <motion.div key={l} className="film-item film-phone" style={{ width: phoneH / 1.918 }} initial={false} animate={at(q, phoneH)} transition={{ duration: d(i === 7 ? 0.95 : 0.35), delay: d(i === 7 ? 0.25 + k * 0.1 : 0), ease: OUT }}>
                  <div className="film-mid">
                    <PhoneFrame>
                      <Screen i={3} />
                      <div className="tour-view"><img src={`${M}lugar-${l}.webp`} alt="" /></div>
                    </PhoneFrame>
                  </div>
                </motion.div>
              );
            })}

            <motion.div className="film-item film-phone" style={{ width: phoneH / 1.918 }} initial={false} animate={at(phone, phoneH)} transition={{ duration: d(1.15), ease: i === 1 && prev === 0 ? OUT : CAMERA }}>
              <div className="film-mid">
                <PhoneFrame>
                  <Screen i={i} off={dark} />
                  <div className="tour-view">
                    <div key={i} className="tour-layer">
                      <motion.img src={`${M}${SCREENS[prev].end ?? SCREENS[prev].src}.webp`} alt="" initial={{ x: '0%', y: '0%' }} animate={mode === 'push' ? { x: '-28%' } : mode === 'scroll' ? { y: '-64%' } : { x: '0%' }} transition={{ duration: d(mode === 'scroll' ? 1.15 : 0.55), ease: mode === 'scroll' ? CAMERA : IOS }} />
                      <motion.img
                        src={`${M}${SCREENS[i].src}.webp`}
                        alt=""
                        initial={mode === 'push' ? { x: '100%' } : mode === 'scroll' ? { y: '64%' } : { opacity: 0 }}
                        animate={mode === 'push' ? { x: '0%' } : mode === 'scroll' ? { y: '0%' } : { opacity: 1 }}
                        transition={{ duration: d(mode === 'state' ? 0.18 : mode === 'scroll' ? 1.15 : 0.55), ease: mode === 'scroll' ? CAMERA : IOS }}
                      />
                      {SCREENS[i].end && (
                        <motion.img
                          className="film-sheet"
                          src={`${M}${SCREENS[i].end}.webp`}
                          alt=""
                          initial={{ y: '38%', opacity: 0 }}
                          animate={{ y: '0%', opacity: 1 }}
                          transition={{ duration: d(0.75), delay: d(1.3), ease: IOS, opacity: { duration: 0, delay: d(1.3) } }}
                        />
                      )}
                    </div>
                    {scene.tap && phase !== 'look' && (
                      <motion.span
                        key={`toque-${i}`}
                        className="tour-touch"
                        initial={{ left: `${scene.tap[0] * 100 + 22}%`, top: `${scene.tap[1] * 100 - 9}%`, opacity: 0, scale: 1.15 }}
                        animate={{ left: `${scene.tap[0] * 100}%`, top: `${scene.tap[1] * 100}%`, opacity: 1, scale: phase === 'press' ? 0.72 : 1 }}
                        transition={{ duration: 0.6, ease: OUT, opacity: { duration: 0.2 }, scale: { duration: 0.16, ease: 'easeOut' } }}
                      />
                    )}
                  </div>
                </PhoneFrame>
              </div>
            </motion.div>

            {PLACES.map((pl, k) => {
              const q = placePose(pl, k, i, narrow, seen || still);
              const n = ROUTE.indexOf(pl.id);
              const delay = i === 0 ? 0.35 + k * 0.13 : i === 5 ? 0.25 + n * 0.55 : i === 10 ? 0.15 + k * 0.05 : i === 3 ? 0.35 : 0;
              return (
                <motion.div
                  key={pl.id}
                  className="film-item film-place"
                  data-hero={pl.id === 'cataratas' && i === 3}
                  style={{ width: pieceBase, zIndex: 3 }}
                  initial={at(placePose(pl, k, 0, narrow, false), pieceBase)}
                  animate={at(q, pieceBase)}
                  transition={still ? { duration: 0 } : q.o ? { type: 'spring', duration: 0.95, bounce: i === 0 || i === 5 ? 0.32 : 0.18, delay, opacity: { duration: 0.2, delay } } : { duration: 0.5, ease: CAMERA, opacity: { duration: 0.3 } }}
                >
                  <div className="film-mid"><img src={`${M}p-${pl.id}.webp`} alt="" /></div>
                </motion.div>
              );
            })}

            {ROUTE.map((id, n) => {
              const [x, y] = ROUTE_AT[narrow ? 'narrow' : 'wide'][n];
              return (
                <motion.div key={id} className="film-item film-tag" initial={false} animate={{ x: x * w, y: (y + (narrow ? 0.115 : 0.17)) * h, opacity: i === 5 ? 1 : 0 }} transition={{ duration: 0, opacity: { duration: d(0.25), delay: d(i === 5 ? 0.6 + n * 0.55 : 0) } }}>
                  <span className="film-mid"><b>{n + 1}</b>{text.places[n]}</span>
                </motion.div>
              );
            })}

            {STAMPS.map((s, k) => {
              const q = STAMP_AT[narrow ? 'narrow' : 'wide'][k];
              const on = i === 9;
              const base = h * (k ? 0.22 : 0.54);
              // o carimbo principal desce batendo; os outros saltam do celular logo depois
              const from = k ? p(phone.x, 0.5, 0.05, 0) : p(q.x, q.y, q.s * 1.7, 0, 6);
              return (
                <motion.div
                  key={s}
                  className="film-item"
                  style={{ width: base, zIndex: 4 }}
                  initial={false}
                  animate={at(on ? q : i === 10 ? { ...q, o: 0 } : from, base)}
                  transition={still ? { duration: 0 } : on ? (k ? { type: 'spring', duration: 0.8, bounce: 0.3, delay: 0.75 + k * 0.07, opacity: { duration: 0.15, delay: 0.75 + k * 0.07 } } : { duration: 0.26, delay: 0.35, ease: [0.5, 0, 0.9, 0.6] }) : { duration: i === 10 ? 0.3 : 0 }}
                >
                  <div className="film-mid"><img src={`${M}c-${s}.webp`} alt="" /></div>
                </motion.div>
              );
            })}

            <motion.img className="film-logo" src={`${M}logo.svg`} alt="" initial={false} animate={{ opacity: i === 10 ? 1 : 0, y: i === 10 ? 0 : 16 }} transition={{ duration: d(i === 10 ? 0.7 : 0.2), delay: d(i === 10 ? 0.55 : 0), ease: OUT }} />
            {dark && <WifiSlash aria-hidden className="film-wifi" />}
          </>
        )}
        <span className="film-osm" data-on={i === 0}>© OpenStreetMap</span>
      </div>

      <div className="film-lines">
        {text.scenes.map((s, k) => (
          <p key={s.label} aria-hidden={k !== i} data-on={k === i} data-end={k === SCENES.length - 1}>
            <strong className="pr-display">{s.label}</strong>
            <span>{s.caption}</span>
          </p>
        ))}
      </div>

      <div className="film-bar">
        <ol className="tour-steps">
          {text.chapters.map((name, k) => {
            const own = SCENES.flatMap((s, n) => (s.chapter === k ? [n] : []));
            const total = own.reduce((t, n) => t + SCENES[n].ms, 0);
            const done = own.reduce((t, n) => t + (n < i ? SCENES[n].ms : 0), 0);
            const active = scene.chapter === k;
            const to = active && running ? (done + scene.ms) / total : done / total;
            return (
              <li key={name}>
                <button type="button" aria-current={active ? 'step' : undefined} onClick={() => go({ to: own[0] })}>
                  <span aria-hidden className="tour-bar">
                    <motion.i key={active ? i : 'fora'} initial={{ scaleX: done / total }} animate={{ scaleX: to }} transition={{ duration: active && running ? scene.ms / 1000 : 0, ease: 'linear' }} />
                  </span>
                  <span className="tour-name">{name}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <button type="button" className="tour-play" onClick={() => { setChoice(!playing); go({ phase: 'look' }); }}>
          {playing ? <Pause weight="fill" aria-hidden /> : <Play weight="fill" aria-hidden />}
          {playing ? text.pause : text.play}
        </button>
      </div>
    </div>
  );
}
