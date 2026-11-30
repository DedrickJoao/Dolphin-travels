import {Calendar, Check, MapPin, X} from 'lucide-react';
import {useMemo, useState} from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import DestinationImage from '../components/DestinationImage';
import QuoteForm from '../components/QuoteForm';
import {TOUR_PACKAGES, type TourPackage, formatMzn} from '../data/travelData';
import {useLanguage} from '../lib/i18n';
import {useSeo} from '../lib/seo';

const CATEGORIES: Array<'Todos' | TourPackage['category']> = [
  'Todos',
  'Praia & Ilhas',
  'Internacional',
  'Safari & Natureza',
  'Corporativo',
];

export default function PackagesPage() {
  const {t} = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | TourPackage['category']>('Todos');
  const [maxPriceMzn, setMaxPriceMzn] = useState<number>(120000);
  const [activePackage, setActivePackage] = useState<TourPackage | null>(null);

  useSeo({
    title: t(
      'Pacotes Turísticos em Moçambique e Internacionais | Dolphin Viagens',
      'Holiday & Tour Packages in Mozambique & Abroad | Dolphin Viagens',
    ),
    description: t(
      'Pacotes turísticos completos com voos, hotéis e transfers: Bazaruto, Gorongosa, Dubai, Lisboa, Joanesburgo e Londres.',
      'All-inclusive holiday packages with flights, hotels, and transfers: Bazaruto, Gorongosa, Dubai, Lisbon, Johannesburg, and London.',
    ),
    canonicalPath: '/pacotes-turisticos',
    breadcrumbs: [
      {name: t('Início', 'Home'), url: '/'},
      {name: t('Pacotes Turísticos', 'Tour Packages'), url: '/pacotes-turisticos'},
    ],
  });

  const filteredPackages = useMemo(() => {
    return TOUR_PACKAGES.filter((pkg) => {
      const catMatch = selectedCategory === 'Todos' || pkg.category === selectedCategory;
      const priceMatch = pkg.priceMzn <= maxPriceMzn;
      return catMatch && priceMatch;
    });
  }, [selectedCategory, maxPriceMzn]);

  function translateCat(cat: 'Todos' | TourPackage['category']) {
    if (cat === 'Todos') return t('Todos', 'All');
    if (cat === 'Praia & Ilhas') return t('Praia & Ilhas', 'Beach & Islands');
    if (cat === 'Internacional') return t('Internacional', 'International');
    if (cat === 'Safari & Natureza') return t('Safari & Natureza', 'Safari & Nature');
    if (cat === 'Corporativo') return t('Corporativo', 'Corporate');
    return cat;
  }

  return (
    <main>
      <section className="bg-[#0B1B2B] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              {name: t('Início', 'Home'), url: '/'},
              {name: t('Pacotes Turísticos', 'Tour Packages'), url: '/pacotes-turisticos'},
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              {t('Pacotes Turísticos Completos com Voos e Alojamento', 'Complete Tour Packages with Flights & Stays')}
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              {t(
                'Roteiros selecionados em Moçambique e no estrangeiro com passagens aéreas, hotéis verificados, transfers e apoio local.',
                'Curated itineraries in Mozambique and abroad with return flights, verified hotels, transfers, and dedicated local support.',
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-lg">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-[#14A8FF] text-white'
                    : 'text-slate-600 hover:text-[#0B1B2B] hover:bg-slate-50'
                }`}
              >
                {translateCat(category)}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="pkg-budget" className="text-xs font-semibold text-slate-600 whitespace-nowrap">
              {t('Orçamento máximo:', 'Max budget:')}
            </label>
            <select
              id="pkg-budget"
              value={maxPriceMzn}
              onChange={(e) => setMaxPriceMzn(Number(e.target.value))}
              className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#0B1B2B] tabular-nums"
            >
              <option value={120000}>{t('Todos os valores', 'All budgets')}</option>
              <option value={50000}>{t('Até 50.000 MZN', 'Up to 50,000 MZN')}</option>
              <option value={90000}>{t('Até 90.000 MZN', 'Up to 90,000 MZN')}</option>
            </select>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPackages.length === 0 ? (
            <div className="p-10 text-center border border-slate-200 rounded-xl bg-slate-50 space-y-3">
              <p className="text-base font-semibold text-[#0B1B2B]">
                {t('Nenhum pacote encontrado para este filtro.', 'No packages found for this filter.')}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Todos');
                  setMaxPriceMzn(120000);
                }}
                className="px-4 py-2 rounded-lg bg-[#14A8FF] text-white text-xs font-semibold cursor-pointer"
              >
                {t('Repor filtros', 'Reset filters')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredPackages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
                >
                  <DestinationImage
                    src={pkg.image}
                    alt={pkg.title}
                    label={pkg.location}
                    accentColor="#14A8FF"
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <div className="text-xs text-[#14A8FF] font-semibold">
                        {translateCat(pkg.category)} <span aria-hidden="true">·</span> {pkg.duration}
                      </div>
                      <h2 className="text-lg font-bold text-[#0B1B2B]">{pkg.title}</h2>
                      <p className="text-xs text-slate-500 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{pkg.location}</span>
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed">{pkg.summary}</p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-3">
                      <div>
                        <div className="text-xs text-slate-500">{pkg.priceNote}</div>
                        <div className="text-xl font-bold text-[#0B1B2B] tabular-nums mt-0.5">
                          {formatMzn(pkg.priceMzn)}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActivePackage(pkg)}
                        className="w-full py-2.5 px-4 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        {t('Ver Detalhes, Galeria e Reservar', 'View Details, Gallery & Book')}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {activePackage && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1B2B]/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={activePackage.title}
        >
          <div className="relative w-full max-w-4xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-8">
            <button
              type="button"
              onClick={() => setActivePackage(null)}
              aria-label={t('Fechar detalhes do pacote', 'Close package details')}
              className="absolute right-4 top-4 z-10 w-10 h-10 rounded-lg bg-white/95 border border-slate-200 text-slate-700 hover:text-[#0B1B2B] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 p-6 sm:p-8 space-y-6 bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-200">
                <DestinationImage
                  src={activePackage.image}
                  alt={activePackage.title}
                  label={activePackage.location}
                  accentColor="#14A8FF"
                  className="w-full h-56 object-cover rounded-xl"
                />

                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#14A8FF]">
                    {translateCat(activePackage.category)} <span aria-hidden="true">·</span> {activePackage.duration}
                  </div>
                  <h2 className="text-2xl font-bold text-[#0B1B2B]">{activePackage.title}</h2>
                  <p className="text-xl font-bold text-[#14A8FF] tabular-nums">
                    {formatMzn(activePackage.priceMzn)}
                  </p>
                  <p className="text-xs text-slate-500">{activePackage.priceNote}</p>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#0B1B2B] mb-2.5">
                    {t('O que está incluído', 'What is included')}
                  </h3>
                  <ul className="space-y-2">
                    {activePackage.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-4 h-4 text-[#14A8FF] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#0B1B2B] mb-2.5">
                    {t('Resumo do Itinerário', 'Itinerary Summary')}
                  </h3>
                  <ul className="space-y-2">
                    {activePackage.itinerary.map((step) => (
                      <li key={step} className="flex items-start gap-2 text-xs text-slate-600">
                        <Calendar className="w-3.5 h-3.5 text-[#14A8FF] shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8">
                <QuoteForm
                  compact
                  source={`package_${activePackage.id}`}
                  prefill={{packageName: activePackage.title}}
                  title={t('Formulário de Reserva do Pacote', 'Package Booking Form')}
                  subtitle={t(
                    'Confirme a disponibilidade para as suas datas preferidas.',
                    'Confirm availability for your preferred dates.',
                  )}
                  onSuccessClose={() => setActivePackage(null)}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
