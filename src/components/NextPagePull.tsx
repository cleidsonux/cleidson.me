import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowDown } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';
import { getNextPage } from '../navigation';

/**
 * "Keep scrolling to go to the next page".
 *
 * Once the page is scrolled to the end, further wheel / touch / keyboard
 * scrolling fills a progress pill at the bottom. When it fills, the current
 * page slides out and the next page is opened. Letting go drains it back.
 *
 * Guard against trackpad momentum: input only counts after the page has been
 * resting at the bottom for ARM_DELAY ms, so the flick that *reaches* the end
 * never carries you straight to the next page.
 */

const WHEEL_THRESHOLD = 700; // accumulated deltaY to trigger
const TOUCH_THRESHOLD = 160; // px of extra drag on touch
const ARM_DELAY = 350;
const IDLE_DRAIN = 160; // ms without input before draining
const LEAVE_MS = 320;

function atBottom() {
  return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
}

/** Remounts per route so all pull state starts fresh on every page. */
export function NextPagePull() {
  const { pathname } = useLocation();
  return <Pull key={pathname} pathname={pathname} />;
}

function Pull({ pathname }: { pathname: string }) {
  const { t } = useT();
  const navigate = useNavigate();
  const next = getNextPage(pathname);
  const nextPath = next?.path ?? null;

  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const pull = useRef(0);
  const bottomSince = useRef<number | null>(null);
  const lastInput = useRef(0);
  const leavingRef = useRef(false);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    if (!nextPath) return;
    let drainRaf = 0;
    let leaveTimer = 0;

    const set = (value: number) => {
      pull.current = Math.max(0, Math.min(1, value));
      setProgress(pull.current);
    };

    const go = () => {
      if (leavingRef.current) return;
      leavingRef.current = true;
      setLeaving(true);
      document.documentElement.classList.add('page-leaving');
      leaveTimer = window.setTimeout(() => navigate(nextPath), LEAVE_MS);
    };

    const armed = () => {
      if (!atBottom()) {
        bottomSince.current = null;
        return false;
      }
      const now = performance.now();
      if (bottomSince.current === null) bottomSince.current = now;
      return now - bottomSince.current >= ARM_DELAY;
    };

    const add = (amount: number) => {
      if (leavingRef.current) return;
      lastInput.current = performance.now();
      set(pull.current + amount);
      if (pull.current >= 1) go();
    };

    // Drain back toward 0 when the user stops pushing.
    const drain = () => {
      if (!leavingRef.current && touchStartY.current === null && pull.current > 0 &&
          performance.now() - lastInput.current > IDLE_DRAIN) {
        set(pull.current - 0.04);
      }
      drainRaf = requestAnimationFrame(drain);
    };
    drainRaf = requestAnimationFrame(drain);

    const onScroll = () => {
      const bottom = atBottom();
      setVisible(bottom);
      if (!bottom) {
        bottomSince.current = null;
        if (pull.current > 0 && !leavingRef.current) set(0);
      } else if (bottomSince.current === null) {
        bottomSince.current = performance.now();
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY <= 0) {
        if (pull.current > 0) set(pull.current + e.deltaY / WHEEL_THRESHOLD);
        return;
      }
      if (!armed()) return;
      // Normalise line/page deltas (Firefox) to pixels.
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      add(dy / WHEEL_THRESHOLD);
    };

    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      if (!['ArrowDown', 'PageDown', ' ', 'End'].includes(e.key) || e.shiftKey) return;
      if (!armed()) return;
      add(e.key === 'ArrowDown' ? 0.25 : 0.5);
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = atBottom() ? e.touches[0].clientY : null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchStartY.current === null) {
        if (atBottom()) touchStartY.current = e.touches[0].clientY;
        return;
      }
      const dragged = touchStartY.current - e.touches[0].clientY;
      if (dragged > 0 && !leavingRef.current) {
        lastInput.current = performance.now();
        set(dragged / TOUCH_THRESHOLD);
      }
    };
    const onTouchEnd = () => {
      if (pull.current >= 1) go();
      touchStartY.current = null;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);
    return () => {
      cancelAnimationFrame(drainRaf);
      window.clearTimeout(leaveTimer);
      document.documentElement.classList.remove('page-leaving');
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [nextPath, navigate]);

  if (!next) return null;

  const show = visible || progress > 0 || leaving;
  const lift = progress * 20; // px the pill rises as the bar fills
  const done = progress >= 1 || leaving;

  return (
    <>
      {/* Pill: tells you where you're going */}
      <div
        aria-hidden={!show}
        className="next-pull pointer-events-none fixed bottom-8 left-0 right-0 lg:left-72 z-30 flex justify-center px-4"
        style={{
          opacity: show ? 1 : 0,
          transform: `translateY(${show ? -lift : 24}px) scale(${leaving ? 1.04 : 1})`,
        }}
      >
        <button
          type="button"
          onClick={() => navigate(next.path)}
          className={`pointer-events-auto flex items-center gap-3 pl-2 pr-5 py-2 rounded-full border shadow-lg backdrop-blur-xl press ${
            done ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white/85 border-stone-200 text-slate-700'
          }`}
        >
          <span className={`w-8 h-8 flex items-center justify-center rounded-full ${done ? 'bg-white/15' : 'bg-stone-100'}`}>
            <ArrowDown weight="bold" className={`text-xs ${progress === 0 && !leaving ? 'next-pull-bob' : ''}`} />
          </span>
          <span className="flex flex-col items-start leading-tight">
            <span className="text-[10px] font-mono uppercase tracking-widest opacity-60">{t('next.hint')}</span>
            <span className="text-sm font-semibold">{t(next.labelKey)}</span>
          </span>
          <span className="ml-1 font-mono text-[11px] tabular-nums opacity-50 w-8 text-right">
            {Math.round(progress * 100)}%
          </span>
        </button>
      </div>

      {/* Bar: fixed to the bottom edge, fills as you keep scrolling */}
      <div
        aria-hidden
        className="next-pull-bar pointer-events-none fixed bottom-0 left-0 right-0 lg:left-72 z-30"
        style={{ opacity: show ? 1 : 0, height: done ? 6 : 3 + progress * 2 }}
      >
        <div className="absolute inset-0 bg-stone-300/50" />
        <div
          className={`absolute inset-y-0 left-0 w-full origin-left ${done ? 'bg-slate-900' : 'bg-emerald-600'}`}
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </>
  );
}
