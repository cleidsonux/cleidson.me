import { LinkedinLogo, ArrowUpRight } from '@phosphor-icons/react';
import { TestimonialsColumn, type Testimonial } from '../components/ui/testimonials-columns-1';
import { useT } from '../i18n/LangContext';
import { testimonialsData } from '../data/testimonials';
import { SectionHeader } from '../components/SectionHeader';

export function Testimonials() {
  const { t, lang } = useT();

  const testimonials: Testimonial[] = testimonialsData.map((d) => ({
    // The card draws its own quote mark, so drop the literal quotes.
    text: d.text[lang].replace(/^["“]|["”]$/g, ''),
    image: d.image,
    initials: d.initials,
    gradient: d.gradient,
    name: d.name,
    role: d.role[lang],
  }));

  const firstColumn = testimonials.slice(0, 3);
  const secondColumn = testimonials.slice(3, 6);
  const thirdColumn = testimonials.slice(6, 8);

  return (
    <section id="recomendacoes" className="mb-12">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 reveal">
        <SectionHeader
          label={t('recomendacoes.label')}
          title={t('recomendacoes.title')}
          description={t('recomendacoes.subtitle')}
        />
        <a
          href="https://www.linkedin.com/in/cleidson-productdesigner/details/recommendations/"
          target="_blank"
          rel="noreferrer"
          className="press shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-stone-300 bg-white/50 text-sm font-medium text-slate-700 hover:border-slate-400 hover:text-slate-900 w-fit group"
        >
          <LinkedinLogo weight="bold" className="text-base text-blue-600" />
          <span>{t('recomendacoes.cta')}</span>
          <ArrowUpRight weight="bold" className="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>

      <div className="flex justify-center gap-6 mt-14 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)] max-h-[760px] overflow-hidden">
        <TestimonialsColumn testimonials={firstColumn} duration={22} />
        <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={27} />
        <TestimonialsColumn testimonials={thirdColumn} className="hidden xl:block" duration={24} />
      </div>
    </section>
  );
}
