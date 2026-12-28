import { Routes, Route, Navigate, type Location } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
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
      <Route path="/cases" element={<SiteShell><Work page /></SiteShell>} />
      <Route path="/sobre" element={<SiteShell><SobrePage /></SiteShell>} />
      <Route path="/exploracoes" element={<SiteShell><Explorations /></SiteShell>} />
      <Route path="/exploracoes/:slug" element={<SiteShell><Explorations /></SiteShell>} />
      <Route path="/time-de-ia" element={<SiteShell><SectionPage><Agents /></SectionPage></SiteShell>} />
      <Route path="/fora-da-tela" element={<SiteShell><OffScreen /></SiteShell>} />
      <Route path="/mentoria" element={<SiteShell><SectionPage><Mentoring /></SectionPage></SiteShell>} />
      <Route path="/recomendacoes" element={<SiteShell><SectionPage><Testimonials /></SectionPage></SiteShell>} />
      <Route path="/cases/fozguide" element={<SiteShell><CaseFozguide /></SiteShell>} />
      <Route path="/cases/repassa" element={<SiteShell><CaseRepassa /></SiteShell>} />
      <Route path="/cases/favoritas" element={<SiteShell><CaseFavoritas /></SiteShell>} />
      <Route path="/cases/pesquisa-contabil" element={<SiteShell><CasePesquisaContabil /></SiteShell>} />
      <Route path="*" element={<SiteShell><NotFound /></SiteShell>} />
    </Routes>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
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
    </MotionConfig>
  );
}

export default App;
