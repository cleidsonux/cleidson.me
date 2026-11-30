import type React from 'react';
import { useState } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { useT } from '../i18n/LangContext';
import { SectionHeader } from '../components/SectionHeader';
import { AgentMascot } from '../components/AgentMascot';
import { AgentReveal } from '../components/AgentReveal';
import { agents, agentsCopy, agentColor, type Agent, type AgentId } from '../data/agents';

/** "My AI team" page: one card per agent; clicking opens the agent's full-screen intro. */
export function Agents() {
  const { lang } = useT();
  const [hover, setHover] = useState<AgentId | null>(null);
  const [open, setOpen] = useState<{ agent: Agent; from: DOMRect } | null>(null);

  const openAgent = (agent: Agent, e: React.MouseEvent<HTMLButtonElement>) => {
    const img = e.currentTarget.querySelector('img');
    setOpen({ agent, from: (img ?? e.currentTarget).getBoundingClientRect() });
  };

  return (
    <section id="agentes" className="mb-24 md:mb-32">
      <SectionHeader
        className="reveal"
        label={agentsCopy.label[lang]}
        title={agentsCopy.title[lang]}
        accent={agentsCopy.accent[lang]}
      />

      <div className="mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 reveal-group">
        {agents.map((a, i) => (
          <button
            key={a.id}
            type="button"
            onClick={(e) => openAgent(a, e)}
            onMouseEnter={() => setHover(a.id)}
            onMouseLeave={() => setHover(null)}
            aria-label={`${agentsCopy.open[lang]} ${a.name}`}
            className="reveal-item press-card group relative flex aspect-[4/5] flex-col overflow-hidden rounded-[2rem] p-6 md:p-8 text-left shadow-xl shadow-stone-900/10 transition-shadow duration-500 hover:shadow-2xl hover:shadow-stone-900/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
            style={{ background: agentColor[a.id], '--i': i } as React.CSSProperties}
          >
            <span className="flex items-start justify-between">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-900/70">0{i + 1}</span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-slate-900 text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight weight="bold" />
              </span>
            </span>

            <span className="flex flex-1 items-center justify-center">
              <AgentMascot
                id={a.id}
                mood={hover === a.id ? 'pensando' : 'parado'}
                size={240}
                className="h-auto w-[62%] max-w-[240px] transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </span>

            <span className="block">
              <span className="block text-4xl md:text-5xl font-semibold tracking-tight text-slate-900">{a.name}</span>
              <span className="mt-1 block text-[11px] font-mono uppercase tracking-[0.18em] text-slate-900/70">{a.role[lang]}</span>
            </span>
          </button>
        ))}
      </div>

      {open && <AgentReveal agent={open.agent} from={open.from} onClose={() => setOpen(null)} />}
    </section>
  );
}
