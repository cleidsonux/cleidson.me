import { BrowserRouter, Routes, Route, Navigate, type Location } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { LangProvider } from './i18n/LangContext';
import { RouteStage } from './site/RouteStage';
import './site/motion.css';
import { SectionPage } from './pages/SectionPage';
import { Agents } from './sections/Agents';
import { Mentoring } from './sections/Mentoring';
import { Explorations } from './pages/Explorations';
import { OffScreen } from './pages/OffScreen';
import { Testimonials } from './sections/Testimonials';
import { CaseRepassa } from './pages/cases/CaseRepassa';
import { CaseFozguide } from './pages/cases/CaseFozguide';
import { CaseFavoritas } from './pages/cases/CaseFavoritas';
import { CasePesquisaContabil } from './pages/cases/CasePesquisaContabil';
import { NotFound } from './pages/NotFound';
import { LabCapture } from './explorations/animations/AnimationLab';
import { PropostaPage, Work } from './pages/proposta/PropostaPage';
import { SobrePage } from './pages/proposta/SobrePage';
import { SiteShell } from './site/SiteShell';

/** Páginas internas: o menu e o rodapé da home em volta de cada uma. */
function Inner({ location }: { location: Location }) {
  return (
    <Routes location={location}>
      <Route path="/cases" element={<SiteShell title="Cases"><Work /></SiteShell>} />
      <Route path="/sobre" element={<SiteShell title="Sobre mim"><SobrePage /></SiteShell>} />
      <Route path="/exploracoes" element={<SiteShell title="Laboratório"><Explorations /></SiteShell>} />
      <Route path="/exploracoes/:slug" element={<SiteShell title="Laboratório"><Explorations /></SiteShell>} />
      <Route path="/time-de-ia" element={<SiteShell title="Meu time de IA"><SectionPage><Agents /></SectionPage></SiteShell>} />
      <Route path="/fora-da-tela" element={<SiteShell title="Fora da tela"><OffScreen /></SiteShell>} />
      <Route path="/mentoria" element={<SiteShell title="Mentoria"><SectionPage><Mentoring /></SectionPage></SiteShell>} />
      <Route path="/recomendacoes" element={<SiteShell title="Recomendações"><SectionPage><Testimonials /></SectionPage></SiteShell>} />
      <Route path="/cases/fozguide" element={<SiteShell title="Fozguide"><CaseFozguide /></SiteShell>} />
      <Route path="/cases/repassa" element={<SiteShell title="Repassa"><CaseRepassa /></SiteShell>} />
      <Route path="/cases/favoritas" element={<SiteShell title="Favoritas"><CaseFavoritas /></SiteShell>} />
      <Route path="/cases/pesquisa-contabil" element={<SiteShell title="Pesquisa contábil"><CasePesquisaContabil /></SiteShell>} />
      <Route path="*" element={<SiteShell title="Página não encontrada"><NotFound /></SiteShell>} />
    </Routes>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <BrowserRouter>
          <RouteStage>{(location) => (
          <Routes location={location}>
            <Route path="/" element={<PropostaPage />} />
            {/* endereços antigos e propostas que viraram a home */}
            {['/proposta', '/nova', '/ideia', '/habilidades', '/processo'].map((p) => (
              <Route key={p} path={p} element={<Navigate to="/" replace />} />
            ))}
            <Route path="/contato" element={<Navigate to="/#contato" replace />} />
            {/* captura das animações do laboratório: tela cheia, sem menu */}
            <Route path="/lab/:slug" element={<LabCapture />} />
            <Route path="*" element={<Inner location={location} />} />
          </Routes>
          )}</RouteStage>
        </BrowserRouter>
      </LangProvider>
    </MotionConfig>
  );
}

export default App;
