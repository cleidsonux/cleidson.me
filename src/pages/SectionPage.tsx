import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

function SectionContent({ children }: { children: ReactNode }) {
  useRevealOnScroll();
  return (
    <main className="page-enter pt-10 lg:pt-16 pb-12 px-6 lg:px-12 max-w-5xl mx-auto">
      {children}
    </main>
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
