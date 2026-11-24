import React from 'react';
import { motion } from 'motion/react';

export interface Testimonial {
  text: string;
  name: string;
  role: string;
  /** LinkedIn profile photo URL. If absent, falls back to initials + gradient. */
  image?: string;
  /** Initials shown when no image is available */
  initials: string;
  /** Tailwind gradient classes used as fallback when no image */
  gradient: string;
}

interface Props {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}

export const TestimonialsColumn = ({ className, testimonials, duration = 10 }: Props) => {
  return (
    <div className={className}>
      <motion.div
        animate={{ translateY: '-50%' }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[...new Array(2)].map((_, index) => (
          <React.Fragment key={index}>
            {testimonials.map(({ text, image, initials, gradient, name, role }, i) => (
              <div
                key={i}
                className="relative p-8 rounded-3xl border border-stone-200 bg-white/80 shadow-sm max-w-xs w-full"
              >
                <span aria-hidden className="block font-serif italic text-5xl leading-none text-emerald-600/60 -mb-2">“</span>
                <div className="text-[15px] text-slate-700 leading-relaxed">{text}</div>
                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-stone-200/80">
                  {image ? (
                    <img
                      src={image}
                      alt={name}
                      width={40}
                      height={40}
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 rounded-full object-cover bg-slate-100 shrink-0"
                      onError={(e) => {
                        // Fallback to initials when LinkedIn CDN blocks the request
                        const el = e.currentTarget;
                        const parent = el.parentElement;
                        if (parent) {
                          el.style.display = 'none';
                          const fallback = document.createElement('div');
                          fallback.className = `h-10 w-10 rounded-full ${gradient} flex items-center justify-center text-xs font-bold text-white shrink-0`;
                          fallback.textContent = initials;
                          parent.insertBefore(fallback, el);
                        }
                      }}
                    />
                  ) : (
                    <div className={`h-10 w-10 rounded-full ${gradient} flex items-center justify-center text-xs font-bold text-white shrink-0`}>
                      {initials}
                    </div>
                  )}
                  <div className="flex flex-col">
                    <div className="text-sm font-semibold tracking-tight leading-5 text-slate-900">{name}</div>
                    <div className="text-xs leading-5 text-stone-500">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};
