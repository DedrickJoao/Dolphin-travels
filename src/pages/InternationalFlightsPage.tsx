import {ArrowRight, ShieldCheck} from 'lucide-react';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import DestinationImage from '../components/DestinationImage';
import QuoteForm, {type QuotePrefill} from '../components/QuoteForm';
import {INTERNATIONAL_ROUTES, formatMzn} from '../data/travelData';
import {useLanguage} from '../lib/i18n';
import {useSeo} from '../lib/seo';

export default function InternationalFlightsPage() {
  const {t} = useLanguage();
  const [selectedPrefill, setSelectedPrefill] = useState<QuotePrefill>({
    origin: 'Maputo (MPM)',
    destination: 'Lisboa (LIS)',
  });

  useSeo({
    title: t(
      'Voos Internacionais | Bilhetes e Passagens Aéreas Baratas — Dolphin Viagens',
      'International Flights | Best Airfares from Mozambique — Dolphin Viagens',
    ),
    description: t(
      'Bilhetes internacionais e voos baratos a partir de Maputo para Lisboa, Joanesburgo, Dubai, Londres, Guangzhou e São Paulo.',
      'International flight tickets from Maputo to Lisbon, Johannesburg, Dubai, London, Guangzhou, and Sao Paulo.',
    ),
    canonicalPath: '/voos-internacionais',
    keywords: [
      'Bilhetes internacionais',
      'Passagens aéreas internacionais',
      'Voos baratos',
      'Voos Maputo Lisboa',
    ],
    breadcrumbs: [
      {name: t('Início', 'Home'), url: '/'},
      {name: t('Voos Internacionais', 'International Flights'), url: '/voos-internacionais'},
    ],
  });

  return (
    <main>
      <section className="bg-[#0B1B2B] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              {name: t('Início', 'Home'), url: '/'},
              {name: t('Voos Internacionais', 'International Flights'), url: '/voos-internacionais'},
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              {t(
                'Voos Internacionais ao Melhor Preço desde Moçambique',
                'International Flights at the Best Price from Mozambique',
              )}
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              {t(
                'Passagens aéreas internacionais para Europa, Médio Oriente, África Austral, Ásia e Américas com apoio completo em conexões, bagagem e documentação de visto.',
                'International airfares to Europe, the Middle East, Southern Africa, Asia, and the Americas with full support on layovers, baggage, and visa documentation.',
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#14A8FF] mb-1.5">
              {t('Corredores Intercontinentais', 'Intercontinental Corridors')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2B]">
              {t('Destinos Internacionais em Destaque', 'Featured International Destinations')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTERNATIONAL_ROUTES.map((route) => (
              <article
                key={route.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <DestinationImage
                  src={route.image}
                  alt={`${route.destinationCity}, ${route.country}`}
                  label={`${route.destinationCity}, ${route.country}`}
                  code={route.destinationCode}
                  accentColor="#14A8FF"
                  className="w-full h-52 object-cover"
                />
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="text-xs text-slate-500">
                      {route.country} <span aria-hidden="true">·</span> {route.duration}{' '}
                      <span aria-hidden="true">·</span> {route.baggageIncluded}
                    </div>
                    <h3 className="text-xl font-bold text-[#0B1B2B]">
                      {route.destinationCity} ({route.destinationCode})
                    </h3>
                    <p className="text-sm text-slate-600">{route.highlightNote}</p>
                    <p className="text-xs text-slate-500">
                      {t('Companhias:', 'Airlines:')} {route.airlines.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-slate-500">{t('Ida e volta desde', 'Round trip from')}</span>
                      <span className="text-lg font-bold text-[#0B1B2B] tabular-nums">
                        {formatMzn(route.startingPriceMzn)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href="#cotacao-internacional"
                        onClick={() =>
                          setSelectedPrefill({
                            origin: `${route.originCity} (${route.originCode})`,
                            destination: `${route.destinationCity} (${route.destinationCode})`,
                          })
                        }
                        className="flex-1 text-center px-4 py-2.5 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        {t('Pedir Cotação', 'Request Quote')}
                      </a>
                      {route.landingSlug && (
                        <Link
                          to={`/lp/${route.landingSlug}`}
                          className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-lg border border-slate-200 hover:border-[#14A8FF] text-xs font-semibold text-slate-700 hover:text-[#14A8FF] transition-colors whitespace-nowrap"
                        >
                          {t('Detalhes', 'Details')}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="cotacao-internacional" className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#14A8FF]">
              <ShieldCheck className="w-4 h-4" />
              {t('Consultoria de Trânsito e Vistos', 'Transit & Visa Advisory')}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2B]">
              {t('Viaje para o estrangeiro sem surpresas no check-in', 'Travel abroad with zero check-in surprises')}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t(
                'Antes de emitir o seu bilhete internacional, validamos os requisitos de trânsito aeroportuário, validade mínima de passaporte e seguro de viagem obrigatório.',
                'Before ticketing your international flight, we check airport transit rules, passport validity requirements, and mandatory travel insurance.',
              )}
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700 pt-2">
              <li>· {t('Declarações oficiais de pré-reserva aérea para pedidos de visto', 'Official flight itinerary holds for visa applications')}</li>
              <li>· {t('Comparação transparente de escalas curtas vs. tarifas económicas', 'Transparent comparison of short layovers vs. economy fares')}</li>
              <li>· {t('Emissão corporativa com fatura e recibo em Moçambique', 'Corporate invoicing and receipts in Mozambique')}</li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm
              prefill={selectedPrefill}
              source="voos_internacionais"
              title={t('Solicitar Cotação Internacional', 'Request International Flight Quote')}
              subtitle={t(
                'Receba até 3 alternativas de companhias aéreas para as suas datas.',
                'Receive up to 3 airline itinerary options for your travel dates.',
              )}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
