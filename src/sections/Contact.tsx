import type React from 'react';
import { EnvelopeSimple, WhatsappLogo, LinkedinLogo, ArrowUpRight } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';
import { SectionHeader } from '../components/SectionHeader';

const channels = [
  {
    key: 'contact.email',
    detail: 'cleidson.ux@gmail.com',
    href: 'mailto:cleidson.ux@gmail.com',
    icon: EnvelopeSimple,
    accent: 'group-hover:bg-rose-500/15 group-hover:text-rose-300',
  },
  {
    key: 'contact.whatsapp',
    detail: '+55 45 99124-9512',
    href: 'https://wa.me/5545991249512',
    icon: WhatsappLogo,
    accent: 'group-hover:bg-emerald-500/15 group-hover:text-emerald-300',
  },
  {
    key: 'contact.linkedin',
    detail: 'in/cleidson-productdesigner',
    href: 'https://www.linkedin.com/in/cleidson-productdesigner/',
    icon: LinkedinLogo,
    accent: 'group-hover:bg-blue-500/15 group-hover:text-blue-300',
  },
];

export function Contact() {
  const { t } = useT();
  return (
    <section id="contato" className="mb-12 reveal">
      <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 text-white p-8 md:p-14 shadow-2xl shadow-stone-900/20">
        {/* Soft light from the corner + the same paper grain as the page */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(168,162,158,0.14),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] paper-bg mix-blend-overlay" />

        <div className="relative">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <SectionHeader
              tone="dark"
              label={t('contact.label')}
              title={t('contact.headline')}
              description={t('contact.description')}
              className="max-w-2xl"
            />
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300 text-xs font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {t('hero.badge')}
            </span>
          </div>

          <div className="mt-12 grid sm:grid-cols-3 gap-3 reveal-group" style={{ '--base': '150ms' } as React.CSSProperties}>
            {channels.map(({ key, detail, href, icon: Icon, accent }, i) => (
              <div key={key} className="reveal-item" style={{ '--i': i } as React.CSSProperties}>
                <a
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="press group flex flex-col gap-6 h-full p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-white/20"
                >
                  <span className="flex items-center justify-between">
                    <span className={`w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-slate-200 transition-colors ${accent}`}>
                      <Icon weight="bold" className="text-lg" />
                    </span>
                    <ArrowUpRight weight="bold" className="text-sm text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-white">{t(key)}</span>
                    <span className="text-xs font-mono text-slate-400 mt-1 truncate">{detail}</span>
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
