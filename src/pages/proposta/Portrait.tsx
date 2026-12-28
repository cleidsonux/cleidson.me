import { useRef } from 'react';
import { useInView } from 'motion/react';

/** No toque, a foto ganha cor quando está no meio da tela. */
const MIDDLE = { margin: '-38% 0px -38% 0px' } as const;

export function Portrait({ eager }: { eager?: boolean }) {
  const ref = useRef<HTMLImageElement>(null);
  const middle = useInView(ref, MIDDLE);
  return <img ref={ref} data-color={middle} src="/media/profile.jpg" alt="Cleidson Franklin" data-in="foto" data-cover="/sobre" loading={eager ? 'eager' : 'lazy'} className="pr-photo pr-tone aspect-[4/5] w-full object-cover" />;
}
