import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useT } from '../i18n/LangContext';
import { getNextPage } from '../navigation';

/**
 * Auto-advance to the next page.
 *
 * When the user scrolls to the end of a page, a black bar fixed to the bottom
 * edge fills on its own over AUTO_MS and a notice says where they're going.
 * When it fills, the page slides out and the next one opens. Scrolling back
 * up cancels it.
 *
 * The countdown only starts after the user has scrolled down on this page
 * (wheel, touch or keyboard). Short pages fit the viewport and start "at the
 * bottom" — without this they would leave on their own.
 */

const AUTO_MS = 2000;
const LEAVE_MS = 320;

function atBottom() {
  return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
}

/** Remounts per route so all state starts fresh on every page. */
export function NextPagePull() {
  const { pathname } = useLocation();
  return <AutoNext key={pathname} pathname={pathname} />;
}

function AutoNext({ pathname }: { pathname: string }) {
  const { t } = useT();
  const navigate = useNavigate();
  const next = getNextPage(pathname);
  const nextPath = next?.path ?? null;

  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!nextPath) return;
    let userScrolledDown = false;
    let startedAt: number | null = null;
    let raf = 0;
    let leaveTimer = 0;
    let left = false;

    const tick = (now: number) => {
      if (startedAt === null) return;
      const p = Math.min(1, (now - startedAt) / AUTO_MS);
      setProgress(p);
      if (p >= 1) {
        left = true;
        setLeaving(true);
        document.documentElement.classList.add('page-leaving');
        leaveTimer = window.setTimeout(() => navigate(nextPath), LEAVE_MS);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (startedAt !== null || left) return;
      startedAt = performance.now();
      setRunning(true);
      raf = requestAnimationFrame(tick);
    };

    const cancel = () => {
      if (startedAt === null || left) return;
      startedAt = null;
      cancelAnimationFrame(raf);
      setRunning(false);
      setProgress(0);
    };

    const check = () => {
      if (left) return;
      if (userScrolledDown && atBottom()) start();
      else if (!atBottom()) cancel();
    };

    const markDown = () => {
      userScrolledDown = true;
      // Let the scroll this input causes settle before checking.
      requestAnimationFrame(check);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 0) markDown();
      else if (e.deltaY < 0) cancel();
    };
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowDown', 'PageDown', ' ', 'End'].includes(e.key) && !e.shiftKey) markDown();
      if (['ArrowUp', 'PageUp', 'Home'].includes(e.key)) cancel();
    };
    let touchY: number | null = null;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchY === null) return;
      const dy = touchY - e.touches[0].clientY;
      if (dy > 8) markDown();
      else if (dy < -8) cancel();
    };

    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(leaveTimer);
      document.documentElement.classList.remove('page-leaving');
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [nextPath, navigate]);

  if (!next) return null;

  const show = running || leaving;
  const secondsLeft = Math.max(0, Math.ceil((1 - progress) * (AUTO_MS / 1000)));

  return (
    <>
      {/* Notice */}
      <div
        role="status"
        aria-live="polite"
        className="next-notice pointer-events-none fixed bottom-6 left-0 right-0 lg:left-72 z-30 flex justify-center px-4"
        style={{ opacity: show ? 1 : 0, transform: `translateY(${show ? 0 : 12}px)` }}
      >
        {show && (
          <div className="flex flex-col items-center text-center">
            <span className="text-sm font-medium text-slate-900">
              {t('next.going')} <span className="font-serif italic text-base">{t(next.labelKey)}</span>
              <span className="tabular-nums text-stone-500"> · {secondsLeft}s</span>
            </span>
            <span className="mt-1 text-[10px] font-mono uppercase tracking-widest text-stone-500">{t('next.cancel')}</span>
          </div>
        )}
      </div>

      {/* Bar fixed to the bottom edge */}
      <div
        aria-hidden
        className="next-pull-bar pointer-events-none fixed bottom-0 left-0 right-0 lg:left-72 z-30"
        style={{ opacity: show ? 1 : 0, height: leaving ? 6 : 4 }}
      >
        <div className="absolute inset-0 bg-stone-300/60" />
        <div
          className="absolute inset-y-0 left-0 w-full origin-left bg-slate-900"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </>
  );
}
