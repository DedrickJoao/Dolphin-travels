import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {Link, NavLink} from 'react-router-dom';

interface NavbarProps {
  onOpenQuoteModal: () => void;
}

const NAV_ITEMS = [
  {to: '/voos-nacionais', label: 'Voos Nacionais'},
  {to: '/voos-internacionais', label: 'Voos Internacionais'},
  {to: '/pacotes-turisticos', label: 'Pacotes'},
  {to: '/blog', label: 'Blog'},
  {to: '/sobre-nos', label: 'Sobre Nós'},
];

export default function Navbar({onOpenQuoteModal}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#0B1B2B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14A8FF]"
          style={{fontFamily: 'Poppins, sans-serif'}}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="8" fill="#14A8FF" />
            <path
              d="M7.5 19.5C11.2 13.5 17.8 10.2 24.5 10.8C21.6 13.1 20.1 15.8 20.2 18.8C17.4 17.4 14.3 17.6 11.4 19.9C13.6 19.9 15.7 20.6 17.6 22C13.8 22.8 10.1 22 7.5 19.5Z"
              fill="#FFFFFF"
            />
          </svg>
          <span>Dolphin Viagens</span>
        </Link>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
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

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuoteModal}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#14A8FF] hover:bg-[#0B84D1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14A8FF]"
          >
            Pedir Cotação
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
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
          {NAV_ITEMS.map((item) => (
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
            Contactos
          </NavLink>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuoteModal();
            }}
            className="w-full mt-2 px-4 py-3 text-sm font-semibold text-white bg-[#14A8FF] hover:bg-[#0B84D1] rounded-lg transition-colors cursor-pointer"
          >
            Pedir Cotação
          </button>
        </div>
      )}
    </header>
  );
}
