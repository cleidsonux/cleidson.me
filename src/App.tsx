import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LangProvider, useT } from './i18n/LangContext';
import { Sidebar } from './components/Sidebar';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';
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
        <div className="bg-tech-grid relative min-h-screen">
          <Sidebar />
          {/* Content column: offset by the fixed sidebar on desktop */}
          <div className="lg:pl-72 min-w-0 flex flex-col min-h-screen">
            <div className="flex-1 overflow-x-hidden">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/cases/repassa" element={<CaseRepassa />} />
                <Route path="/cases/favoritas" element={<CaseFavoritas />} />
                <Route path="/cases/pesquisa-contabil" element={<CasePesquisaContabil />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
            <Copyright />
          </div>
        </div>
      </BrowserRouter>
    </LangProvider>
  );
}

export default App;
