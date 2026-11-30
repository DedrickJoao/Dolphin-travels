import {ArrowRightLeft, Calendar, MessageCircle, Plane, Search, Users} from 'lucide-react';
import {FormEvent, useMemo, useState} from 'react';
import {
  AIRPORTS,
  DOMESTIC_ROUTES,
  INTERNATIONAL_ROUTES,
  buildWhatsAppUrl,
  formatMzn,
} from '../data/travelData';
import {useLanguage} from '../lib/i18n';
import {trackEvent} from '../lib/tracking';
import type {QuotePrefill} from './QuoteForm';

interface FlightSearchEngineProps {
  onSelectForQuote: (prefill: QuotePrefill) => void;
}

export default function FlightSearchEngine({onSelectForQuote}: FlightSearchEngineProps) {
  const {t} = useLanguage();
  const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>('roundtrip');
  const [originCode, setOriginCode] = useState('MPM');
  const [destinationCode, setDestinationCode] = useState('LIS');
  const [departureDate, setDepartureDate] = useState('2026-12-15');
  const [returnDate, setReturnDate] = useState('2026-12-28');
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState('Económica');
  const [hasSearched, setHasSearched] = useState(false);

  const allRoutes = useMemo(() => [...DOMESTIC_ROUTES, ...INTERNATIONAL_ROUTES], []);

  const searchMatches = useMemo(() => {
    const exact = allRoutes.filter(
      (r) =>
        (r.originCode === originCode && r.destinationCode === destinationCode) ||
        (r.originCode === destinationCode && r.destinationCode === originCode),
    );
    if (exact.length > 0) return exact;

    const orig = AIRPORTS.find((a) => a.code === originCode);
    const dest = AIRPORTS.find((a) => a.code === destinationCode);
    const isDom = orig?.type === 'nacional' && dest?.type === 'nacional';
    const basePrice = isDom ? 11800 : 46500;
    const multiplier = cabinClass === 'Executiva' ? 2.4 : cabinClass === 'Económica Premium' ? 1.45 : 1;

    return [
      {
        id: `${originCode}-${destinationCode}`,
        originCode,
        originCity: orig?.city || originCode,
        destinationCode,
        destinationCity: dest?.city || destinationCode,
        country: dest?.country || 'Internacional',
        category: isDom ? ('nacional' as const) : ('internacional' as const),
        airlines: isDom ? ['LAM', 'Airlink'] : ['Qatar Airways', 'Ethiopian Airlines', 'TAP Air Portugal'],
        duration: isDom ? '1h 45m' : '11h 20m',
        frequency: t('Conexões diárias disponíveis', 'Daily connections available'),
        startingPriceMzn: Math.round(basePrice * multiplier),
        baggageIncluded: isDom
          ? t('23 kg porão + 7 kg cabine', '23 kg checked + 7 kg cabin')
          : t('2x 23 kg porão + 8 kg cabine', '2x 23 kg checked + 8 kg cabin'),
        highlightNote: t(
          'Tarifa estimada em tempo real — peça cotação exata garantida',
          'Real-time estimated fare — request an exact guaranteed quote',
        ),
      },
    ];
  }, [allRoutes, originCode, destinationCode, cabinClass, t]);

  function handleSwap() {
    setOriginCode(destinationCode);
    setDestinationCode(originCode);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setHasSearched(true);
    trackEvent('flight_search', {
      origin: originCode,
      destination: destinationCode,
      trip_type: tripType,
      passengers,
      cabin_class: cabinClass,
    });
  }

  const originLabel = AIRPORTS.find((a) => a.code === originCode);
  const destLabel = AIRPORTS.find((a) => a.code === destinationCode);

  return (
    <div id="pesquisar-voos" className="w-full">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-xl border border-slate-200/90 p-5 sm:p-6 text-[#0B1B2B]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-100">
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setTripType('roundtrip')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                tripType === 'roundtrip'
                  ? 'bg-white text-[#0B1B2B] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1B2B]'
              }`}
            >
              {t('Ida e Volta', 'Round Trip')}
            </button>
            <button
              type="button"
              onClick={() => setTripType('oneway')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                tripType === 'oneway'
                  ? 'bg-white text-[#0B1B2B] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1B2B]'
              }`}
            >
              {t('Só Ida', 'One Way')}
            </button>
          </div>

          <span className="text-xs text-slate-500">
            {t(
              'Emissão imediata · Melhor tarifa garantida em MZN ou USD',
              'Instant ticketing · Best guaranteed fare in MZN or USD',
            )}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
          <div className="lg:col-span-3">
            <label htmlFor="fs-origin" className="block text-xs font-semibold text-slate-600 mb-1.5">
              {t('Origem', 'Origin')}
            </label>
            <div className="relative">
              <Plane className="w-4 h-4 text-[#14A8FF] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="fs-origin"
                value={originCode}
                onChange={(e) => setOriginCode(e.target.value)}
                className="w-full pl-9 pr-3 py-3 rounded-lg border border-slate-300 bg-white text-sm font-medium text-[#0B1B2B] focus:outline-none focus:border-[#14A8FF]"
              >
                {AIRPORTS.map((airport) => (
                  <option key={airport.code} value={airport.code}>
                    {airport.city} ({airport.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="fs-dest" className="block text-xs font-semibold text-slate-600">
                {t('Destino', 'Destination')}
              </label>
              <button
                type="button"
                onClick={handleSwap}
                aria-label={t('Inverter origem e destino', 'Swap origin and destination')}
                className="text-xs font-medium text-[#14A8FF] hover:text-[#0B84D1] inline-flex items-center gap-1 cursor-pointer"
              >
                <ArrowRightLeft className="w-3 h-3" />
                {t('Inverter', 'Swap')}
              </button>
            </div>
            <div className="relative">
              <Plane className="w-4 h-4 text-[#14A8FF] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="fs-dest"
                value={destinationCode}
                onChange={(e) => setDestinationCode(e.target.value)}
                className="w-full pl-9 pr-3 py-3 rounded-lg border border-slate-300 bg-white text-sm font-medium text-[#0B1B2B] focus:outline-none focus:border-[#14A8FF]"
              >
                {AIRPORTS.map((airport) => (
                  <option key={airport.code} value={airport.code}>
                    {airport.city} ({airport.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={tripType === 'roundtrip' ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <label htmlFor="fs-dep" className="block text-xs font-semibold text-slate-600 mb-1.5">
              {t('Ida', 'Departure')}
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="fs-dep"
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full pl-9 pr-2.5 py-3 rounded-lg border border-slate-300 text-sm text-[#0B1B2B] tabular-nums focus:outline-none focus:border-[#14A8FF]"
              />
            </div>
          </div>

          {tripType === 'roundtrip' && (
            <div className="lg:col-span-2">
              <label htmlFor="fs-ret" className="block text-xs font-semibold text-slate-600 mb-1.5">
                {t('Volta', 'Return')}
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="fs-ret"
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full pl-9 pr-2.5 py-3 rounded-lg border border-slate-300 text-sm text-[#0B1B2B] tabular-nums focus:outline-none focus:border-[#14A8FF]"
                />
              </div>
            </div>
          )}

          <div className={tripType === 'roundtrip' ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <label htmlFor="fs-pax" className="block text-xs font-semibold text-slate-600 mb-1.5">
              {t('Passageiros & Classe', 'Passengers & Class')}
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="relative">
                <Users className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="fs-pax"
                  value={passengers}
                  onChange={(e) => setPassengers(Number(e.target.value))}
                  className="w-full pl-7 pr-2 py-3 rounded-lg border border-slate-300 bg-white text-xs font-medium text-[#0B1B2B] focus:outline-none focus:border-[#14A8FF]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                    <option key={n} value={n}>
                      {n} Pax
                    </option>
                  ))}
                </select>
              </div>
              <select
                aria-label={t('Classe de voo', 'Cabin class')}
                value={cabinClass}
                onChange={(e) => setCabinClass(e.target.value)}
                className="w-full px-2 py-3 rounded-lg border border-slate-300 bg-white text-xs font-medium text-[#0B1B2B] focus:outline-none focus:border-[#14A8FF]"
              >
                <option value="Económica">{t('Econ.', 'Econ.')}</option>
                <option value="Económica Premium">Prem.</option>
                <option value="Executiva">{t('Exec.', 'Bus.')}</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            {t('Rota selecionada:', 'Selected route:')}{' '}
            <strong className="text-[#0B1B2B]">
              {originLabel?.city} ({originCode})
            </strong>{' '}
            →{' '}
            <strong className="text-[#0B1B2B]">
              {destLabel?.city} ({destinationCode})
            </strong>
          </p>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Search className="w-4 h-4" />
            {t('Pesquisar Voos', 'Search Flights')}
          </button>
        </div>
      </form>

      {hasSearched && (
        <div
          aria-live="polite"
          className="mt-4 bg-white rounded-2xl border border-slate-200 shadow-lg p-5 sm:p-6 text-[#0B1B2B]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-[#0B1B2B]">
                {t('Resultados Estimados:', 'Estimated Results:')} {originLabel?.city} ({originCode}) →{' '}
                {destLabel?.city} ({destinationCode})
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                {tripType === 'roundtrip'
                  ? `${t('Ida', 'Depart')} ${departureDate} · ${t('Volta', 'Return')} ${returnDate}`
                  : `${t('Só ida', 'One way')} ${departureDate}`}{' '}
                · {passengers} {passengers === 1 ? t('passageiro', 'passenger') : t('passageiros', 'passengers')} ·{' '}
                {cabinClass}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setHasSearched(false)}
              className="text-xs font-medium text-slate-500 hover:text-[#0B1B2B] self-start sm:self-center cursor-pointer"
            >
              {t('Limpar resultados', 'Clear results')}
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {searchMatches.map((route) => {
              const cabinMult =
                cabinClass === 'Executiva' ? 2.35 : cabinClass === 'Económica Premium' ? 1.45 : 1;
              const estimatedPerPax = Math.round(route.startingPriceMzn * cabinMult);
              const totalEstimated = estimatedPerPax * passengers;

              return (
                <div
                  key={route.id}
                  className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#0B1B2B]">
                      <span className="tabular-nums">
                        {route.originCode} → {route.destinationCode}
                      </span>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span>{route.airlines.join(' / ')}</span>
                    </div>
                    <div className="text-xs text-slate-600 flex flex-wrap items-center gap-2">
                      <span className="tabular-nums">
                        {t('Duração média:', 'Avg duration:')} {route.duration}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{route.baggageIncluded}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#14A8FF] font-medium">{route.frequency}</span>
                    </div>
                    <p className="text-xs text-slate-500">{route.highlightNote}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
                    <div className="text-left sm:text-right">
                      <div className="text-xs text-slate-500">{t('Tarifa estimada total', 'Estimated total fare')}</div>
                      <div className="text-lg font-bold text-[#0B1B2B] tabular-nums">
                        {t('Desde', 'From')} {formatMzn(totalEstimated)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectForQuote({
                          origin: `${originLabel?.city || originCode} (${originCode})`,
                          destination: `${destLabel?.city || destinationCode} (${destinationCode})`,
                          departureDate,
                          returnDate: tripType === 'roundtrip' ? returnDate : '',
                          passengers,
                          cabinClass,
                        })
                      }
                      className="px-4 py-2.5 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t('Bloquear Tarifa / Cotar', 'Hold Fare / Quote')}
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        t(
                          `Olá Dolphin Viagens! Pesquisei voo ${originCode} → ${destinationCode} para ${departureDate}${tripType === 'roundtrip' ? ` a ${returnDate}` : ''}, ${passengers} pax (${cabinClass}). Gostaria de confirmar a melhor tarifa.`,
                          `Hello Dolphin Viagens! I searched for flight ${originCode} → ${destinationCode} on ${departureDate}${tripType === 'roundtrip' ? ` to ${returnDate}` : ''}, ${passengers} pax (${cabinClass}). Please confirm the best available fare.`,
                        ),
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('whatsapp_click', {source: 'flight_search_result'})}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#14A8FF] text-[#14A8FF] hover:bg-[#14A8FF] hover:text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
