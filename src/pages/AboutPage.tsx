import {Award, Building2, Compass, ShieldCheck} from 'lucide-react';
import {Link} from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import DestinationImage from '../components/DestinationImage';
import {IMAGES} from '../data/travelData';
import {useSeo} from '../lib/seo';

const CERTIFICATIONS = [
  {
    code: 'ALVARÁ MICT',
    title: 'Licenciada pelo Ministério da Cultura e Turismo',
    detail: 'Operação legalmente autorizada em todo o território de Moçambique.',
  },
  {
    code: 'GDS GLOBAL',
    title: 'Acesso Direto a Inventário Aéreo Internacional',
    detail: 'Emissão em tempo real em sistemas globais Amadeus e Galileo.',
  },
  {
    code: 'SUPORTE 24/7',
    title: 'Assistência Contínua ao Passageiro',
    detail: 'Acompanhamento de alterações operacionais, escalas e emergências.',
  },
  {
    code: 'CORP TRAVEL',
    title: 'Gestão de Contas Empresariais e ONGs',
    detail: 'Relatórios mensais de despesas aéreas e faturação institucional.',
  },
];

export default function AboutPage() {
  useSeo({
    title: 'Sobre Nós | Dolphin Viagens, Turismo e Serviços — Agência em Maputo',
    description:
      'Conheça a história, missão, visão, valores e certificações da Dolphin Viagens, Turismo e Serviços em Maputo, Moçambique.',
    canonicalPath: '/sobre-nos',
    keywords: [
      'Agência de Viagens Maputo',
      'Dolphin Viagens Turismo e Serviços',
      'Agência de Turismo Moçambique',
    ],
    breadcrumbs: [
      {name: 'Início', url: '/'},
      {name: 'Sobre Nós', url: '/sobre-nos'},
    ],
  });

  return (
    <main>
      <section className="bg-[#0B1B2B] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              {name: 'Início', url: '/'},
              {name: 'Sobre Nós', url: '/sobre-nos'},
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Sobre a Dolphin Viagens, Turismo e Serviços
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Ligamos Moçambique ao mundo com transparência tarifária, consultoria especializada e emissão ágil de bilhetes aéreos e pacotes turísticos.
            </p>
          </div>
        </div>
      </section>

      {/* História */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold text-[#428386]">A Nossa História</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2B]">
              Uma agência moçambicana construída sobre confiança e rapidez de resposta
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Sediada em Maputo, a Dolphin Viagens, Turismo e Serviços nasceu com o propósito de simplificar a compra de passagens aéreas e a organização de viagens corporativas e de lazer em Moçambique.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Ao unir tecnologia de pesquisa tarifária com consultores experientes que conhecem as particularidades de vistos, conexões aeroportuárias e políticas de bagagem, garantimos que cada cliente viaja com total segurança e o melhor custo-benefício.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-slate-200">
              <div>
                <div className="text-2xl font-bold text-[#14A8FF] tabular-nums">15 min</div>
                <div className="text-xs text-slate-500 mt-1">Tempo médio de cotação</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#0B1B2B] tabular-nums">24/7</div>
                <div className="text-xs text-slate-500 mt-1">Apoio ao passageiro</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#428386] tabular-nums">+120</div>
                <div className="text-xs text-slate-500 mt-1">Rotas globais emitidas</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <DestinationImage
              src={IMAGES.mozambiqueCoast}
              alt="Costa de Moçambique e turismo promovido pela Dolphin Viagens"
              label="Moçambique & Destinos Globais"
              className="w-full h-80 lg:h-[420px] object-cover rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="py-16 bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-7 rounded-xl border border-slate-200 space-y-3">
            <Compass className="w-6 h-6 text-[#14A8FF]" />
            <h2 className="text-xl font-bold text-[#0B1B2B]">Missão</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Proporcionar soluções ágeis, seguras e económicas em bilhética aérea, pacotes turísticos e serviços de viagem, superando expectativas através de um atendimento humano e próximo.
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl border border-slate-200 space-y-3">
            <Building2 className="w-6 h-6 text-[#428386]" />
            <h2 className="text-xl font-bold text-[#0B1B2B]">Visão</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Ser a agência de viagens de referência em Moçambique para clientes particulares e corporativos, reconhecida pela eficiência digital, transparência tarifária e excelência operacional.
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl border border-slate-200 space-y-3">
            <ShieldCheck className="w-6 h-6 text-[#14A8FF]" />
            <h2 className="text-xl font-bold text-[#0B1B2B]">Valores</h2>
            <ul className="text-sm text-slate-600 space-y-1.5">
              <li>· Clareza total de tarifas e condições</li>
              <li>· Pontualidade e responsabilidade na emissão</li>
              <li>· Foco absoluto no apoio em viagem</li>
              <li>· Valorização do turismo moçambicano</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Certificações */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#428386] mb-1.5">Conformidade e Padrões</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2B]">
                Certificações e Garantias Operacionais
              </h2>
            </div>
            <Link
              to="/contactos"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Falar com a Equipa
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.code} className="p-6 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#428386]">
                  <Award className="w-4 h-4 text-[#14A8FF]" />
                  <span>{cert.code}</span>
                </div>
                <h3 className="text-base font-bold text-[#0B1B2B]">{cert.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{cert.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
