import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

function SectionContent({ children }: { children: ReactNode }) {
  return (
    <div className="page-enter pr-wrap mx-auto max-w-[1200px] pb-12 pt-[clamp(40px,8vh,96px)]">
      {children}
    </div>
  );
}

/**
 * Wrapper for a page that shows a single section of the portfolio.
 * Keyed by path so switching pages remounts it. Entrances: src/site/reveal.ts.
 */
export function SectionPage({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return <SectionContent key={pathname}>{children}</SectionContent>;
}
