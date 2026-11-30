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
import {useSeo} from '../lib/seo';
import {trackEvent} from '../lib/tracking';

interface HomePageProps {
  onOpenQuoteModal: (prefill?: QuotePrefill) => void;
}

const ADVANTAGES = [
  {
    index: '01',
    title: 'Atendimento personalizado',
    description:
      'Consultores em Maputo dedicados a otimizar escalas, franquias de bagagem e requisitos de visto para cada viajante ou empresa.',
    icon: CheckCircle2,
  },
  {
    index: '02',
    title: 'Emissão rápida',
    description:
      'Comparação direta no sistema GDS e emissão imediata do bilhete eletrónico com confirmação enviada por e-mail e WhatsApp.',
    icon: Clock,
  },
  {
    index: '03',
    title: 'Suporte 24 horas',
    description:
      'Linha contínua de assistência para remarcações urgentes, cancelamentos de companhias aéreas ou alterações de itinerário em viagem.',
    icon: Headphones,
  },
  {
    index: '04',
    title: 'Melhor preço garantido',
    description:
      'Acesso a tarifas negociadas em companhias nacionais e internacionais sem taxas ocultas no fecho da reserva.',
    icon: ShieldCheck,
  },
];

export default function HomePage({onOpenQuoteModal}: HomePageProps) {
  useSeo({
    title: 'Dolphin Viagens | Bilhetes Aéreos Nacionais e Internacionais em Maputo',
    description:
      'Bilhetes aéreos nacionais e internacionais ao melhor preço em Moçambique. Pesquise voos, peça cotação rápida e viaje com confiança com a Dolphin Viagens.',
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

  const featuredInternational = INTERNATIONAL_ROUTES.slice(0, 4);
  const featuredDomestic = DOMESTIC_ROUTES.slice(0, 3);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-[#0B1B2B] text-white overflow-hidden">
        <img
          src={IMAGES.heroAviation}
          alt="Avião comercial moderno sobrevoando a costa tropical ao pôr do sol"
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
            <p className="text-xs sm:text-sm font-medium text-[#14A8FF] tracking-wide">
              Dolphin Viagens, Turismo e Serviços · Maputo, Moçambique
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.12] tracking-tight text-white">
              Bilhetes Aéreos Nacionais e Internacionais ao Melhor Preço
            </h1>
            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              Encontre os melhores voos, faça reservas rápidas e viaje com confiança.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#pesquisar-voos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Pesquisar Voos
              </a>
              <button
                type="button"
                onClick={() => onOpenQuoteModal()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Pedir Cotação
              </button>
            </div>
          </div>

          {/* Integrated Flight Search Engine */}
          <FlightSearchEngine onSelectForQuote={(prefill) => onOpenQuoteModal(prefill)} />
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#428386] mb-2">
              Porque escolher a Dolphin Viagens
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2B]">
              Emissão profissional e acompanhamento completo antes, durante e após o voo
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ADVANTAGES.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.index}
                  className="pt-5 border-t border-slate-200 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#428386] tabular-nums">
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

      {/* Popular Destinations (Bento Grid) */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#428386] mb-2">Destinos Populares</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2B]">
                Rotas internacionais e nacionais mais procuradas a partir de Maputo
              </h2>
            </div>
            <Link
              to="/voos-internacionais"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14A8FF] hover:text-[#0B84D1] whitespace-nowrap"
            >
              Ver todas as rotas internacionais
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Marquee Destination Card */}
            <article className="md:col-span-2 bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col sm:flex-row">
              <div className="sm:w-1/2 relative">
                <DestinationImage
                  src={IMAGES.lisbon}
                  alt="Lisboa com elétrico histórico e vista para o rio Tejo"
                  label="Lisboa, Portugal"
                  code="LIS"
                  className="w-full h-64 sm:h-full object-cover"
                />
              </div>
              <div className="sm:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="text-xs text-slate-500">
                    Europa <span aria-hidden="true">·</span> Voos Diretos e Escalas <span aria-hidden="true">·</span> Maputo → Lisboa
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1B2B]">
                    Bilhetes para Lisboa (LIS)
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Ligações diretas TAP Air Portugal e opções económicas com bagagem de porão incluída e declaração para visto Schengen.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-slate-500">Tarifas a partir de</div>
                    <div className="text-lg font-bold text-[#0B1B2B] tabular-nums">
                      {formatMzn(48900)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to="/lp/bilhetes-lisboa"
                      className="px-4 py-2.5 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      Ver Tarifas
                    </Link>
                  </div>
                </div>
              </div>
            </article>

            {/* Mozambique Coast Card */}
            <article className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
              <DestinationImage
                src={IMAGES.mozambiqueCoast}
                alt="Praias azul-turquesa de Vilankulo e Arquipélago de Bazaruto em Moçambique"
                label="Vilankulo & Bazaruto"
                code="VNX"
                className="w-full h-52 object-cover"
              />
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="text-xs text-slate-500">
                    Turismo em Moçambique <span aria-hidden="true">·</span> 1h 15m de voo
                  </div>
                  <h3 className="text-lg font-bold text-[#0B1B2B]">Vilankulo & Bazaruto</h3>
                  <p className="text-sm text-slate-600">
                    Voos domésticos rápidos ou pacotes completos com lodge frente ao mar.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#0B1B2B] tabular-nums">
                    Desde {formatMzn(10600)}
                  </span>
                  <Link
                    to="/voos-nacionais"
                    className="text-xs font-semibold text-[#14A8FF] hover:text-[#0B84D1]"
                  >
                    Voos Nacionais →
                  </Link>
                </div>
              </div>
            </article>

            {/* Remaining International Cards (JNB, DXB, LHR) */}
            {featuredInternational.slice(1).map((route) => (
              <article
                key={route.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <DestinationImage
                  src={route.image}
                  alt={`Destino ${route.destinationCity}, ${route.country}`}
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
                      <div className="text-xs text-slate-500">Desde</div>
                      <div className="text-base font-bold text-[#0B1B2B] tabular-nums">
                        {formatMzn(route.startingPriceMzn)}
                      </div>
                    </div>
                    <Link
                      to={route.landingSlug ? `/lp/${route.landingSlug}` : '/voos-internacionais'}
                      className="px-4 py-2 rounded-lg border border-slate-200 hover:border-[#14A8FF] hover:text-[#14A8FF] text-xs font-semibold text-[#0B1B2B] transition-colors whitespace-nowrap"
                    >
                      Cotar Voo
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Domestic Quick Strip */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <h3 className="text-base font-bold text-[#0B1B2B]">
                Principais Ligações Domésticas em Moçambique
              </h3>
              <Link
                to="/voos-nacionais"
                className="text-xs font-semibold text-[#428386] hover:text-[#0B1B2B]"
              >
                Consultar todas as rotas nacionais →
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
                    <div className="text-[11px] text-slate-500">Pedir cotação</div>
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
            Companhias Aéreas Parceiras e Redes Globais Emitidas pela Dolphin Viagens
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
            <p className="text-xs font-semibold text-[#428386] mb-2">Confiança Comprovada</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2B]">
              O que dizem viajantes e empresas que emitem bilhetes connosco
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.name}
                className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[#14A8FF]" aria-label="Avaliação 5 estrelas">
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
            <p className="text-xs font-semibold text-[#14A8FF]">Reserva Rápida e Segura</p>
            <h2 className="text-2xl sm:text-4xl font-bold leading-tight text-white">
              Pronto para confirmar o seu próximo voo com tarifa garantida?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Solicite a sua cotação personalizada sem compromisso. A nossa equipa em Maputo compara múltiplas companhias aéreas e envia o melhor itinerário em poucos minutos.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={buildWhatsAppUrl('Olá Dolphin Viagens! Preciso de uma cotação de voo.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', {location: 'home_final_cta'})}
                className="px-5 py-3 rounded-lg bg-[#428386] hover:bg-[#326669] text-white text-sm font-semibold transition-colors"
              >
                Falar no WhatsApp Agora
              </a>
              <Link
                to="/pacotes-turisticos"
                className="px-5 py-3 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white text-sm font-semibold transition-colors"
              >
                Explorar Pacotes Turísticos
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
