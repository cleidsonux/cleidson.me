import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LangProvider, useT } from './i18n/LangContext';
import { Sidebar } from './components/Sidebar';
import { ScrollToTop } from './components/ScrollToTop';
import { NextPagePull } from './components/NextPagePull';
import { SectionPage } from './pages/SectionPage';
import { Hero } from './sections/Hero';
import { Skills } from './sections/Skills';
import { Manifesto } from './sections/Manifesto';
import { Cases } from './sections/Cases';
import { Mentoring } from './sections/Mentoring';
import { Testimonials } from './sections/Testimonials';
import { Contact } from './sections/Contact';
import { CaseRepassa } from './pages/cases/CaseRepassa';
import { CaseFavoritas } from './pages/cases/CaseFavoritas';
import { CasePesquisaContabil } from './pages/cases/CasePesquisaContabil';
import { NotFound } from './pages/NotFound';

function Copyright() {
  const { t } = useT();
  return (
    <footer className="px-6 lg:px-12 py-8 border-t border-slate-200 text-center text-[10px] text-slate-400 font-mono">
      {t('footer.copy').replace('{year}', String(new Date().getFullYear()))}
    </footer>
  );
}

function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="relative min-h-screen">
          <div aria-hidden className="paper-bg pointer-events-none fixed inset-0 z-0" />
          <Sidebar />
          {/* Content column: offset by the fixed sidebar on desktop */}
          <div className="page-content relative z-10 lg:pl-72 min-w-0 flex flex-col min-h-screen">
            <div className="flex-1 overflow-x-clip">
              <Routes>
                <Route path="/" element={<SectionPage><Hero /><Skills /><Manifesto /></SectionPage>} />
                <Route path="/habilidades" element={<Navigate to="/" replace />} />
                <Route path="/processo" element={<Navigate to="/" replace />} />
                <Route path="/cases" element={<Cases />} />
                <Route path="/mentoria" element={<SectionPage><Mentoring /></SectionPage>} />
                <Route path="/recomendacoes" element={<SectionPage><Testimonials /></SectionPage>} />
                <Route path="/contato" element={<SectionPage><Contact /></SectionPage>} />
                <Route path="/cases/repassa" element={<CaseRepassa />} />
                <Route path="/cases/favoritas" element={<CaseFavoritas />} />
                <Route path="/cases/pesquisa-contabil" element={<CasePesquisaContabil />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
            <Copyright />
          </div>
          <NextPagePull />
        </div>
      </BrowserRouter>
    </LangProvider>
  );
}

export default App;
