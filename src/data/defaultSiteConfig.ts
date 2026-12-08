import { SiteConfig } from '../types/site';

// Default SHA-256 hash of "WL@2026#Admin" (can be changed inside /dash-admin)
export const DEFAULT_ADMIN_USERNAME = 'wlagares';
export const DEFAULT_ADMIN_PASSWORD_HASH =
  '9f9151ffa7a5b4cab087caf6e8e9b58decb160e5b46d1da9f2ff4bfba6ecf84e';

export const defaultSiteConfig: SiteConfig = {
  version: '1.0.0',
  updatedAt: '2026-12-08T16:45:00Z',
  brand: {
    name: 'WL Lagares',
    legalName: 'WL Lagares — Empresa Prestadora de Serviço (Wellington Lagares Unipessoal)',
    tagline: 'Empresa Prestadora de Serviços Logísticos & Operacionais',
    logoUrl: '/images/logo-wl.png',
    faviconUrl: '/images/logo-wl.png',
    heroBadge: 'Carregado · Distrito de Lisboa · Laboral & Pós-Laboral',
    heroHeadline: 'Força operacional para contentores, paletes e cargas de urgência.',
    heroSubheadline:
      'Empresa familiar portuguesa sediada no Carregado. Reforçamos o seu armazém com mão de obra especializada para carga e descarga de contentores de 20 e 40 pés, recuperação de cargas tombadas, paletização à hora e movimentação com mota elétrica.',
    heroImage: '/images/ops/contentor-cheio-estiva.jpg',
    heroImageAlt: 'Interior de contentor marítimo totalmente estivado pela equipa WL Lagares',
  },
  contact: {
    phonePrimary: '+351 930 421 214',
    phoneSecondary: '+351 910 202 670',
    email: 'wellington.lagares.unipessoal@gmail.com',
    locationShort: 'Carregado, Distrito de Lisboa',
    addressFull: 'Carregado, Alenquer — Distrito de Lisboa, Portugal',
    coverageAreas: [
      'Carregado & Alenquer',
      'Azambuja & Castanheira do Ribatejo',
      'Vila Franca de Xira & Alverca',
      'Grande Lisboa & Loures',
      'Margem Sul & Setúbal',
      'Outras zonas sob consulta',
    ],
    coverageNote:
      'Base estratégica no eixo logístico do Carregado (A1), com deslocação rápida às instalações da sua empresa em horário laboral e pós-laboral.',
    hoursWeekday: 'Segunda a Sexta · Horário Laboral e Pós-Laboral',
    hoursAfterHours: 'Disponibilidade ao Sábado e turnos noturnos sob agendamento prévio',
    nif: 'Sob consulta na proposta comercial',
  },
  about: {
    eyebrow: 'Quem Somos',
    title: 'Rigor familiar no cais de carga, sem burocracias nem atrasos.',
    lead: 'A WL Lagares nasceu no Carregado com uma missão simples: estar presente quando a operação logística não pode parar.',
    paragraphs: [
      'Somos uma empresa portuguesa familiar dedicada à prestação de serviços operacionais para outras empresas. Conhecemos a pressão real de um cais de cargas — um contentor que chega fora de horas, uma carga que tombou durante o transporte ou um pico de expedição com falta de equipa.',
      'Trabalhamos com proximidade, rigor e contacto direto com quem decide. A nossa equipa desloca-se às suas instalações devidamente preparada para executar carregamentos e descarregamentos manuais, refazer paletes com segurança, etiquetar e separar referências à hora exata que o serviço exigir.',
    ],
    values: [
      {
        id: 'flexibilidade',
        title: 'Flexibilidade Horária Real',
        description:
          'Operamos em horário laboral e pós-laboral para evitar custos de paralisações de cais e garantir o cumprimento rigoroso das janelas de entrega.',
      },
      {
        id: 'hora',
        title: 'Contratação Justa à Hora',
        description:
          'Na paletização, separação de caixas e etiquetagem, ajustamos a equipa e a faturação apenas ao tempo efetivamente necessário para concluir a tarefa.',
      },
      {
        id: 'imprevistos',
        title: 'Resposta Imediata a Imprevistos',
        description:
          'Chegou um camião com a palete tombada ou faltou pessoal num pico de encomendas? Atuamos rápido na recuperação da mercadoria e reposição da ordem.',
      },
      {
        id: 'proximidade',
        title: 'Proximidade no Carregado',
        description:
          'Sediados no coração logístico do distrito de Lisboa, oferecemos atendimento direto por telefone com os responsáveis operacionais, sem camadas burocráticas.',
      },
    ],
    founderNote:
      'Cada contentor fechado e cada palete refeita representam o compromisso direto do nosso nome com a continuidade operacional dos nossos clientes.',
    founderName: 'Wellington Lagares · Direção Operacional',
  },
  metrics: [
    {
      value: "20' & 40'",
      label: 'Contentores Marítimos & Reefer',
      detail: 'Estiva manual completa do chão ao teto',
    },
    {
      value: 'À Hora',
      label: 'Paletização & Etiquetagem',
      detail: 'Pagamento ajustado ao tempo real de serviço',
    },
    {
      value: '24/7*',
      label: 'Laboral & Pós-Laboral',
      detail: 'Turnos combinados conforme a sua janela de cais',
    },
    {
      value: 'Carregado',
      label: 'Base em Lisboa',
      detail: 'Deslocação ágil a todo o corredor logístico A1',
    },
  ],
  services: [
    {
      id: 'contentores',
      code: '01',
      shortTitle: 'Contentores 20 & 40 pés',
      title: 'Carregamento e Descarregamento Manual de Contentores',
      summary:
        'Mão de obra especializada para carga e descarga manual de contentores de 20 e 40 pés (secos ou refrigerados), otimizando espaço e evitando avarias.',
      description:
        'Executamos a estiva e desestiva manual caixa a caixa com alinhamento de lotes, aproveitamento máximo da cubagem do contentor e proteção da mercadoria. Operamos em horário laboral e pós-laboral para eliminar taxas de demora (demurrage) e manter a fluidez da sua receção ou expedição.',
      highlights: [
        'Contentores marítimos de 20, 40 e 45 pés (dry e reefer)',
        'Separação imediata por lote, referência ou validade durante a descarga',
        'Equipa experiente em cargas alimentares, congelados e carga geral',
        'Disponibilidade para turnos diurnos e pós-laborais',
      ],
      billingModel: 'Por contentor ou equipa dedicada',
      image: '/images/ops/contentor-cheio-estiva.jpg',
      imageAlt: 'Contentor carregado manualmente com alinhamento completo de caixas',
    },
    {
      id: 'paletizacao',
      code: '02',
      shortTitle: 'Paletização & Cargas Tombadas',
      title: 'Paletização, Etiquetagem e Recuperação de Cargas Tombadas',
      summary:
        'A carga tombou no camião? Refazemos as paletes com segurança, separamos caixas danificadas das intactas e aplicamos etiquetagem à hora.',
      description:
        'Incidentes no transporte exigem intervenção imediata para não bloquear o cais nem recusar receções. A nossa equipa entra em ação para recuperar mercadoria tombada, reconstruir paletes estáveis e filmadas, conferir quantidades e etiquetar lotes com precisão.',
      highlights: [
        'Recuperação urgente de cargas tombadas dentro de camiões ou contentores',
        'Reconstrução de paletes com nivelamento e envolvimento em filme retrátil',
        'Separação, conferência de caixas e aplicação de etiquetas de lote',
        'Modelo flexível: contratação à hora, paga apenas o tempo necessário',
      ],
      billingModel: 'Contratação à hora',
      image: '/images/ops/paletizacao-camiao.jpg',
      imageAlt: 'Paletes reconstruídas, filmadas e identificadas no interior de camião',
    },
    {
      id: 'mota-eletrica',
      code: '03',
      shortTitle: 'Carga com Mota Elétrica',
      title: 'Carregamento e Descarregamento de Camião com Mota Elétrica',
      summary:
        'Movimentação ágil e dedicada de carga paletizada entre cais, camião e armazém com recurso a mota elétrica.',
      description:
        'Para operações que requerem rapidez no escoamento ou entrada de paletes em camiões de longo curso e distribuição regional, disponibilizamos serviço de carga e descarga com apoio de mota elétrica, reduzindo tempos de espera no cais.',
      highlights: [
        'Operação rápida de entrada e saída de paletes em cais nivelados',
        'Apoio direto a motoristas e equipas de armazém em picos de tráfego',
        'Organização sequencial da carga para otimização da rota de entrega',
        'Integração fluida com equipas internas da sua empresa',
      ],
      billingModel: 'Por serviço ou turno combinado',
      image: '/images/ops/contentor-hapag-cais.jpg',
      imageAlt: 'Contentor marítimo Hapag-Lloyd posicionado em plataforma logística para operação',
    },
    {
      id: 'reforco',
      code: '04',
      shortTitle: 'Reforço de Picos & Equipas',
      title: 'Reforço Operacional para Picos de Armazém e Expedição',
      summary:
        'Apoio imediato para suprir faltas de pessoal, campanhas sazonais ou descargas simultâneas sem encargos fixos.',
      description:
        'Quando o volume de encomendas dispara ou a sua equipa sofre uma ausência inesperada, a WL Lagares fornece mão de obra operacional pronta a trabalhar no próprio dia ou no turno seguinte, com contacto direto e sem processos demorados.',
      highlights: [
        'Resposta ágil a faltas imprevistas e picos sazonais de expedição',
        'Triagem, reembalamento e preparação manual de mercadorias',
        'Horários alargados para fechar expedições do dia sem atrasos',
        'Contacto direto com a coordenação da WL Lagares',
      ],
      billingModel: 'À hora ou por projeto',
      image: '/images/ops/equipa-organizacao-caixas.jpg',
      imageAlt: 'Operacionais da WL Lagares com coletes de alta visibilidade a organizar caixas',
    },
  ],
  process: [
    {
      step: '01',
      title: 'Contacto Direto e Diagnóstico',
      description:
        'Liga ou envia mensagem com o tipo de carga, dimensão do contentor/camião, horário desejado e localização do armazém.',
    },
    {
      step: '02',
      title: 'Plano e Orçamento Transparente',
      description:
        'Definimos o número ideal de operacionais e o modelo de cobrança (à hora ou por unidade/turno), sem surpresas na fatura.',
    },
    {
      step: '03',
      title: 'Equipa no Cais à Hora Marcada',
      description:
        'Os nossos profissionais chegam identificados às suas instalações (laboral ou pós-laboral) e iniciam a operação de imediato.',
    },
    {
      step: '04',
      title: 'Conferência, Paletização e Fecho',
      description:
        'Entregamos a mercadoria organizada, etiquetada ou estivada com segurança, pronta para receção em armazém ou transporte.',
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      title: 'Estiva Integral em Contentor',
      category: 'contentores',
      caption:
        'Carregamento manual de alta densidade até ao teto com aproveitamento integral do volume útil e alinhamento estável.',
      metricBadge: "Contentor 40'",
      image: '/images/ops/contentor-cheio-estiva.jpg',
    },
    {
      id: 'gal-2',
      title: 'Paletização e Filmagem Segura',
      category: 'paletizacao',
      caption:
        'Paletes estruturadas e reforçadas com filme técnico para transporte seguro sem deslocamento de caixas.',
      metricBadge: 'Paletização',
      image: '/images/ops/paletizacao-camiao.jpg',
    },
    {
      id: 'gal-3',
      title: 'Etiquetagem e Controlo de Lote',
      category: 'paletizacao',
      caption:
        'Identificação rigorosa por palete, quantidade de caixas, peso líquido e rastreabilidade de lote.',
      metricBadge: '208 Caixas · 449 kg',
      image: '/images/ops/etiquetagem-palete.jpg',
    },
    {
      id: 'gal-4',
      title: 'Equipa em Operação Frigorífica',
      category: 'equipa',
      caption:
        'Operacionais equipados em descarga manual de mercadoria congelada com separação por referência.',
      metricBadge: 'Reefer / Congelados',
      image: '/images/ops/equipa-descarga-manual.jpg',
    },
    {
      id: 'gal-5',
      title: 'Receção de Contentor Reefer 45R1',
      category: 'contentores',
      caption:
        'Acompanhamento de abertura e preparação de descarga para contentores marítimos de grande capacidade.',
      metricBadge: '34.000 kg Bruto',
      image: '/images/ops/contentor-hapag-cais.jpg',
    },
    {
      id: 'gal-6',
      title: 'Proteção com Rede de Segurança',
      category: 'contentores',
      caption:
        'Organização de carga solta com contenção na porta do contentor para abertura segura no cais.',
      metricBadge: 'Carga Segura',
      image: '/images/ops/contentor-rede-seguranca.jpg',
    },
    {
      id: 'gal-7',
      title: 'Coordenação em Cais de Carga',
      category: 'equipa',
      caption:
        'Trabalho coordenado em equipa para acelerar o escoamento de mercadoria e libertar o cais dentro do prazo.',
      metricBadge: 'Equipa Dedicada',
      image: '/images/ops/equipa-organizacao-caixas.jpg',
    },
  ],
  testimonials: [
    {
      id: 'test-1',
      quote:
        'Tivemos um camião com duas paletes tombadas ao final da tarde e precisávamos de libertar o cais antes das 20h. A equipa da WL Lagares chegou rápido ao Carregado, separou as caixas e refez tudo com precisão.',
      author: 'Ricardo Almeida',
      role: 'Coordenador de Armazém',
      company: 'Operador Logístico do Carregado',
      location: 'Carregado, Lisboa',
      serviceTag: 'Recuperação de Carga Tombada',
    },
    {
      id: 'test-2',
      quote:
        'Trabalhamos frequentemente com contentores de 40 pés de produtos congelados. A pontualidade e a organização na separação por lote fizeram toda a diferença para reduzirmos o tempo de descarga.',
      author: 'Helena Ferreira',
      role: 'Gestora de Receção e Stock',
      company: 'Importadora Agroalimentar',
      location: 'Azambuja',
      serviceTag: 'Contentores 40 Pés',
    },
    {
      id: 'test-3',
      quote:
        'O facto de contratarmos à hora para picos de paletização e etiquetagem dá-nos previsibilidade de custos. O contacto direto com o Wellington resolve qualquer urgência sem complicações.',
      author: 'Tiago Mendes',
      role: 'Diretor de Operações',
      company: 'Distribuidora Industrial',
      location: 'Vila Franca de Xira',
      serviceTag: 'Paletização à Hora',
    },
  ],
  social: {
    whatsappNumber: '351930421214',
    whatsappDefaultMessage:
      'Olá WL Lagares, gostaria de pedir disponibilidade e orçamento para um serviço operacional.',
    facebookUrl: '',
    instagramUrl: '',
    linkedinUrl: '',
    googleBusinessUrl: '',
    tiktokUrl: '',
  },
  seo: {
    siteUrl: 'https://wlagares.pt',
    metaTitle: 'WL Lagares | Carregamento de Contentores e Paletização no Carregado, Lisboa',
    metaDescription:
      'Empresa prestadora de serviços no Carregado (Lisboa): carregamento e descarregamento manual de contentores de 20 e 40 pés, paletização à hora, cargas tombadas e mota elétrica.',
    metaKeywords:
      'carregamento de contentores carregado, descarregamento de contentores lisboa, paletização à hora, recuperação carga tombada camião, mão de obra logística carregado, carga descarga mota elétrica, wl lagares',
    ogTitle: 'WL Lagares — Mão de Obra Especializada para Contentores e Armazéns',
    ogDescription:
      'Sediados no Carregado, Distrito de Lisboa. Contentores 20/40 pés, paletização à hora, cargas tombadas e mota elétrica em horário laboral e pós-laboral.',
    ogImage: '/images/ops/contentor-cheio-estiva.jpg',
    facebookPixelId: '',
    facebookPixelEnabled: false,
    googleAnalyticsId: '',
    googleTagManagerId: '',
    googleSiteVerification: '',
    businessTypeSchema: 'LocalBusiness',
    serviceAreaSchema: 'Carregado, Alenquer, Azambuja, Vila Franca de Xira, Distrito de Lisboa, Portugal',
    robotsIndex: true,
  },
  security: {
    username: DEFAULT_ADMIN_USERNAME,
    passwordHash: DEFAULT_ADMIN_PASSWORD_HASH,
  },
};
