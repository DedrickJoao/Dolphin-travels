import {MessageCircle, Phone, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {CONTACT_INFO, buildWhatsAppUrl} from '../data/travelData';
import {useLanguage} from '../lib/i18n';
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
  const {t} = useLanguage();
  const [leadPopupOpen, setLeadPopupOpen] = useState(false);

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
      {/* Compact Floating WhatsApp + Direct Call */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <a
          href={CONTACT_INFO.phoneHref}
          aria-label={t('Ligar agora para a Dolphin Viagens', 'Call Dolphin Viagens now')}
          onClick={() => trackEvent('phone_click', {location: 'floating_bar'})}
          className="w-11 h-11 rounded-full bg-[#0B1B2B] hover:bg-slate-800 text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14A8FF]"
          title={t('Ligar Agora', 'Call Now')}
        >
          <Phone className="w-4 h-4" />
        </a>
        <a
          href={buildWhatsAppUrl(
            t(
              'Olá Dolphin Viagens! Preciso de ajuda para reservar um voo.',
              'Hello Dolphin Viagens! I need help booking a flight.',
            ),
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('Falar no WhatsApp com a Dolphin Viagens', 'Chat on WhatsApp with Dolphin Viagens')}
          onClick={() => trackEvent('whatsapp_click', {location: 'floating_button'})}
          className="h-11 px-4 rounded-full bg-[#14A8FF] hover:bg-[#0B84D1] text-white shadow-lg inline-flex items-center gap-2 text-xs font-semibold transition-transform hover:scale-105 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14A8FF]"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">{t('WhatsApp 24h', '24h WhatsApp')}</span>
        </a>
      </div>

      {/* Explicit Quote Modal */}
      {quoteModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1B2B]/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={t('Solicitar cotação de voo ou pacote', 'Request flight or package quote')}
        >
          <div className="relative w-full max-w-2xl my-8">
            <button
              type="button"
              onClick={onCloseQuoteModal}
              aria-label={t('Fechar janela de cotação', 'Close quote window')}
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
          aria-label={t('Oferta de cotação prioritária', 'Priority quote offer')}
        >
          <div className="relative w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-4">
            <button
              type="button"
              onClick={dismissLeadPopup}
              aria-label={t('Fechar oferta', 'Close offer')}
              className="absolute right-4 top-4 w-9 h-9 rounded-lg border border-slate-200 text-slate-500 hover:text-[#0B1B2B] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-2 pr-8">
              <p className="text-xs font-semibold text-[#14A8FF]">
                {t('Atendimento Prioritário · Maputo e Todo o Mundo', 'Priority Service · Maputo & Worldwide')}
              </p>
              <h3 className="text-xl font-bold text-[#0B1B2B]">
                {t(
                  'Quer comparar tarifas ocultas antes de comprar o seu bilhete?',
                  'Want to compare unpublished fares before buying your ticket?',
                )}
              </h3>
              <p className="text-sm text-slate-600">
                {t(
                  'Os nossos consultores pesquisam múltiplas companhias aéreas e enviam a melhor tarifa garantida em menos de 15 minutos.',
                  'Our consultants search multiple airlines and send the best guaranteed fare in under 15 minutes.',
                )}
              </p>
            </div>

            <QuoteForm
              compact
              source="lead_capture_popup"
              title={t('Receber Cotação Comparativa', 'Receive Comparative Quote')}
              subtitle={t('Sem compromisso e com bloqueio temporário de tarifa.', 'No obligation with temporary fare hold.')}
              onSuccessClose={dismissLeadPopup}
            />
          </div>
        </div>
      )}
    </>
  );
}
