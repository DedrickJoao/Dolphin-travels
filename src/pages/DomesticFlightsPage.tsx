import {ChevronDown, Plane} from 'lucide-react';
import {useState} from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import QuoteForm, {type QuotePrefill} from '../components/QuoteForm';
import {DOMESTIC_ROUTES, formatMzn} from '../data/travelData';
import {useSeo} from '../lib/seo';

const DOMESTIC_FAQS = [
  {
    question: 'Quais são as principais rotas de voos nacionais a partir de Maputo?',
    answer:
      'Operamos emissões diárias a partir de Maputo para Beira, Nampula, Pemba, Vilankulo, Tete, Quelimane, Chimoio, Lichinga e Nacala, com a LAM e companhias regionais parceiras.',
  },
  {
    question: 'Qual a antecedência recomendada para comprar bilhetes domésticos em Moçambique?',
    answer:
      'Para obter as tarifas mais económicas em passagens nacionais, recomendamos reservar entre 14 e 30 dias antes do embarque. Para deslocações urgentes no próprio dia, garantimos emissão imediata.',
  },
  {
    question: 'Quanta bagagem está incluída nos bilhetes domésticos?',
    answer:
      'A maioria das tarifas regulares inclui 20 kg a 23 kg de bagagem de porão e 7 kg de bagagem de mão. Confirmamos sempre a franquia exata antes da emissão.',
  },
  {
    question: 'Como posso pagar e receber o meu bilhete nacional?',
    answer:
      'Aceitamos transferência bancária, pagamento presencial na nossa agência na Baixa de Maputo e cartões selecionados. O bilhete eletrónico é enviado em minutos por e-mail e WhatsApp.',
  },
];

export default function DomesticFlightsPage() {
  const [selectedPrefill, setSelectedPrefill] = useState<QuotePrefill>({
    origin: 'Maputo (MPM)',
    destination: 'Beira (BEW)',
  });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSeo({
    title: 'Voos Nacionais em Moçambique | Bilhetes Domésticos desde Maputo — Dolphin Viagens',
    description:
      'Reserve voos Maputo para Beira, Nampula, Pemba, Vilankulo, Tete e Quelimane. Bilhetes domésticos e passagens nacionais com emissão rápida.',
    canonicalPath: '/voos-nacionais',
    keywords: [
      'Voos Maputo',
      'Bilhetes domésticos',
      'Passagens nacionais',
      'Voos Nacionais Moçambique',
      'Voos Maputo Beira Nampula Pemba',
    ],
    breadcrumbs: [
      {name: 'Início', url: '/'},
      {name: 'Voos Nacionais', url: '/voos-nacionais'},
    ],
    faqs: DOMESTIC_FAQS,
  });

  return (
    <main>
      {/* Header */}
      <section className="bg-[#0B1B2B] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              {name: 'Início', url: '/'},
              {name: 'Voos Nacionais', url: '/voos-nacionais'},
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Voos Nacionais e Bilhetes Domésticos em Moçambique
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Passagens nacionais com saída de Maputo para Beira, Nampula, Pemba, Vilankulo, Tete e Quelimane. Emissão rápida para viajantes individuais e contas corporativas.
            </p>
          </div>
        </div>
      </section>

      {/* Domestic Routes Table */}
      <section className="py-14 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#428386] mb-1.5">Malha Aérea Nacional</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2B]">
              Voos Maputo e Ligações Domésticas Frequentes
            </h2>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-4">Rota</th>
                  <th className="py-3.5 px-4">Companhias</th>
                  <th className="py-3.5 px-4">Duração</th>
                  <th className="py-3.5 px-4">Frequência</th>
                  <th className="py-3.5 px-4">Tarifa Estimada</th>
                  <th className="py-3.5 px-4 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {DOMESTIC_ROUTES.map((route) => (
                  <tr key={route.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-bold text-[#0B1B2B] flex items-center gap-2">
                        <Plane className="w-4 h-4 text-[#14A8FF] shrink-0" />
                        <span>
                          {route.originCity} ({route.originCode}) → {route.destinationCity} ({route.destinationCode})
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{route.highlightNote}</div>
                    </td>
                    <td className="py-4 px-4 text-slate-700">{route.airlines.join(', ')}</td>
                    <td className="py-4 px-4 text-slate-700 tabular-nums">{route.duration}</td>
                    <td className="py-4 px-4 text-slate-700">{route.frequency}</td>
                    <td className="py-4 px-4 font-bold text-[#0B1B2B] tabular-nums">
                      Desde {formatMzn(route.startingPriceMzn)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <a
                        href="#cotacao-nacional"
                        onClick={() =>
                          setSelectedPrefill({
                            origin: `${route.originCity} (${route.originCode})`,
                            destination: `${route.destinationCity} (${route.destinationCode})`,
                          })
                        }
                        className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        Pedir Cotação
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ + Quote Form Split */}
      <section id="cotacao-nacional" className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Specific FAQ */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#428386] mb-1.5">Perguntas Frequentes</p>
              <h2 className="text-2xl font-bold text-[#0B1B2B]">
                Dúvidas sobre Bilhetes Domésticos em Moçambique
              </h2>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
              {DOMESTIC_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="p-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left font-semibold text-sm text-[#0B1B2B] cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Domestic Quote Form */}
          <div className="lg:col-span-6">
            <QuoteForm
              prefill={selectedPrefill}
              source="voos_nacionais"
              title="Cotação de Voos Nacionais"
              subtitle="Indique o trajeto doméstico e receba os horários disponíveis com tarifa final."
            />
          </div>
        </div>
      </section>
    </main>
  );
}
