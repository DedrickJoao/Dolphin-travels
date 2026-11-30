import {MessageCircle, Phone, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {CONTACT_INFO, buildWhatsAppUrl} from '../data/travelData';
import {trackEvent} from '../lib/tracking';
import QuoteForm, {type QuotePrefill} from './QuoteForm';

interface FloatingConversionProps {
  quoteModalOpen: boolean;
  onCloseQuoteModal: () => void;
  prefill?: QuotePrefill;
}

export default function FloatingConversion({
  quoteModalOpen,
  onCloseQuoteModal,
  prefill,
}: FloatingConversionProps) {
  const [leadPopupOpen, setLeadPopupOpen] = useState(false);

  // Dwell + scroll intent popup (never fires on first load; waits >= 18s + scroll)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem('dolphin_lead_popup_dismissed') === '1') return;

    let scrolledEnough = false;
    let dwellReached = false;

    const tryOpen = () => {
      if (scrolledEnough && dwellReached && !quoteModalOpen) {
        setLeadPopupOpen(true);
      }
    };

    const onScroll = () => {
      if (window.scrollY > 420) {
        scrolledEnough = true;
        tryOpen();
      }
    };

    const timer = window.setTimeout(() => {
      dwellReached = true;
      tryOpen();
    }, 18000);

    window.addEventListener('scroll', onScroll, {passive: true});
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [quoteModalOpen]);

  function dismissLeadPopup() {
    setLeadPopupOpen(false);
    sessionStorage.setItem('dolphin_lead_popup_dismissed', '1');
  }

  return (
    <>
      {/* Compact Floating WhatsApp + Direct Call (stays well under mobile sticky height limits) */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <a
          href={CONTACT_INFO.phoneHref}
          aria-label="Ligar agora para a Dolphin Viagens"
          onClick={() => trackEvent('phone_click', {location: 'floating_bar'})}
          className="w-11 h-11 rounded-full bg-[#0B1B2B] hover:bg-slate-800 text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14A8FF]"
          title="Ligar Agora"
        >
          <Phone className="w-4 h-4" />
        </a>
        <a
          href={buildWhatsAppUrl('Olá Dolphin Viagens! Preciso de ajuda para reservar um voo.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp com a Dolphin Viagens"
          onClick={() => trackEvent('whatsapp_click', {location: 'floating_button'})}
          className="h-11 px-4 rounded-full bg-[#428386] hover:bg-[#326669] text-white shadow-lg inline-flex items-center gap-2 text-xs font-semibold transition-transform hover:scale-105 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#428386]"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">WhatsApp 24h</span>
        </a>
      </div>

      {/* Explicit Quote Modal triggered by CTAs / Search Engine */}
      {quoteModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1B2B]/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Solicitar cotação de voo ou pacote"
        >
          <div className="relative w-full max-w-2xl my-8">
            <button
              type="button"
              onClick={onCloseQuoteModal}
              aria-label="Fechar janela de cotação"
              className="absolute right-4 top-4 z-10 w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-[#0B1B2B] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <QuoteForm
              prefill={prefill}
              source="quote_modal"
              onSuccessClose={onCloseQuoteModal}
            />
          </div>
        </div>
      )}

      {/* Dwell + Scroll Lead Capture Popup */}
      {leadPopupOpen && !quoteModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1B2B]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Oferta de cotação prioritária"
        >
          <div className="relative w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-4">
            <button
              type="button"
              onClick={dismissLeadPopup}
              aria-label="Fechar oferta"
              className="absolute right-4 top-4 w-9 h-9 rounded-lg border border-slate-200 text-slate-500 hover:text-[#0B1B2B] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-2 pr-8">
              <p className="text-xs font-semibold text-[#428386]">
                Atendimento Prioritário · Maputo e Todo o Mundo
              </p>
              <h3 className="text-xl font-bold text-[#0B1B2B]">
                Quer comparar tarifas ocultas antes de comprar o seu bilhete?
              </h3>
              <p className="text-sm text-slate-600">
                Os nossos consultores pesquisam múltiplas companhias aéreas e enviam a melhor tarifa garantida em menos de 15 minutos.
              </p>
            </div>

            <QuoteForm
              compact
              source="lead_capture_popup"
              title="Receber Cotação Comparativa"
              subtitle="Sem compromisso e com bloqueio temporário de tarifa."
              onSuccessClose={dismissLeadPopup}
            />
          </div>
        </div>
      )}
    </>
  );
}
