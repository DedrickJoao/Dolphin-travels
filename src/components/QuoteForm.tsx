import {CheckCircle2, MessageCircle, Send} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {AIRPORTS, buildWhatsAppUrl} from '../data/travelData';
import {trackEvent, trackGoogleAdsConversion} from '../lib/tracking';

export interface QuotePrefill {
  origin?: string;
  destination?: string;
  departureDate?: string;
  returnDate?: string;
  passengers?: number;
  cabinClass?: string;
  packageName?: string;
}

interface QuoteFormProps {
  prefill?: QuotePrefill;
  source?: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
  onSuccessClose?: () => void;
}

export default function QuoteForm({
  prefill,
  source = 'website_form',
  title = 'Pedir Cotação Personalizada',
  subtitle = 'Receba as melhores opções de voos e tarifas disponíveis em até 15 minutos.',
  compact = false,
  onSuccessClose,
}: QuoteFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [origin, setOrigin] = useState(prefill?.origin || 'Maputo (MPM)');
  const [destination, setDestination] = useState(prefill?.destination || 'Lisboa (LIS)');
  const [departureDate, setDepartureDate] = useState(prefill?.departureDate || '');
  const [returnDate, setReturnDate] = useState(prefill?.returnDate || '');
  const [passengers, setPassengers] = useState(prefill?.passengers || 1);
  const [cabinClass, setCabinClass] = useState(prefill?.cabinClass || 'Económica');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');

  useEffect(() => {
    if (prefill?.origin) setOrigin(prefill.origin);
    if (prefill?.destination) setDestination(prefill.destination);
    if (prefill?.departureDate) setDepartureDate(prefill.departureDate);
    if (prefill?.returnDate) setReturnDate(prefill.returnDate);
    if (prefill?.passengers) setPassengers(prefill.passengers);
    if (prefill?.cabinClass) setCabinClass(prefill.cabinClass);
  }, [prefill]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Por favor, indique o seu nome completo.');
      return;
    }
    if (phone.trim().length < 6 && !email.includes('@')) {
      setError('Indique um número de telefone/WhatsApp ou e-mail válido.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name,
          phone,
          email,
          origin,
          destination,
          departureDate,
          returnDate,
          passengers,
          cabinClass,
          packageName: prefill?.packageName,
          notes,
          source,
        }),
      });
      const data = (await res.json()) as {reference?: string; error?: string};
      if (!res.ok) {
        setError(data.error || 'Não foi possível enviar o pedido. Verifique os dados.');
        return;
      }
      setReference(data.reference || 'DV-2026-OK');
      trackGoogleAdsConversion(0, `${origin} -> ${destination}`);
    } catch {
      setError('Sem ligação ao servidor. Utilize o WhatsApp para atendimento imediato.');
    } finally {
      setSubmitting(false);
    }
  }

  if (reference) {
    const waText = `Olá Dolphin Viagens! Enviei o pedido de cotação ${reference} para ${prefill?.packageName || `${origin} → ${destination}`} (${passengers} passageiro(s), ${cabinClass}).`;
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#428386]/10 text-[#428386] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-[#0B1B2B]">Cotação Registada com Sucesso</h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          A sua referência é <span className="font-semibold text-[#0B1B2B] tabular-nums">{reference}</span>. Um consultor da Dolphin Viagens responderá em até 15 minutos.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={buildWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', {source: 'quote_confirmation'})}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#428386] hover:bg-[#326669] text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            Acelerar no WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setReference('');
              if (onSuccessClose) onSuccessClose();
            }}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors cursor-pointer"
          >
            {onSuccessClose ? 'Fechar' : 'Novo Pedido'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-5"
      noValidate
    >
      <div>
        <h3 className="text-xl font-bold text-[#0B1B2B]">{title}</h3>
        <p className="text-sm text-slate-600 mt-1">{subtitle}</p>
        {prefill?.packageName && (
          <p className="mt-2 text-xs font-semibold text-[#428386]">
            Pacote selecionado · {prefill.packageName}
          </p>
        )}
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor={`q-name-${source}`} className="block text-xs font-semibold text-slate-700 mb-1.5">
            Nome Completo *
          </label>
          <input
            id={`q-name-${source}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex.: João Massingue"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1B2B] focus:outline-none focus:border-[#14A8FF] focus:ring-2 focus:ring-[#14A8FF]/15"
          />
        </div>

        <div>
          <label htmlFor={`q-phone-${source}`} className="block text-xs font-semibold text-slate-700 mb-1.5">
            Telefone / WhatsApp *
          </label>
          <input
            id={`q-phone-${source}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+258 84 000 0000"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1B2B] tabular-nums focus:outline-none focus:border-[#14A8FF] focus:ring-2 focus:ring-[#14A8FF]/15"
          />
        </div>

        <div>
          <label htmlFor={`q-email-${source}`} className="block text-xs font-semibold text-slate-700 mb-1.5">
            E-mail
          </label>
          <input
            id={`q-email-${source}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nome@empresa.co.mz"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1B2B] focus:outline-none focus:border-[#14A8FF] focus:ring-2 focus:ring-[#14A8FF]/15"
          />
        </div>

        <div>
          <label htmlFor={`q-pax-${source}`} className="block text-xs font-semibold text-slate-700 mb-1.5">
            Passageiros & Classe
          </label>
          <div className="grid grid-cols-2 gap-2">
            <select
              id={`q-pax-${source}`}
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1B2B] bg-white focus:outline-none focus:border-[#14A8FF]"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Passageiro' : 'Passageiros'}
                </option>
              ))}
            </select>
            <select
              aria-label="Classe da cabine"
              value={cabinClass}
              onChange={(e) => setCabinClass(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1B2B] bg-white focus:outline-none focus:border-[#14A8FF]"
            >
              <option value="Económica">Económica</option>
              <option value="Económica Premium">Premium</option>
              <option value="Executiva">Executiva</option>
              <option value="Primeira Classe">Primeira</option>
            </select>
          </div>
        </div>

        {!prefill?.packageName && (
          <>
            <div>
              <label htmlFor={`q-origin-${source}`} className="block text-xs font-semibold text-slate-700 mb-1.5">
                Origem
              </label>
              <input
                id={`q-origin-${source}`}
                list={`airports-origin-${source}`}
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1B2B] focus:outline-none focus:border-[#14A8FF]"
              />
              <datalist id={`airports-origin-${source}`}>
                {AIRPORTS.map((a) => (
                  <option key={a.code} value={`${a.city} (${a.code})`} />
                ))}
              </datalist>
            </div>

            <div>
              <label htmlFor={`q-dest-${source}`} className="block text-xs font-semibold text-slate-700 mb-1.5">
                Destino
              </label>
              <input
                id={`q-dest-${source}`}
                list={`airports-dest-${source}`}
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1B2B] focus:outline-none focus:border-[#14A8FF]"
              />
              <datalist id={`airports-dest-${source}`}>
                {AIRPORTS.map((a) => (
                  <option key={a.code} value={`${a.city} (${a.code})`} />
                ))}
              </datalist>
            </div>
          </>
        )}

        <div>
          <label htmlFor={`q-dep-${source}`} className="block text-xs font-semibold text-slate-700 mb-1.5">
            Data de Ida
          </label>
          <input
            id={`q-dep-${source}`}
            type="date"
            value={departureDate}
            onChange={(e) => setDepartureDate(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1B2B] tabular-nums focus:outline-none focus:border-[#14A8FF]"
          />
        </div>

        <div>
          <label htmlFor={`q-ret-${source}`} className="block text-xs font-semibold text-slate-700 mb-1.5">
            Data de Volta (opcional)
          </label>
          <input
            id={`q-ret-${source}`}
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1B2B] tabular-nums focus:outline-none focus:border-[#14A8FF]"
          />
        </div>
      </div>

      {!compact && (
        <div>
          <label htmlFor={`q-notes-${source}`} className="block text-xs font-semibold text-slate-700 mb-1.5">
            Preferências (bagagem extra, companhia aérea ou flexibilidade de datas)
          </label>
          <textarea
            id={`q-notes-${source}`}
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ex.: Preciso de 2 malas de 23 kg ou flexibilidade de +/- 2 dias."
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0B1B2B] focus:outline-none focus:border-[#14A8FF]"
          />
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs font-medium text-rose-600">
          {error}
        </p>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
        >
          <Send className="w-4 h-4" />
          {submitting ? 'A enviar pedido...' : 'Receber Cotação Gratuita'}
        </button>
        <a
          href={buildWhatsAppUrl(
            `Olá Dolphin Viagens! Gostaria de cotação para ${prefill?.packageName || `${origin} → ${destination}`} (${passengers} pax, ${cabinClass}).`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', {source})}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#428386] text-[#428386] hover:bg-[#428386] hover:text-white text-sm font-semibold transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" />
          Cotar no WhatsApp
        </a>
      </div>
    </form>
  );
}
