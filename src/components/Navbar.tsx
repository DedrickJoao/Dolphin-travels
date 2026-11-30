import {Globe, Menu, X} from 'lucide-react';
import {useState} from 'react';
import {Link, NavLink} from 'react-router-dom';
import {useLanguage} from '../lib/i18n';

interface NavbarProps {
  onOpenQuoteModal: () => void;
}

export default function Navbar({onOpenQuoteModal}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {lang, toggleLang, t} = useLanguage();

  const navItems = [
    {to: '/voos-nacionais', label: t('Voos Nacionais', 'Domestic Flights')},
    {to: '/voos-internacionais', label: t('Voos Internacionais', 'International Flights')},
    {to: '/pacotes-turisticos', label: t('Pacotes', 'Packages')},
    {to: '/blog', label: 'Blog'},
    {to: '/sobre-nos', label: t('Sobre Nós', 'About Us')},
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Official Dolphin Brand Logo */}
        <Link
          to="/"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14A8FF]"
          aria-label="Dolphin Viagens, Turismo e Serviços"
        >
          <img
            src="/assets/aistudio/dolphin-logo-transparente_2914a623.png"
            alt="Dolphin Viagens, Turismo e Serviços"
            className="h-9 sm:h-10 w-auto object-contain shrink-0"
          />
        </Link>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label={t('Navegação principal', 'Main navigation')} className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({isActive}) =>
                `text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                  isActive
                    ? 'text-[#0B1B2B] border-[#14A8FF]'
                    : 'text-slate-600 border-transparent hover:text-[#0B1B2B] hover:border-slate-300'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language toggle + Primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t('Mudar idioma para Inglês', 'Switch language to Portuguese')}
            title={t('Traduzir para Inglês (EN)', 'Translate to Portuguese (PT)')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 hover:border-[#14A8FF] text-xs font-semibold text-[#0B1B2B] hover:text-[#14A8FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#14A8FF]" />
            <span>{lang === 'pt' ? 'PT → EN' : 'EN → PT'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenQuoteModal}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#14A8FF] hover:bg-[#0B84D1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14A8FF]"
          >
            {t('Pedir Cotação', 'Request Quote')}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t('Fechar menu', 'Close menu') : t('Abrir menu', 'Open menu')}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({isActive}) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? 'bg-[#14A8FF]/10 text-[#0B1B2B]' : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/contactos"
            onClick={() => setMobileOpen(false)}
            className={({isActive}) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#14A8FF]/10 text-[#0B1B2B]' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            {t('Contactos', 'Contacts')}
          </NavLink>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuoteModal();
            }}
            className="w-full mt-2 px-4 py-3 text-sm font-semibold text-white bg-[#14A8FF] hover:bg-[#0B84D1] rounded-lg transition-colors cursor-pointer"
          >
            {t('Pedir Cotação', 'Request Quote')}
          </button>
        </div>
      )}
    </header>
  );
}
