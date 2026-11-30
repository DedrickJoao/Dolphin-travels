export const IMAGES = {
  heroAviation: '/src/assets/images/hero_aviation_sky_1796032449894.jpg',
  mozambiqueCoast: '/src/assets/images/dest_mozambique_coast_1796032448727.jpg',
  lisbon: '/src/assets/images/dest_lisbon_terracotta_1796032450020.jpg',
  dubai: '/src/assets/images/dest_dubai_marina_1796032450319.jpg',
  johannesburg: '/src/assets/images/dest_johannesburg_skyline_1796032451447.jpg',
  london: '/src/assets/images/dest_london_thames_1796032451974.jpg',
};

export const CONTACT_INFO = {
  brandName: 'Dolphin Viagens, Turismo e Serviços',
  shortName: 'Dolphin Viagens',
  phoneDisplay: '+258 844418992',
  phoneHref: 'tel:+258844418992',
  whatsappNumber: '258844418992',
  email: 'reservas@dolphin.co.mz',
  address: 'Av. da Marginal nº 3487, CoworkLab Business Center, 3º andar · Maputo, Moçambique',
  addressEn: 'Av. da Marginal nº 3487, CoworkLab Business Center, 3rd floor · Maputo, Mozambique',
  hours: 'Seg–Sex: 08h00–17h30 · Sáb: 08h30–13h00 · Emergências 24h',
  hoursEn: 'Mon–Fri: 08:00–17:30 · Sat: 08:30–13:00 · 24h Emergencies',
  coordinates: {lat: -25.9553, lng: 32.6008},
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface AirportOption {
  code: string;
  city: string;
  country: string;
  type: 'nacional' | 'internacional';
}

export const AIRPORTS: AirportOption[] = [
  {code: 'MPM', city: 'Maputo', country: 'Moçambique', type: 'nacional'},
  {code: 'BEW', city: 'Beira', country: 'Moçambique', type: 'nacional'},
  {code: 'APL', city: 'Nampula', country: 'Moçambique', type: 'nacional'},
  {code: 'POL', city: 'Pemba', country: 'Moçambique', type: 'nacional'},
  {code: 'VNX', city: 'Vilankulo', country: 'Moçambique', type: 'nacional'},
  {code: 'TET', city: 'Tete', country: 'Moçambique', type: 'nacional'},
  {code: 'UEL', city: 'Quelimane', country: 'Moçambique', type: 'nacional'},
  {code: 'LIS', city: 'Lisboa', country: 'Portugal', type: 'internacional'},
  {code: 'JNB', city: 'Joanesburgo', country: 'África do Sul', type: 'internacional'},
  {code: 'DXB', city: 'Dubai', country: 'Emirados Árabes Unidos', type: 'internacional'},
  {code: 'LHR', city: 'Londres', country: 'Reino Unido', type: 'internacional'},
  {code: 'CAN', city: 'Guangzhou', country: 'China', type: 'internacional'},
  {code: 'GRU', city: 'São Paulo', country: 'Brasil', type: 'internacional'},
  {code: 'ADD', city: 'Adis Abeba', country: 'Etiópia', type: 'internacional'},
  {code: 'DOH', city: 'Doha', country: 'Catar', type: 'internacional'},
];

export interface FlightRouteEstimate {
  id: string;
  originCode: string;
  originCity: string;
  destinationCode: string;
  destinationCity: string;
  country: string;
  category: 'nacional' | 'internacional';
  airlines: string[];
  duration: string;
  frequency: string;
  startingPriceMzn: number;
  baggageIncluded: string;
  image?: string;
  landingSlug?: string;
  highlightNote: string;
}

export const DOMESTIC_ROUTES: FlightRouteEstimate[] = [
  {
    id: 'mpm-bew',
    originCode: 'MPM',
    originCity: 'Maputo',
    destinationCode: 'BEW',
    destinationCity: 'Beira',
    country: 'Moçambique',
    category: 'nacional',
    airlines: ['LAM', 'Airlink'],
    duration: '1h 25m',
    frequency: '3 voos diários',
    startingPriceMzn: 9400,
    baggageIncluded: '23 kg porão + 7 kg cabine',
    highlightNote: 'Conexões corporativas matinais e vespertinas',
  },
  {
    id: 'mpm-apl',
    originCode: 'MPM',
    originCity: 'Maputo',
    destinationCode: 'APL',
    destinationCity: 'Nampula',
    country: 'Moçambique',
    category: 'nacional',
    airlines: ['LAM'],
    duration: '2h 10m',
    frequency: '2 voos diários',
    startingPriceMzn: 12800,
    baggageIncluded: '23 kg porão + 7 kg cabine',
    highlightNote: 'Tarifas flexíveis para empresas e turismo',
  },
  {
    id: 'mpm-pol',
    originCode: 'MPM',
    originCity: 'Maputo',
    destinationCode: 'POL',
    destinationCity: 'Pemba',
    country: 'Moçambique',
    category: 'nacional',
    airlines: ['LAM', 'Airlink'],
    duration: '2h 35m',
    frequency: 'Voos diários',
    startingPriceMzn: 14900,
    baggageIncluded: '23 kg porão + 7 kg cabine',
    highlightNote: 'Acesso ao Arquipélago das Quirimbas',
  },
  {
    id: 'mpm-vnx',
    originCode: 'MPM',
    originCity: 'Maputo',
    destinationCode: 'VNX',
    destinationCity: 'Vilankulo',
    country: 'Moçambique',
    category: 'nacional',
    airlines: ['LAM', 'Airlink'],
    duration: '1h 15m',
    frequency: '6 voos semanais',
    startingPriceMzn: 10600,
    baggageIncluded: '20 kg porão + 7 kg cabine',
    image: IMAGES.mozambiqueCoast,
    highlightNote: 'Porta de entrada para Bazaruto e Benguerra',
  },
  {
    id: 'mpm-tet',
    originCode: 'MPM',
    originCity: 'Maputo',
    destinationCode: 'TET',
    destinationCity: 'Tete',
    country: 'Moçambique',
    category: 'nacional',
    airlines: ['LAM', 'Airlink'],
    duration: '1h 55m',
    frequency: 'Voos diários',
    startingPriceMzn: 13200,
    baggageIncluded: '23 kg porão + 7 kg cabine',
    highlightNote: 'Rota dedicada ao setor energético e mineiro',
  },
  {
    id: 'mpm-uel',
    originCode: 'MPM',
    originCity: 'Maputo',
    destinationCode: 'UEL',
    destinationCity: 'Quelimane',
    country: 'Moçambique',
    category: 'nacional',
    airlines: ['LAM'],
    duration: '1h 50m',
    frequency: '5 voos semanais',
    startingPriceMzn: 11900,
    baggageIncluded: '23 kg porão + 7 kg cabine',
    highlightNote: 'Emissão imediata com remarcação assistida',
  },
];

export const INTERNATIONAL_ROUTES: FlightRouteEstimate[] = [
  {
    id: 'mpm-lis',
    originCode: 'MPM',
    originCity: 'Maputo',
    destinationCode: 'LIS',
    destinationCity: 'Lisboa',
    country: 'Portugal',
    category: 'internacional',
    airlines: ['TAP Air Portugal', 'TAAG', 'Qatar Airways'],
    duration: '10h 45m',
    frequency: 'Voos diretos e escalas diárias',
    startingPriceMzn: 48900,
    baggageIncluded: '2x 23 kg porão + 8 kg cabine',
    image: IMAGES.lisbon,
    landingSlug: 'bilhetes-lisboa',
    highlightNote: 'Rota mais procurada a partir de Maputo com voo direto',
  },
  {
    id: 'mpm-jnb',
    originCode: 'MPM',
    originCity: 'Maputo',
    destinationCode: 'JNB',
    destinationCity: 'Joanesburgo',
    country: 'África do Sul',
    category: 'internacional',
    airlines: ['Airlink', 'LAM', 'South African Airways'],
    duration: '1h 05m',
    frequency: '5 voos diários',
    startingPriceMzn: 13800,
    baggageIncluded: '23 kg porão + 7 kg cabine',
    image: IMAGES.johannesburg,
    landingSlug: 'bilhetes-joanesburgo',
    highlightNote: 'Saídas de hora a hora para negócios e conexões globais',
  },
  {
    id: 'mpm-dxb',
    originCode: 'MPM',
    originCity: 'Maputo',
    destinationCode: 'DXB',
    destinationCity: 'Dubai',
    country: 'Emirados Árabes Unidos',
    category: 'internacional',
    airlines: ['Emirates', 'Qatar Airways', 'Ethiopian Airlines'],
    duration: '9h 50m',
    frequency: 'Saídas diárias via JNB ou ADD',
    startingPriceMzn: 44200,
    baggageIncluded: '2x 23 kg porão + 7 kg cabine',
    image: IMAGES.dubai,
    landingSlug: 'bilhetes-dubai',
    highlightNote: 'Assistência completa de visto turístico para EAU',
  },
  {
    id: 'mpm-lhr',
    originCode: 'MPM',
    originCity: 'Maputo',
    destinationCode: 'LHR',
    destinationCity: 'Londres',
    country: 'Reino Unido',
    category: 'internacional',
    airlines: ['British Airways', 'Qatar Airways', 'TAP Air Portugal'],
    duration: '12h 30m',
    frequency: 'Conexões diárias via JNB, DOH ou LIS',
    startingPriceMzn: 53400,
    baggageIncluded: '2x 23 kg porão + 10 kg cabine',
    image: IMAGES.london,
    landingSlug: 'bilhetes-londres',
    highlightNote: 'Tarifas estudantis, corporativas e classe executiva',
  },
  {
    id: 'mpm-can',
    originCode: 'MPM',
    originCity: 'Maputo',
    destinationCode: 'CAN',
    destinationCity: 'Guangzhou',
    country: 'China',
    category: 'internacional',
    airlines: ['Ethiopian Airlines', 'Qatar Airways', 'Kenya Airways'],
    duration: '16h 15m',
    frequency: 'Voos diários com 1 escala',
    startingPriceMzn: 61500,
    baggageIncluded: '2x 23 kg porão (tarifas comerciais 3x23 kg)',
    highlightNote: 'Especialistas em viagens de importação e Feira de Cantão',
  },
  {
    id: 'mpm-gru',
    originCode: 'MPM',
    originCity: 'Maputo',
    destinationCode: 'GRU',
    destinationCity: 'São Paulo',
    country: 'Brasil',
    category: 'internacional',
    airlines: ['South African Airways', 'TAAG', 'Ethiopian Airlines'],
    duration: '12h 20m',
    frequency: '5 saídas semanais',
    startingPriceMzn: 56800,
    baggageIncluded: '2x 23 kg porão + 10 kg cabine',
    highlightNote: 'Ligações rápidas via Joanesburgo ou Luanda',
  },
];

export interface TourPackage {
  id: string;
  title: string;
  location: string;
  category: 'Praia & Ilhas' | 'Safari & Natureza' | 'Internacional' | 'Lua de Mel' | 'Corporativo';
  duration: string;
  priceMzn: number;
  priceNote: string;
  summary: string;
  image?: string;
  accentColor: string;
  includes: string[];
  itinerary: string[];
}

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'bazaruto-escape',
    title: 'Arquipélago de Bazaruto Premium',
    location: 'Vilankulo & Ilha de Bazaruto, Moçambique',
    category: 'Praia & Ilhas',
    duration: '4 Dias / 3 Noites',
    priceMzn: 49500,
    priceNote: 'Por pessoa em quarto duplo · Inclui voo Maputo–Vilankulo',
    summary:
      'Aéreo doméstico ida e volta, transfer de lancha rápida para a ilha, alojamento em regime de pensão completa e passeio de dhow ao pôr do sol.',
    image: IMAGES.mozambiqueCoast,
    accentColor: '#14A8FF',
    includes: [
      'Bilhete aéreo Maputo – Vilankulo – Maputo',
      'Transfer marítimo privado em lancha rápida',
      '3 noites em lodge frente ao mar com pensão completa',
      'Snorkeling no Recife Two Mile e passeio de dhow',
    ],
    itinerary: [
      'Dia 1: Partida de Maputo pela manhã, chegada a Vilankulo e travessia para Bazaruto.',
      'Dia 2: Mergulho no Recife Two Mile e almoço na praia deserta.',
      'Dia 3: Subida às dunas douradas e cruzeiro tradicional ao pôr do sol.',
      'Dia 4: Manhã livre na praia e regresso aéreo a Maputo.',
    ],
  },
  {
    id: 'dubai-executive',
    title: 'Dubai Metrópole & Deserto',
    location: 'Dubai, Emirados Árabes Unidos',
    category: 'Internacional',
    duration: '6 Dias / 5 Noites',
    priceMzn: 84900,
    priceNote: 'Por pessoa · Inclui voos internacionais, hotel 4★ e visto EAU',
    summary:
      'Pacote completo com passagens aéreas desde Maputo, visto turístico tratado pela Dolphin, hotel 4 estrelas na Marina, Safari no Deserto e Burj Khalifa.',
    image: IMAGES.dubai,
    accentColor: '#428386',
    includes: [
      'Voos internacionais Maputo – Dubai – Maputo com bagagem 2x23 kg',
      'Processamento integral de visto turístico dos Emirados',
      '5 noites em hotel 4 estrelas com pequeno-almoço',
      'Safari 4x4 nas dunas com jantar e bilhete Burj Khalifa',
    ],
    itinerary: [
      'Dia 1: Chegada ao aeroporto DXB e transfer privado para o hotel na Marina.',
      'Dia 2: City tour Dubai Clássico e Moderno + subida ao At The Top Burj Khalifa.',
      'Dia 3: Manhã de compras no Dubai Mall e Safari no Deserto à tarde.',
      'Dia 4: Passeio de iate pela Marina e tempo livre em JBR Beach.',
      'Dia 5: Excursão opcional a Abu Dhabi ou dia livre para negócios.',
      'Dia 6: Transfer ao aeroporto e voo de regresso a Maputo.',
    ],
  },
  {
    id: 'lisboa-porto',
    title: 'Lisboa & Sintra Essencial',
    location: 'Lisboa, Cascais e Sintra, Portugal',
    category: 'Internacional',
    duration: '7 Dias / 6 Noites',
    priceMzn: 92400,
    priceNote: 'Por pessoa · Inclui voo direto TAP e hotel central',
    summary:
      'Ideal para férias em família ou viagens culturais. Inclui bilhete direto Maputo–Lisboa, 6 noites em hotel 4 estrelas na Av. da Liberdade e tour a Sintra.',
    image: IMAGES.lisbon,
    accentColor: '#14A8FF',
    includes: [
      'Bilhete aéreo direto Maputo – Lisboa – Maputo',
      '6 noites com pequeno-almoço em hotel 4★ central',
      'Transfers aeroporto–hotel–aeroporto',
      'Passeio guiado de dia inteiro a Sintra, Cabo da Roca e Cascais',
    ],
    itinerary: [
      'Dia 1: Chegada a Lisboa e receção no aeroporto Humberto Delgado.',
      'Dia 2: Passeio por Alfama, Baixa Pombalina e Belém.',
      'Dia 3: Excursão guiada a Sintra, Palácio da Pena e Cascais.',
      'Dias 4 a 6: Dias livres para compras, gastronomia ou visita ao Porto.',
      'Dia 7: Check-out e embarque direto para Maputo.',
    ],
  },
  {
    id: 'sandton-business',
    title: 'Joanesburgo Corporativo & Compras',
    location: 'Sandton, Joanesburgo, África do Sul',
    category: 'Corporativo',
    duration: '3 Dias / 2 Noites',
    priceMzn: 26800,
    priceNote: 'Por pessoa · Inclui voo ida/volta e hotel junto ao Gautrain',
    summary:
      'Desenhado para executivos e empreendedores moçambicanos. Voos matinais, hotel de negócios em Sandton e transfers executivos.',
    image: IMAGES.johannesburg,
    accentColor: '#428386',
    includes: [
      'Voos diretos Maputo – Joanesburgo – Maputo',
      '2 noites em hotel executivo em Sandton City',
      'Transfers privados aeroporto OR Tambo – hotel',
      'Apoio 24h para alteração flexível de horário de regresso',
    ],
    itinerary: [
      'Dia 1: Voo matinal Maputo–JNB e chegada a Sandton antes das 10h00.',
      'Dia 2: Dia integral disponível para reuniões corporativas ou feiras.',
      'Dia 3: Check-out e regresso no voo da tarde para Maputo.',
    ],
  },
  {
    id: 'londres-cultural',
    title: 'Londres Royal & Negócios',
    location: 'Londres, Reino Unido',
    category: 'Internacional',
    duration: '6 Dias / 5 Noites',
    priceMzn: 98500,
    priceNote: 'Por pessoa · Inclui voos e hotel em Kensington',
    summary:
      'Descubra Londres com tranquilidade: passagens aéreas com bagagem incluída, alojamento bem localizado junto ao metro e passeio panorâmico pelo Tamisa.',
    image: IMAGES.london,
    accentColor: '#14A8FF',
    includes: [
      'Voos internacionais Maputo – Londres Heathrow – Maputo',
      '5 noites em hotel 4★ em South Kensington',
      'Cruzeiro panorâmico no Rio Tamisa e London Eye',
      'Seguro de viagem internacional conforme exigência consular',
    ],
    itinerary: [
      'Dia 1: Chegada a Londres Heathrow e transfer para o hotel.',
      'Dia 2: Tower Bridge, Big Ben, Abadia de Westminster e Tamisa.',
      'Dia 3: Museus de Kensington e compras em Oxford Street.',
      'Dias 4 a 5: Agenda livre para negócios ou visita a Windsor.',
      'Dia 6: Regresso a Moçambique.',
    ],
  },
  {
    id: 'gorongosa-safari',
    title: 'Safari Parque Nacional da Gorongosa',
    location: 'Sofala, Moçambique',
    category: 'Safari & Natureza',
    duration: '4 Dias / 3 Noites',
    priceMzn: 41200,
    priceNote: 'Por pessoa · Inclui voo Maputo–Beira e safaris 4x4',
    summary:
      'Imersão na biodiversidade moçambicana com voos domésticos até à Beira, transfer terrestre para o Montebelo Gorongosa Lodge e safaris guiados ao amanhecer.',
    accentColor: '#428386',
    includes: [
      'Bilhete aéreo Maputo – Beira – Maputo',
      'Transfer rodoviário Beira – Gorongosa ida e volta',
      '3 noites em lodge no coração do parque com pensão completa',
      '4 safaris em viatura 4x4 aberta com guia especializado',
    ],
    itinerary: [
      'Dia 1: Voo Maputo–Beira e transfer até ao Parque Nacional da Gorongosa.',
      'Dia 2: Safari matinal nas planícies do Lago Urema e visita à cascata.',
      'Dia 3: Safari fotográfico e projeto de conservação do parque.',
      'Dia 4: Regresso à Beira e voo de volta a Maputo.',
    ],
  },
];

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: 'Voos' | 'Turismo' | 'Dicas de Viagem' | 'Vistos' | 'Promoções' | 'Destinos';
  publishedAt: string;
  readTime: string;
  image?: string;
  content: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'como-encontrar-bilhetes-baratos-maputo-lisboa',
    title: 'Como encontrar bilhetes baratos de Maputo para Lisboa em 2026',
    excerpt:
      'Estratégias práticas de reserva antecipada, janelas tarifárias e comparação entre voos diretos e escalas para poupar até 30% na rota Maputo–Lisboa.',
    category: 'Voos',
    publishedAt: '18 Novembro 2026',
    readTime: '5 min leitura',
    image: IMAGES.lisbon,
    content: [
      'A ligação aérea entre Maputo (MPM) e Lisboa (LIS) é uma das rotas internacionais mais procuradas em Moçambique, tanto por viajantes corporativos e estudantes como por famílias.',
      'Para garantir bilhetes aéreos internacionais ao melhor preço, recomendamos iniciar a pesquisa entre 45 e 75 dias antes da partida. Na época alta (dezembro, janeiro, julho e agosto), a ocupação sobe rapidamente e as classes tarifárias económicas esgotam semanas antes.',
      'Além dos voos diretos operados pela TAP Air Portugal, avaliar itinerários alternativos com uma escala otimizada em Luanda, Doha ou Adis Abeba pode reduzir significativamente o valor final sem sacrificar conforto ou franquia de bagagem.',
      'Com a Dolphin Viagens, os nossos consultores monitorizam em tempo real múltiplas companhias aéreas no sistema GDS e emitem a reserva imediata com bloqueio temporário de tarifa sempre que disponível.',
    ],
  },
  {
    slug: 'melhores-praias-bazaruto-vilankulo-mocambique',
    title: 'Turismo em Moçambique: Guia completo de Vilankulo e Bazaruto',
    excerpt:
      'Descubra quando viajar, como combinar voos domésticos a partir de Maputo e o que incluir no seu roteiro pelo Arquipélago de Bazaruto.',
    category: 'Turismo',
    publishedAt: '12 Novembro 2026',
    readTime: '6 min leitura',
    image: IMAGES.mozambiqueCoast,
    content: [
      'O Arquipélago de Bazaruto, ao largo da costa de Inhambane, continua a ser um dos destinos costeiros mais preservados do Oceano Índico. A combinação de dunas douradas, águas azul-turquesa e recifes intactos atrai viajantes de todo o mundo.',
      'A forma mais rápida de chegar é através de voos domésticos Maputo–Vilankulo (1h15 de duração), seguidos de um transfer de lancha rápida ou helicóptero diretamente até às ilhas de Bazaruto, Benguerra ou Magaruque.',
      'Os meses entre maio e novembro oferecem céu limpo, temperaturas amenas e excelente visibilidade para mergulho e observação de dugongos e baleias jubarte.',
    ],
  },
  {
    slug: 'requisitos-visto-portugal-dubai-londres-mocambicanos',
    title: 'Requisitos de visto para Portugal, Dubai e Londres para cidadãos moçambicanos',
    excerpt:
      'Checklist atualizado de documentos, seguro de viagem obrigatório, comprovativo de alojamento e pré-reserva aérea para aprovação tranquila.',
    category: 'Vistos',
    publishedAt: '05 Novembro 2026',
    readTime: '7 min leitura',
    image: IMAGES.dubai,
    content: [
      'Antes de emitir um bilhete internacional não reembolsável, confirmar os requisitos de entrada e visto do país de destino evita custos de remarcação e contratempos no embarque.',
      'Para o Espaço Schengen (Portugal e Europa), é indispensável apresentar reserva de voo válida, seguro médico internacional com cobertura mínima de 30.000 EUR, comprovativo de alojamento e extratos bancários atualizados.',
      'No caso do Dubai (Emirados Árabes Unidos), a Dolphin Viagens coordena o pedido de visto turístico eletrónico em conjunto com a emissão do bilhete aéreo, entregando o documento aprovado em formato digital em poucos dias úteis.',
    ],
  },
  {
    slug: 'guia-bagagem-voos-internacionais-mocambique',
    title: 'Franquia de bagagem em voos internacionais: o que precisa saber antes de embarcar',
    excerpt:
      'Diferenças entre tarifas Light, Classic e Flex nas principais companhias aéreas que operam em Maputo e como evitar taxas no aeroporto.',
    category: 'Dicas de Viagem',
    publishedAt: '28 Outubro 2026',
    readTime: '4 min leitura',
    image: IMAGES.london,
    content: [
      'Muitas tarifas promocionais exibidas online não incluem mala de porão, o que pode encarecer a viagem no momento do check-in no Aeroporto Internacional de Maputo.',
      'Ao pedir cotação connosco, discriminamos sempre de forma transparente se a tarifa inclui 1 ou 2 malas de 23 kg, bagagem de mão e regras de alteração ou reembolso.',
      'Para viagens de negócios à China (Guangzhou) ou Europa, muitas vezes compensa selecionar tarifas com duas peças de 23 kg logo na emissão.',
    ],
  },
  {
    slug: 'promocoes-aereas-trimestre-maputo-johannesburg',
    title: 'Promoções aéreas do trimestre: Maputo, Joanesburgo, Beira e Nampula',
    excerpt:
      'Aproveite as janelas promocionais para bilhetes domésticos e regionais com emissão imediata e suporte 24 horas.',
    category: 'Promoções',
    publishedAt: '20 Outubro 2026',
    readTime: '4 min leitura',
    image: IMAGES.johannesburg,
    content: [
      'As rotas regionais entre Maputo e Joanesburgo e as ligações domésticas para Beira, Nampula, Pemba e Tete registam tarifas reduzidas quando reservadas com pelo menos 14 dias de antecedência.',
      'Empresas com deslocações frequentes podem solicitar acordos corporativos mensais com a Dolphin Viagens para emissão rápida via WhatsApp e faturação consolidada.',
    ],
  },
  {
    slug: 'dicas-check-in-viagens-corporativas-africa-austral',
    title: 'Destinos emergentes para negócios e feiras internacionais em 2027',
    excerpt:
      'De Guangzhou e Dubai a São Paulo e Londres: planeie o calendário corporativo da sua empresa com economia e previsibilidade.',
    category: 'Destinos',
    publishedAt: '10 Outubro 2026',
    readTime: '5 min leitura',
    content: [
      'Empresários e gestores moçambicanos têm reforçado ligações comerciais diretas com Guangzhou (Feira de Cantão), Dubai (hub logístico e tecnológico) e São Paulo (agronegócio e indústria).',
      'Um planeamento trimestral reduz até 22% do orçamento anual de viagens corporativas e garante assistência imediata em caso de alterações de agenda.',
    ],
  },
];

export interface LandingPageConfig {
  slug: string;
  titleTag: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  destinationName: string;
  destinationCode: string;
  startingPriceMzn: number;
  flightTime: string;
  airlines: string[];
  baggage: string;
  image: string;
  benefits: string[];
  fareRows: {label: string; airline: string; baggage: string; estimate: string}[];
  faqs: {question: string; answer: string}[];
}

export const LANDING_PAGES: Record<string, LandingPageConfig> = {
  'bilhetes-lisboa': {
    slug: 'bilhetes-lisboa',
    titleTag: 'Bilhetes para Lisboa desde Maputo | Voos Baratos — Dolphin Viagens',
    metaDescription:
      'Compre bilhetes aéreos de Maputo para Lisboa ao melhor preço. Voos diretos e com escala, bagagem incluída, emissão rápida e suporte 24h.',
    eyebrow: 'Campanha Voos Europa · Maputo (MPM) → Lisboa (LIS)',
    headline: 'Bilhetes para Lisboa ao Melhor Preço com Emissão Rápida',
    subheadline:
      'Compare voos diretos TAP e ligações económicas com saída de Maputo. Atendimento imediato em Maputo e cotação exata em menos de 15 minutos.',
    destinationName: 'Lisboa, Portugal',
    destinationCode: 'LIS',
    startingPriceMzn: 48900,
    flightTime: '10h 45m (voo direto)',
    airlines: ['TAP Air Portugal', 'TAAG', 'Qatar Airways', 'Turkish Airlines'],
    baggage: 'Até 2x 23 kg incluídos',
    image: IMAGES.lisbon,
    benefits: [
      'Tarifas exclusivas para viagens diretas Maputo–Lisboa',
      'Apoio completo com reserva para pedido de visto Schengen',
      'Pagamento seguro em Meticais, transferência ou cartão',
      'Suporte 24h em caso de alteração de datas ou conexões',
    ],
    fareRows: [
      {label: 'Económica Promocional (1 escala)', airline: 'TAAG / Ethiopian', baggage: '2x 23 kg', estimate: 'Desde 48.900 MZN'},
      {label: 'Voo Direto Maputo–Lisboa', airline: 'TAP Air Portugal', baggage: '1x ou 2x 23 kg', estimate: 'Desde 56.400 MZN'},
      {label: 'Classe Executiva Conforto', airline: 'TAP / Qatar Airways', baggage: '2x 32 kg', estimate: 'Sob cotação dedicada'},
    ],
    faqs: [
      {
        question: 'Qual é a duração do voo direto de Maputo para Lisboa?',
        answer: 'O voo direto entre Maputo (MPM) e Lisboa (LIS) tem duração média de 10 horas e 45 minutos.',
      },
      {
        question: 'A Dolphin Viagens emite pré-reserva para pedido de visto em Portugal?',
        answer: 'Sim. Emitimos declarações de reserva aérea válidas para apresentação na Embaixada ou Centro de Vistos.',
      },
    ],
  },
  'bilhetes-joanesburgo': {
    slug: 'bilhetes-joanesburgo',
    titleTag: 'Bilhetes para Joanesburgo desde Maputo | Voos Diários — Dolphin Viagens',
    metaDescription:
      'Passagens aéreas Maputo–Joanesburgo com várias partidas diárias. Voos corporativos, ligações internacionais e emissão instantânea na Dolphin Viagens.',
    eyebrow: 'Ponte Aérea Regional · Maputo (MPM) → Joanesburgo (JNB)',
    headline: 'Bilhetes para Joanesburgo com Saídas Diárias de Maputo',
    subheadline:
      'Voe em apenas 65 minutos para o principal centro financeiro e aeroportuário da África Austral com tarifas corporativas e flexíveis.',
    destinationName: 'Joanesburgo, África do Sul',
    destinationCode: 'JNB',
    startingPriceMzn: 13800,
    flightTime: '1h 05m (voo direto)',
    airlines: ['Airlink', 'LAM', 'South African Airways'],
    baggage: '23 kg incluídos',
    image: IMAGES.johannesburg,
    benefits: [
      'Múltiplos horários diários de ida e volta no mesmo dia',
      'Tarifas flexíveis ideais para reuniões de negócios em Sandton',
      'Ligação coordenada com voos internacionais em OR Tambo',
      'Emissão imediata e faturação para empresas moçambicanas',
    ],
    fareRows: [
      {label: 'Económica Ida e Volta', airline: 'LAM / Airlink', baggage: '23 kg porão', estimate: 'Desde 13.800 MZN'},
      {label: 'Tarifa Corporativa Flexível', airline: 'Airlink / SAA', baggage: '23 kg + alteração fácil', estimate: 'Desde 18.200 MZN'},
      {label: 'Classe Executiva Regional', airline: 'Airlink Business', baggage: '2x 32 kg + Lounge', estimate: 'Desde 29.500 MZN'},
    ],
    faqs: [
      {
        question: 'Quantos voos diários existem entre Maputo e Joanesburgo?',
        answer: 'Existem entre 4 a 5 voos diretos diários operados pela Airlink, LAM e South African Airways.',
      },
      {
        question: 'Posso viajar de manhã e regressar no mesmo dia?',
        answer: 'Sim, organizamos itinerários executivos bate-volta com saída às 07h00 e regresso ao final da tarde.',
      },
    ],
  },
  'bilhetes-dubai': {
    slug: 'bilhetes-dubai',
    titleTag: 'Bilhetes para Dubai desde Moçambique | Voos + Visto — Dolphin Viagens',
    metaDescription:
      'Reserve bilhetes aéreos para o Dubai ao melhor preço em Maputo. Emirates, Qatar e Ethiopian com apoio completo de visto turístico EAU.',
    eyebrow: 'Rota Médio Oriente · Maputo (MPM) → Dubai (DXB)',
    headline: 'Bilhetes para o Dubai com Apoio de Visto e Tarifas Especiais',
    subheadline:
      'Viaje para o Dubai para negócios, compras ou férias de luxo com as melhores companhias do Golfo e assistência integral da Dolphin Viagens.',
    destinationName: 'Dubai, Emirados Árabes Unidos',
    destinationCode: 'DXB',
    startingPriceMzn: 44200,
    flightTime: '9h 50m (1 escala)',
    airlines: ['Emirates', 'Qatar Airways', 'Ethiopian Airlines'],
    baggage: '2x 23 kg incluídos',
    image: IMAGES.dubai,
    benefits: [
      'Franquia generosa de 2 malas de 23 kg nas tarifas Emirates e Ethiopian',
      'Tratamento completo de visto turístico para o Dubai',
      'Pacotes combinados de voo + hotel 4★/5★ + safari no deserto',
      'Atendimento dedicado via WhatsApp 24 horas',
    ],
    fareRows: [
      {label: 'Económica Melhor Valor', airline: 'Ethiopian Airlines', baggage: '2x 23 kg', estimate: 'Desde 44.200 MZN'},
      {label: 'Emirates via Joanesburgo', airline: 'Emirates + Airlink', baggage: '2x 23 kg', estimate: 'Desde 52.900 MZN'},
      {label: 'Pacote Voo + 5 Noites + Visto', airline: 'Dolphin Seleção', baggage: 'Tudo incluído', estimate: 'Desde 84.900 MZN'},
    ],
    faqs: [
      {
        question: 'A Dolphin Viagens trata do visto para o Dubai?',
        answer: 'Sim. Ao comprar o bilhete ou pacote connosco, processamos o seu visto turístico eletrónico para os Emirados Árabes Unidos.',
      },
      {
        question: 'Qual é o tempo médio de voo de Maputo até ao Dubai?',
        answer: 'Com uma escala rápida via Joanesburgo ou Adis Abeba, a viagem total dura cerca de 9h50 a 11h30.',
      },
    ],
  },
  'bilhetes-londres': {
    slug: 'bilhetes-londres',
    titleTag: 'Bilhetes para Londres desde Maputo | Passagens Aéreas — Dolphin Viagens',
    metaDescription:
      'Bilhetes aéreos de Maputo para Londres Heathrow ao melhor preço. Tarifas estudantes, executivos e famílias com suporte completo.',
    eyebrow: 'Reino Unido · Maputo (MPM) → Londres (LHR)',
    headline: 'Bilhetes para Londres com Conexões Rápidas e Bagagem Incluída',
    subheadline:
      'Compare voos British Airways, Qatar Airways e TAP para Londres Heathrow ou Gatwick com emissão imediata e consultoria de trânsito.',
    destinationName: 'Londres, Reino Unido',
    destinationCode: 'LHR',
    startingPriceMzn: 53400,
    flightTime: '12h 30m (1 escala)',
    airlines: ['British Airways', 'Qatar Airways', 'TAP Air Portugal', 'Ethiopian Airlines'],
    baggage: '2x 23 kg incluídos',
    image: IMAGES.london,
    benefits: [
      'Verificação de requisitos de visto de trânsito antes da emissão',
      'Tarifas especiais para estudantes universitários no Reino Unido',
      'Voos diretos a partir de Joanesburgo para Londres Heathrow',
      'Assistência 24h em alterações de voo',
    ],
    fareRows: [
      {label: 'Económica Estudante / Férias', airline: 'Ethiopian / TAP', baggage: '2x 23 kg', estimate: 'Desde 53.400 MZN'},
      {label: 'British Airways via JNB', airline: 'BA + Airlink', baggage: '2x 23 kg', estimate: 'Desde 61.200 MZN'},
      {label: 'Qatar Airways 5★', airline: 'Qatar Airways', baggage: '2x 23 kg', estimate: 'Desde 64.800 MZN'},
    ],
    faqs: [
      {
        question: 'Preciso de visto de trânsito para voar para Londres via Joanesburgo ou Lisboa?',
        answer: 'Depende da nacionalidade e da ligação aérea. A nossa equipa verifica o itinerário exato antes de emitir o bilhete.',
      },
      {
        question: 'Existem descontos para estudantes em voos para o Reino Unido?',
        answer: 'Sim, trabalhamos com tarifas estudantis que oferecem bagagem extra e maior flexibilidade de datas.',
      },
    ],
  },
  'promocoes-de-voos': {
    slug: 'promocoes-de-voos',
    titleTag: 'Promoções de Voos Nacionais e Internacionais | Dolphin Viagens Maputo',
    metaDescription:
      'Descubra as melhores promoções de bilhetes aéreos em Moçambique. Descontos em voos para Lisboa, Dubai, Joanesburgo, Beira, Nampula e Vilankulo.',
    eyebrow: 'Ofertas Especiais · Tarifas Promocionais Verificadas',
    headline: 'Promoções de Voos com Descontos Reais a Partir de Maputo',
    subheadline:
      'Acesso direto a campanhas promocionais de companhias parceiras para destinos domésticos e internacionais. Lugares limitados por saída.',
    destinationName: 'Múltiplos Destinos Promocionais',
    destinationCode: 'PROMO',
    startingPriceMzn: 9400,
    flightTime: 'Nacionais e Internacionais',
    airlines: ['LAM', 'Airlink', 'TAP Air Portugal', 'Emirates', 'Ethiopian Airlines'],
    baggage: 'Consulte condições da tarifa',
    image: IMAGES.heroAviation,
    benefits: [
      'Comparação transparente entre todas as companhias aéreas',
      'Sem taxas ocultas no fecho da cotação',
      'Alertas semanais de queda de preço no seu destino',
      'Emissão rápida no mesmo dia em Maputo ou via WhatsApp',
    ],
    fareRows: [
      {label: 'Maputo → Beira ou Vilankulo', airline: 'LAM / Airlink', baggage: '23 kg porão', estimate: 'Desde 9.400 MZN'},
      {label: 'Maputo → Joanesburgo', airline: 'Airlink / LAM', baggage: '23 kg porão', estimate: 'Desde 13.800 MZN'},
      {label: 'Maputo → Dubai ou Lisboa', airline: 'Ethiopian / TAP', baggage: '2x 23 kg', estimate: 'Desde 44.200 MZN'},
    ],
    faqs: [
      {
        question: 'Como posso garantir uma tarifa promocional antes que esgote?',
        answer: 'Envie as datas pretendidas pelo formulário ou WhatsApp; verificamos a disponibilidade no momento e fazemos a pré-reserva imediata.',
      },
    ],
  },
  'ultima-hora': {
    slug: 'ultima-hora',
    titleTag: 'Voos de Última Hora em Moçambique | Emissão Urgente 24h — Dolphin Viagens',
    metaDescription:
      'Precisa viajar hoje ou amanhã? Emissão urgente de bilhetes aéreos nacionais e internacionais em Maputo com atendimento prioritário 24 horas.',
    eyebrow: 'Balcão Prioritário 24h · Embarque Imediato',
    headline: 'Voos de Última Hora com Emissão Prioritária em Minutos',
    subheadline:
      'Viagem de emergência, reunião inadiável ou alteração repentina? Localizamos os últimos assentos disponíveis e emitimos o seu bilhete rapidamente.',
    destinationName: 'Emissão Urgente · Todos os Destinos',
    destinationCode: '24H',
    startingPriceMzn: 11500,
    flightTime: 'Partidas hoje e amanhã',
    airlines: ['LAM', 'Airlink', 'TAP Air Portugal', 'Qatar Airways', 'Emirates'],
    baggage: 'Conforme companhia selecionada',
    image: IMAGES.heroAviation,
    benefits: [
      'Resposta prioritária em menos de 10 minutos via WhatsApp e Telefone',
      'Acesso direto a inventário GDS em tempo real mesmo perto do fecho do check-in',
      'Reemissão e remarcação urgente de bilhetes perdidos ou alterados',
      'Suporte telefónico contínuo 24/7 em português e inglês',
    ],
    fareRows: [
      {label: 'Emergência Doméstica (Beira, Nampula, Pemba, Tete)', airline: 'LAM / Airlink', baggage: '23 kg', estimate: 'Cotação instantânea'},
      {label: 'Emergência Regional (Joanesburgo)', airline: 'Airlink / SAA', baggage: '23 kg', estimate: 'Embarque no próprio dia'},
      {label: 'Emergência Intercontinental (Lisboa, Dubai, Londres)', airline: 'Multi-companhias', baggage: '2x 23 kg', estimate: 'Melhor ligação disponível'},
    ],
    faqs: [
      {
        question: 'Até quantas horas antes do voo conseguem emitir um bilhete de última hora?',
        answer: 'Conseguimos emitir bilhetes até 3 horas antes da partida, sujeito à disponibilidade de assentos na companhia aérea.',
      },
    ],
  },
};

export const PARTNER_AIRLINES = [
  'LAM Moçambique',
  'Airlink',
  'TAP Air Portugal',
  'Emirates',
  'Qatar Airways',
  'Ethiopian Airlines',
  'British Airways',
  'South African Airways',
  'Turkish Airlines',
  'Kenya Airways',
];

export const TESTIMONIALS = [
  {
    name: 'Armando Mucavele',
    role: 'Diretor de Operações',
    company: 'Grupo MozLogística, Maputo',
    quote:
      'Reduzimos os custos das nossas deslocações mensais para Tete e Joanesburgo em cerca de 18% desde que centralizámos as emissões com a Dolphin Viagens. A resposta no WhatsApp é imediata mesmo fora de horas.',
  },
  {
    name: 'Sofia Nhantumbo',
    role: 'Médica Especialista',
    company: 'Hospital Privado de Maputo',
    quote:
      'Comprei os bilhetes de toda a família para Lisboa e precisei alterar a data de regresso à última hora. A equipa resolveu a remarcação em menos de 20 minutos sem stress no aeroporto.',
  },
  {
    name: 'Carlos Tembe',
    role: 'Consultor Financeiro',
    company: 'Maputo & Dubai',
    quote:
      'Tratam do bilhete aéreo, do seguro de viagem e do visto para o Dubai num único atendimento. Transparência total nos preços e documentos entregues no mesmo dia.',
  },
];

export function formatMzn(value: number): string {
  return `${value.toLocaleString('pt-PT')} MZN`;
}
