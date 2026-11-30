import {Award, Building2, Compass, ShieldCheck} from 'lucide-react';
import {Link} from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import DestinationImage from '../components/DestinationImage';
import {IMAGES} from '../data/travelData';
import {useLanguage} from '../lib/i18n';
import {useSeo} from '../lib/seo';

export default function AboutPage() {
  const {t} = useLanguage();

  useSeo({
    title: t(
      'Sobre Nós | Dolphin Viagens, Turismo e Serviços — Agência em Maputo',
      'About Us | Dolphin Viagens, Turismo e Serviços — Travel Agency in Maputo',
    ),
    description: t(
      'Fundada em 2010 e acreditada pela IATA, a Dolphin Travel (Dolphin Viagens, Turismo e Serviços) oferece bilhetes aéreos e roteiros completos em Maputo com 15+ anos de experiência.',
      'Founded in 2010 and IATA accredited, Dolphin Travel (Dolphin Viagens, Turismo e Serviços) delivers flight ticketing and complete itineraries in Maputo with 15+ years of experience.',
    ),
    canonicalPath: '/sobre-nos',
    breadcrumbs: [
      {name: t('Início', 'Home'), url: '/'},
      {name: t('Sobre Nós', 'About Us'), url: '/sobre-nos'},
    ],
  });

  const certifications = [
    {
      code: 'IATA ACCREDITED',
      title: t('Agência de Viagens Acreditada IATA', 'IATA Accredited Travel Agency'),
      detail: t(
        'Emissão oficial e direta de bilhetes aéreos internacionais em conformidade com os padrões globais da aviação.',
        'Direct official issuance of international airline tickets in compliance with global aviation standards.',
      ),
    },
    {
      code: 'ALVARÁ MICT',
      title: t('Licenciada pelo Ministério da Cultura e Turismo', 'Licensed by the Ministry of Culture & Tourism'),
      detail: t('Operação legalmente autorizada em todo o território de Moçambique.', 'Fully licensed travel operations across Mozambique.'),
    },
    {
      code: 'GDS GLOBAL',
      title: t('Acesso Direto a Inventário Aéreo Internacional', 'Direct Access to Global Flight Inventory'),
      detail: t('Emissão em tempo real em sistemas globais Amadeus e Galileo.', 'Real-time ticketing via Amadeus and Galileo GDS systems.'),
    },
    {
      code: 'CORP & 24/7',
      title: t('Gestão Empresarial e Apoio 24/7', 'Corporate Travel & 24/7 Support'),
      detail: t(
        'Faturação institucional para empresas e ONGs com assistência contínua em remarcações e emergências.',
        'Institutional invoicing for companies and NGOs with continuous rebooking and emergency support.',
      ),
    },
  ];

  return (
    <main>
      <section className="bg-[#0B1B2B] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              {name: t('Início', 'Home'), url: '/'},
              {name: t('Sobre Nós', 'About Us'), url: '/sobre-nos'},
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#14A8FF]">
              {t('Descubra Moçambique e o Mundo com a Dolphin', 'Discover Mozambique and the World with Dolphin')}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              {t('Sobre a Dolphin Viagens, Turismo e Serviços', 'About Dolphin Viagens, Turismo e Serviços')}
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              {t(
                'Desde 2010 a criar experiências únicas e memoráveis, ligando Moçambique ao mundo com segurança, conforto e preços competitivos.',
                'Creating unique and memorable experiences since 2010, connecting Mozambique to the world with safety, comfort, and competitive prices.',
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold text-[#14A8FF]">{t('Quem Somos · Desde 2010', 'Who We Are · Since 2010')}</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2B]">
              {t(
                'Experiência, dedicação e confiança em cada viagem',
                'Experience, dedication, and trust on every journey',
              )}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t(
                'A Dolphin Travel é uma agência de viagens moçambicana acreditada pela IATA, fundada em 2010, especializada em criar experiências únicas e memoráveis para nossos clientes.',
                'Dolphin Travel is an IATA-accredited Mozambican travel agency founded in 2010, specialized in creating unique and memorable experiences for our clients.',
              )}
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t(
                'Com sede em Maputo (Av. da Marginal nº 3487, CoworkLab Business Center, 3º andar), oferecemos serviços personalizados que vão desde a emissão de bilhetes até à organização de roteiros completos, sempre com o compromisso de proporcionar segurança, conforto e preços competitivos.',
                'Headquartered in Maputo (Av. da Marginal nº 3487, CoworkLab Business Center, 3rd floor), we offer personalized services ranging from flight ticketing to complete itinerary planning, always committed to delivering safety, comfort, and competitive prices.',
              )}
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t(
                'Nossa equipe é formada por profissionais apaixonados por viagens e dedicados a tornar cada jornada especial.',
                'Our team is made up of travel-passionate professionals dedicated to making every journey special.',
              )}
            </p>
            <div className="grid grid-cols-3 gap-6 pt-5 border-t border-slate-200">
              <div>
                <div className="text-3xl font-bold text-[#14A8FF] tabular-nums">15+</div>
                <div className="text-xs font-medium text-slate-600 mt-1">{t('Anos de Experiência', 'Years of Experience')}</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#0B1B2B] tabular-nums">5000+</div>
                <div className="text-xs font-medium text-slate-600 mt-1">{t('Clientes Satisfeitos', 'Satisfied Clients')}</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#14A8FF] tabular-nums">30+</div>
                <div className="text-xs font-medium text-slate-600 mt-1">{t('Destinos', 'Destinations')}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <DestinationImage
              src={IMAGES.mozambiqueCoast}
              alt={t('Costa de Moçambique e turismo promovido pela Dolphin Viagens', 'Mozambique coastline promoted by Dolphin Viagens')}
              label={t('Moçambique & Destinos Globais', 'Mozambique & Global Destinations')}
              className="w-full h-80 lg:h-[420px] object-cover rounded-2xl"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-7 rounded-xl border border-slate-200 space-y-3">
            <Compass className="w-6 h-6 text-[#14A8FF]" />
            <h2 className="text-xl font-bold text-[#0B1B2B]">{t('Missão', 'Mission')}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t(
                'Proporcionar soluções ágeis, seguras e económicas em bilhética aérea, pacotes turísticos e serviços de viagem, superando expectativas através de um atendimento humano e próximo.',
                'Deliver fast, reliable, and cost-effective ticketing, tour packages, and travel services, exceeding expectations through personalized human support.',
              )}
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl border border-slate-200 space-y-3">
            <Building2 className="w-6 h-6 text-[#14A8FF]" />
            <h2 className="text-xl font-bold text-[#0B1B2B]">{t('Visão', 'Vision')}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t(
                'Ser a agência de viagens de referência em Moçambique para clientes particulares e corporativos, reconhecida pela eficiência digital, transparência tarifária e excelência operacional.',
                'To be Mozambique’s benchmark travel agency for private and corporate clients, recognized for digital agility, fare transparency, and operational excellence.',
              )}
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl border border-slate-200 space-y-3">
            <ShieldCheck className="w-6 h-6 text-[#14A8FF]" />
            <h2 className="text-xl font-bold text-[#0B1B2B]">{t('Valores', 'Values')}</h2>
            <ul className="text-sm text-slate-600 space-y-1.5">
              <li>· {t('Clareza total de tarifas e condições', 'Complete clarity on fares and rules')}</li>
              <li>· {t('Pontualidade e responsabilidade na emissão', 'Punctuality and accountability in ticketing')}</li>
              <li>· {t('Foco absoluto no apoio em viagem', 'Unwavering focus on in-trip support')}</li>
              <li>· {t('Valorização do turismo moçambicano', 'Promoting Mozambican tourism')}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#14A8FF] mb-1.5">
                {t('Conformidade e Padrões', 'Compliance & Standards')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2B]">
                {t('Certificações e Garantias Operacionais', 'Certifications & Operational Guarantees')}
              </h2>
            </div>
            <Link
              to="/contactos"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              {t('Falar com a Equipa', 'Talk to Our Team')}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert) => (
              <div key={cert.code} className="p-6 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#14A8FF]">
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
