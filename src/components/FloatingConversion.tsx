import {MessageCircle, Phone, X} from 'lucide-react';
import {useEffect} from 'react';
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

  useEffect(() => {
    if (!quoteModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseQuoteModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [quoteModalOpen, onCloseQuoteModal]);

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

      {/* Explicit Quote Modal — opens only when the user requests a quote */}
      {quoteModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1B2B]/65 backdrop-blur-xs flex items-start sm:items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={t('Solicitar cotação de voo ou pacote', 'Request flight or package quote')}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onCloseQuoteModal();
            }
          }}
        >
          <div className="relative w-full max-w-2xl my-4 sm:my-8">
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
    </>
  );
}
