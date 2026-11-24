import { useEffect } from 'react';

/**
 * Adds the `.active` class to `.reveal` / `.reveal-group` elements as they
 * enter the viewport.
 *
 * Hardened against content staying permanently hidden, without spoiling the
 * entrance of things the user hasn't scrolled to yet:
 * - threshold 0 → any visible pixel triggers the reveal
 * - a scroll check activates anything that has reached the viewport, in case
 *   the observer misses an element during a very fast scroll
 * - a safety timeout does the same once after load
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal, .reveal-group'));

    const activate = (el: Element) => {
      el.classList.add('active');
      observer.unobserve(el);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) activate(e.target);
        });
      },
      { threshold: 0, rootMargin: '0px 0px -5% 0px' },
    );
    els.forEach((el) => observer.observe(el));

    // Fail-safe: anything whose top has reached the viewport must be visible.
    const sweep = () => {
      for (const el of els) {
        if (!el.classList.contains('active') && el.getBoundingClientRect().top < window.innerHeight) {
          activate(el);
        }
      }
    };
    let raf = 0;
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; sweep(); });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const fallback = window.setTimeout(sweep, 1200);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      window.clearTimeout(fallback);
    };
  }, []);
}
