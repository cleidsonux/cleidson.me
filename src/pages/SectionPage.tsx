import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

function SectionContent({ children }: { children: ReactNode }) {
  useRevealOnScroll();
  return (
    <div className="page-enter pr-wrap mx-auto max-w-[1200px] pb-12 pt-[clamp(40px,8vh,96px)]">
      {children}
    </div>
  );
}

/**
 * Wrapper for a page that shows a single section of the portfolio.
 * Keyed by path so switching menu items remounts it: the entrance
 * animation replays and the reveal observer picks up the new section.
 */
export function SectionPage({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return <SectionContent key={pathname}>{children}</SectionContent>;
}
