import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { LangProvider } from './i18n/LangContext';
import { Sidebar } from './components/Sidebar';
import { ScrollToTop } from './components/ScrollToTop';
import { SectionPage } from './pages/SectionPage';
import { Hero } from './sections/Hero';
import { SelectedWork } from './sections/SelectedWork';
import { Leadership } from './sections/Leadership';
import { Agents } from './sections/Agents';
import { AgentPeek } from './components/AgentPeek';
import { Cases } from './sections/Cases';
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

function App() {
  return (
    <MotionConfig reducedMotion="user">
    <LangProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AgentPeek />
        <div className="relative min-h-screen">
          <div aria-hidden className="paper-bg pointer-events-none fixed inset-0 z-0" />
          <Sidebar />
          {/* Content column: offset by the fixed sidebar on desktop */}
          <div className="relative z-10 lg:pl-72 min-w-0 flex flex-col min-h-screen">
            <div className="flex-1 min-w-0 w-full overflow-x-clip">
              <Routes>
                <Route path="/" element={<SectionPage><Hero /><SelectedWork /><Leadership /></SectionPage>} />
                <Route path="/habilidades" element={<Navigate to="/" replace />} />
                <Route path="/processo" element={<Navigate to="/" replace />} />
                <Route path="/cases" element={<Cases />} />
                <Route path="/exploracoes" element={<Explorations />} />
                <Route path="/exploracoes/:slug" element={<Explorations />} />
                <Route path="/lab/:slug" element={<LabCapture />} />
                <Route path="/time-de-ia" element={<SectionPage><Agents /></SectionPage>} />
                <Route path="/fora-da-tela" element={<OffScreen />} />
                <Route path="/mentoria" element={<SectionPage><Mentoring /></SectionPage>} />
                <Route path="/recomendacoes" element={<SectionPage><Testimonials /></SectionPage>} />
                <Route path="/contato" element={<Navigate to="/" replace />} />
                <Route path="/cases/fozguide" element={<CaseFozguide />} />
                <Route path="/cases/repassa" element={<CaseRepassa />} />
                <Route path="/cases/favoritas" element={<CaseFavoritas />} />
                <Route path="/cases/pesquisa-contabil" element={<CasePesquisaContabil />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </div>
        </div>
      </BrowserRouter>
    </LangProvider>
    </MotionConfig>
  );
}

export default App;
