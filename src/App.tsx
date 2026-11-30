import {useEffect, useState} from 'react';
import {BrowserRouter, Route, Routes, useLocation} from 'react-router-dom';
import FloatingConversion from './components/FloatingConversion';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import type {QuotePrefill} from './components/QuoteForm';
import {LanguageProvider} from './lib/i18n';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import DomesticFlightsPage from './pages/DomesticFlightsPage';
import HomePage from './pages/HomePage';
import InternationalFlightsPage from './pages/InternationalFlightsPage';
import LandingPage from './pages/LandingPage';
import PackagesPage from './pages/PackagesPage';

function ScrollToTop() {
  const {pathname} = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | undefined>(undefined);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handler = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  function openQuoteModal(prefill?: QuotePrefill) {
    setQuotePrefill(prefill);
    setQuoteModalOpen(true);
  }

  return (
    <LanguageProvider>
      <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#0B1B2B]">
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar onOpenQuoteModal={() => openQuoteModal()} />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenQuoteModal={openQuoteModal} />} />
            <Route path="/voos-nacionais" element={<DomesticFlightsPage />} />
            <Route path="/voos-internacionais" element={<InternationalFlightsPage />} />
            <Route path="/pacotes-turisticos" element={<PackagesPage />} />
            <Route path="/sobre-nos" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPage />} />
            <Route path="/contactos" element={<ContactPage />} />
            <Route path="/lp/:slug" element={<LandingPage />} />
            <Route path="*" element={<HomePage onOpenQuoteModal={openQuoteModal} />} />
          </Routes>
        </div>

        <Footer />

        <FloatingConversion
          quoteModalOpen={quoteModalOpen}
          onCloseQuoteModal={() => setQuoteModalOpen(false)}
          prefill={quotePrefill}
        />
      </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
