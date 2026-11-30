import {ArrowRight, CheckCircle2, Clock, Headphones, ShieldCheck, Star} from 'lucide-react';
import {Link} from 'react-router-dom';
import DestinationImage from '../components/DestinationImage';
import FlightSearchEngine from '../components/FlightSearchEngine';
import QuoteForm, {type QuotePrefill} from '../components/QuoteForm';
import {
  DOMESTIC_ROUTES,
  IMAGES,
  INTERNATIONAL_ROUTES,
  PARTNER_AIRLINES,
  TESTIMONIALS,
  buildWhatsAppUrl,
  formatMzn,
} from '../data/travelData';
import {useLanguage} from '../lib/i18n';
import {useSeo} from '../lib/seo';
import {trackEvent} from '../lib/tracking';

interface HomePageProps {
  onOpenQuoteModal: (prefill?: QuotePrefill) => void;
}

export default function HomePage({onOpenQuoteModal}: HomePageProps) {
  const {t} = useLanguage();

  useSeo({
    title: t(
      'Dolphin Viagens | Bilhetes Aéreos Nacionais e Internacionais em Maputo',
      'Dolphin Viagens | Domestic & International Flight Tickets in Maputo',
    ),
    description: t(
      'Bilhetes aéreos nacionais e internacionais ao melhor preço em Moçambique. Descubra Moçambique e o Mundo com a Dolphin.',
      'Domestic and international flight tickets at the best price in Mozambique. Discover Mozambique and the World with Dolphin.',
    ),
    canonicalPath: '/',
    keywords: [
      'Bilhetes Aéreos Mozambique',
      'Agência de Viagens Maputo',
      'Passagens Aéreas',
      'Voos Internacionais',
      'Voos Nacionais',
      'Bilhetes Baratos',
      'Reserva de Voos',
      'Turismo em Moçambique',
    ],
  });

  const advantages = [
    {
      index: '01',
      title: t('Atendimento personalizado', 'Personalized service'),
      description: t(
        'Consultores em Maputo dedicados a otimizar escalas, franquias de bagagem e requisitos de visto para cada viajante ou empresa.',
        'Consultants in Maputo dedicated to optimizing layovers, baggage allowances, and visa requirements for every traveler or company.',
      ),
      icon: CheckCircle2,
    },
    {
      index: '02',
      title: t('Emissão rápida IATA', 'Fast IATA ticketing'),
      description: t(
        'Agência acreditada pela IATA com comparação direta no sistema GDS e emissão imediata do bilhete eletrónico por e-mail e WhatsApp.',
        'IATA-accredited agency offering direct GDS fare comparison and instant e-ticket issuance via email and WhatsApp.',
      ),
      icon: Clock,
    },
    {
      index: '03',
      title: t('Suporte 24 horas', '24-hour support'),
      description: t(
        'Linha contínua de assistência para remarcações urgentes, cancelamentos de companhias aéreas ou alterações de itinerário em viagem.',
        'Round-the-clock assistance for urgent rebookings, airline schedule changes, or itinerary adjustments while traveling.',
      ),
      icon: Headphones,
    },
    {
      index: '04',
      title: t('Melhor preço garantido', 'Best price guaranteed'),
      description: t(
        'Acesso a tarifas negociadas em companhias nacionais e internacionais sem taxas ocultas no fecho da reserva.',
        'Access to negotiated fares across domestic and international airlines with zero hidden booking fees.',
      ),
      icon: ShieldCheck,
    },
  ];

  const featuredInternational = INTERNATIONAL_ROUTES.slice(0, 4);
  const featuredDomestic = DOMESTIC_ROUTES.slice(0, 3);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-[#0B1B2B] text-white overflow-hidden">
        <img
          src={IMAGES.heroAviation}
          alt={t(
            'Avião comercial moderno sobrevoando a costa tropical ao pôr do sol',
            'Modern commercial airliner flying above tropical coastline at sunset',
          )}
          referrerPolicy="no-referrer"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0B1B2B]/80 via-[#0B1B2B]/65 to-[#0B1B2B]/90"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24 space-y-10">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs sm:text-sm font-semibold text-[#14A8FF] tracking-wide">
              {t(
                'Agência Acreditada IATA · Descubra Moçambique e o Mundo com a Dolphin',
                'IATA Accredited Agency · Discover Mozambique and the World with Dolphin',
              )}
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.12] tracking-tight text-white">
              {t(
                'Bilhetes Aéreos Nacionais e Internacionais ao Melhor Preço',
                'Domestic and International Flight Tickets at the Best Price',
              )}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              {t(
                'Encontre os melhores voos, faça reservas rápidas e viaje com confiança.',
                'Find the best flights, make fast reservations, and travel with confidence.',
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#pesquisar-voos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                {t('Pesquisar Voos', 'Search Flights')}
              </a>
              <button
                type="button"
                onClick={() => onOpenQuoteModal()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('Pedir Cotação', 'Request Quote')}
              </button>
            </div>
          </div>

          <FlightSearchEngine onSelectForQuote={(prefill) => onOpenQuoteModal(prefill)} />
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#14A8FF] mb-2">
              {t('Porque escolher a Dolphin Viagens', 'Why choose Dolphin Viagens')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2B]">
              {t(
                'Emissão profissional e acompanhamento completo antes, durante e após o voo',
                'Professional ticketing and end-to-end support before, during, and after your flight',
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((adv) => {
              const Icon = adv.icon;
              return (
                <div key={adv.index} className="pt-5 border-t border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#14A8FF] tabular-nums">
                      {adv.index}.
                    </span>
                    <Icon className="w-5 h-5 text-[#14A8FF]" />
                  </div>
                  <h3 className="text-base font-bold text-[#0B1B2B]">{adv.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{adv.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#14A8FF] mb-2">
                {t('Destinos Populares', 'Popular Destinations')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2B]">
                {t(
                  'Rotas internacionais e nacionais mais procuradas a partir de Maputo',
                  'Most requested international and domestic routes from Maputo',
                )}
              </h2>
            </div>
            <Link
              to="/voos-internacionais"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14A8FF] hover:text-[#0B84D1] whitespace-nowrap"
            >
              {t('Ver todas as rotas internacionais', 'View all international routes')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Marquee Destination Card */}
            <article className="md:col-span-2 bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col sm:flex-row">
              <div className="sm:w-1/2 relative">
                <DestinationImage
                  src={IMAGES.lisbon}
                  alt={t('Lisboa com elétrico histórico e vista para o rio Tejo', 'Lisbon historic tram overlooking Tagus River')}
                  label={t('Lisboa, Portugal', 'Lisbon, Portugal')}
                  code="LIS"
                  className="w-full h-64 sm:h-full object-cover"
                />
              </div>
              <div className="sm:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="text-xs text-slate-500">
                    {t('Europa · Voos Diretos e Escalas · Maputo → Lisboa', 'Europe · Direct & Connecting Flights · Maputo → Lisbon')}
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1B2B]">
                    {t('Bilhetes para Lisboa (LIS)', 'Flights to Lisbon (LIS)')}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t(
                      'Ligações diretas TAP Air Portugal e opções económicas com bagagem de porão incluída e declaração para visto Schengen.',
                      'Direct TAP Air Portugal connections and budget options with checked baggage included and Schengen visa reservation support.',
                    )}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-slate-500">{t('Tarifas a partir de', 'Fares starting from')}</div>
                    <div className="text-lg font-bold text-[#0B1B2B] tabular-nums">
                      {formatMzn(48900)}
                    </div>
                  </div>
                  <Link
                    to="/lp/bilhetes-lisboa"
                    className="px-4 py-2.5 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    {t('Ver Tarifas', 'View Fares')}
                  </Link>
                </div>
              </div>
            </article>

            {/* Mozambique Coast Card */}
            <article className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
              <DestinationImage
                src={IMAGES.mozambiqueCoast}
                alt={t('Praias azul-turquesa de Vilankulo e Arquipélago de Bazaruto', 'Turquoise beaches of Vilankulo and Bazaruto Archipelago')}
                label="Vilankulo & Bazaruto"
                code="VNX"
                className="w-full h-52 object-cover"
              />
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="text-xs text-slate-500">
                    {t('Turismo em Moçambique · 1h 15m de voo', 'Tourism in Mozambique · 1h 15m flight')}
                  </div>
                  <h3 className="text-lg font-bold text-[#0B1B2B]">Vilankulo & Bazaruto</h3>
                  <p className="text-sm text-slate-600">
                    {t(
                      'Voos domésticos rápidos ou pacotes completos com lodge frente ao mar.',
                      'Fast domestic flights or all-inclusive beachfront lodge packages.',
                    )}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#0B1B2B] tabular-nums">
                    {t('Desde', 'From')} {formatMzn(10600)}
                  </span>
                  <Link
                    to="/voos-nacionais"
                    className="text-xs font-semibold text-[#14A8FF] hover:text-[#0B84D1]"
                  >
                    {t('Voos Nacionais →', 'Domestic Flights →')}
                  </Link>
                </div>
              </div>
            </article>

            {featuredInternational.slice(1).map((route) => (
              <article
                key={route.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <DestinationImage
                  src={route.image}
                  alt={`${route.destinationCity}, ${route.country}`}
                  label={route.destinationCity}
                  code={route.destinationCode}
                  className="w-full h-52 object-cover"
                />
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="text-xs text-slate-500">
                      {route.country} <span aria-hidden="true">·</span> {route.duration}
                    </div>
                    <h3 className="text-lg font-bold text-[#0B1B2B]">
                      Maputo → {route.destinationCity}
                    </h3>
                    <p className="text-sm text-slate-600">{route.highlightNote}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs text-slate-500">{t('Desde', 'From')}</div>
                      <div className="text-base font-bold text-[#0B1B2B] tabular-nums">
                        {formatMzn(route.startingPriceMzn)}
                      </div>
                    </div>
                    <Link
                      to={route.landingSlug ? `/lp/${route.landingSlug}` : '/voos-internacionais'}
                      className="px-4 py-2 rounded-lg border border-slate-200 hover:border-[#14A8FF] hover:text-[#14A8FF] text-xs font-semibold text-[#0B1B2B] transition-colors whitespace-nowrap"
                    >
                      {t('Cotar Voo', 'Quote Flight')}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <h3 className="text-base font-bold text-[#0B1B2B]">
                {t('Principais Ligações Domésticas em Moçambique', 'Key Domestic Connections in Mozambique')}
              </h3>
              <Link
                to="/voos-nacionais"
                className="text-xs font-semibold text-[#14A8FF] hover:text-[#0B84D1]"
              >
                {t('Consultar todas as rotas nacionais →', 'Explore all domestic routes →')}
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {featuredDomestic.map((dom) => (
                <div key={dom.id} className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-bold text-[#0B1B2B]">
                      {dom.originCity} → {dom.destinationCity}
                    </div>
                    <div className="text-xs text-slate-500 tabular-nums">
                      {dom.airlines.join(' · ')} · {dom.duration}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuoteModal({
                        origin: `${dom.originCity} (${dom.originCode})`,
                        destination: `${dom.destinationCity} (${dom.destinationCode})`,
                      })
                    }
                    className="text-right shrink-0 cursor-pointer group"
                  >
                    <div className="text-sm font-bold text-[#14A8FF] group-hover:underline tabular-nums">
                      {formatMzn(dom.startingPriceMzn)}
                    </div>
                    <div className="text-[11px] text-slate-500">{t('Pedir cotação', 'Request quote')}</div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partner Airlines */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-slate-500 text-center mb-6">
            {t(
              'Companhias Aéreas Parceiras e Redes Globais Emitidas pela Dolphin Viagens',
              'Partner Airlines and Global Carriers Issued by Dolphin Viagens',
            )}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 items-center text-center">
            {PARTNER_AIRLINES.map((airline) => (
              <div
                key={airline}
                className="py-3 px-4 rounded-lg border border-slate-100 bg-slate-50/70 text-xs sm:text-sm font-semibold text-slate-700"
              >
                {airline}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#14A8FF] mb-2">
              {t('Confiança Comprovada', 'Verified Client Trust')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2B]">
              {t(
                'O que dizem viajantes e empresas que emitem bilhetes connosco',
                'What travelers and corporate teams say about booking with us',
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.name}
                className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[#14A8FF]" aria-label="5/5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">“{item.quote}”</p>
                </div>
                <footer className="pt-4 border-t border-slate-200/80">
                  <div className="text-sm font-bold text-[#0B1B2B]">{item.name}</div>
                  <div className="text-xs text-slate-500">
                    {item.role} · {item.company}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA + Quote Section */}
      <section id="cotacao-home" className="py-16 lg:py-20 bg-[#0B1B2B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold text-[#14A8FF]">
              {t('Descubra Moçambique e o Mundo com a Dolphin', 'Discover Mozambique and the World with Dolphin')}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold leading-tight text-white">
              {t(
                'Pronto para confirmar o seu próximo voo com tarifa garantida?',
                'Ready to lock in your next flight at a guaranteed fare?',
              )}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t(
                'Solicite a sua cotação personalizada sem compromisso. A nossa equipa na Av. da Marginal compara múltiplas companhias aéreas e envia o melhor itinerário em poucos minutos.',
                'Request a custom quote with no obligation. Our Maputo team compares multiple airlines and delivers your best itinerary within minutes.',
              )}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(
                  t(
                    'Olá Dolphin Viagens! Preciso de uma cotação de voo.',
                    'Hello Dolphin Viagens! I need a flight quote.',
                  ),
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', {location: 'home_final_cta'})}
                className="px-5 py-3 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-sm font-semibold transition-colors"
              >
                {t('Falar no WhatsApp Agora', 'Chat on WhatsApp Now')}
              </a>
              <Link
                to="/pacotes-turisticos"
                className="px-5 py-3 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white text-sm font-semibold transition-colors"
              >
                {t('Explorar Pacotes Turísticos', 'Explore Tour Packages')}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm source="home_bottom_cta" />
          </div>
        </div>
      </section>
    </main>
  );
}
