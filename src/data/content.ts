import type { LucideIcon } from 'lucide-react'
import {
  Bone,
  CalendarCheck,
  Clock3,
  Gem,
  HeartHandshake,
  ScanFace,
  ScanLine,
  ShieldCheck,
  Siren,
  Smile,
  Sparkles,
} from 'lucide-react'
import { IMAGES, type ImageAsset } from './images'

export const site = {
  name: 'Lumina',
  descriptor: 'Odontologia',
  fullName: 'Lumina Odontologia',
    imagesNote: 'Imagens ilustrativas.',
  url: 'https://lumina-odontologia.example',
} as const

export type NavItem = {
  label: string
  href: string
}

export const navItems: NavItem[] = [
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'A Clínica', href: '#clinica' },
  { label: 'Equipe', href: '#equipe' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
]

export type HeroBadge = {
  icon: LucideIcon
  label: string
}

export const heroContent = {
  eyebrow: 'Odontologia com hora marcada · Moema, São Paulo',
  title: 'Odontologia para viver sem pensar no sorriso.',
  subtitle:
    'Na Lumina, cada tratamento começa com escuta, diagnóstico preciso e um plano explicado sem pressa.',
  primaryCta: { label: 'Agendar avaliação', href: '#contato' },
  secondaryCta: { label: 'Conhecer tratamentos', href: '#tratamentos' },
  image: IMAGES.heroSmile as ImageAsset,
  imageCaption: {
    title: 'Sua próxima consulta',
    text: 'Hora marcada, sem pressa.',
  },
  badges: [
    { icon: HeartHandshake, label: 'Atendimento humanizado' },
    { icon: ScanFace, label: 'Tecnologia digital' },
    { icon: CalendarCheck, label: 'Hora marcada' },
  ] satisfies HeroBadge[],
} as const

export type TrustPoint = {
  icon: LucideIcon
  label: string
}

export const trustPoints: TrustPoint[] = [
  { icon: HeartHandshake, label: 'Escuta antes de qualquer indicação' },
  { icon: ShieldCheck, label: 'Protocolos rigorosos de biossegurança' },
  { icon: ScanFace, label: 'Diagnóstico digital e plano explicado' },
  { icon: Clock3, label: 'Horários reservados, sem pressa' },
]

export type Treatment = {
  id: string
  title: string
  summary: string
  detail: string[]
  includes: string[]
  icon: LucideIcon
}

export const treatmentsIntro = {
  eyebrow: 'Tratamentos',
  title: 'Cuidado para cada fase do seu sorriso',
  description:
    'Da prevenção à reabilitação estética, cada plano é pensado para o seu tempo e para o que faz sentido para a sua saúde bucal.',
} as const

export const treatments: Treatment[] = [
  {
    id: 'ortodontia',
    title: 'Ortodontia',
    summary:
      'Aparelhos convencionais, estéticos e alinhadores transparentes para alinhar os dentes com acompanhamento de perto.',
    detail: [
      'O planejamento ortodôntico começa com imagens digitais e um estudo do encaixe dos dentes e da mordida. A partir disso, definimos juntos a opção que combina com a sua rotina — do aparelho fixo aos alinhadores transparentes.',
      'Cada etapa é explicada antes de começar, com revisões programadas e ajustes finos até o resultado final.',
    ],
    includes: [
      'Avaliação ortodôntica com registros digitais',
      'Aparelho fixo, estético ou alinhadores',
      'Acompanhamento mensal e contenção ao final',
    ],
    icon: Smile,
  },
  {
    id: 'implantes',
    title: 'Implantes',
    summary:
      'Reposição de dentes perdidos com implantes planejados digitalmente, priorizando conforto e previsibilidade.',
    detail: [
      'Quando falta um ou mais dentes, o implante devolve função e estimula o osso de forma natural. Usamos tomografia e planejamento digital para avaliar a melhor posição antes de qualquer procedimento.',
      'O plano é dividido em etapas claras, com orientações por escrito e acompanhamento de perto em todas as fases.',
    ],
    includes: [
      'Avaliação com tomografia e planejamento digital',
      'Implantes unitários ou múltiplos',
      'Manutenção e revisão periódica',
    ],
    icon: Bone,
  },
  {
    id: 'clareamento',
    title: 'Clareamento',
    summary:
      'Clareamento dental supervisionado, com controle de sensibilidade e um tom natural que combina com você.',
    detail: [
      'O clareamento é indicado depois de uma avaliação que descarta cáries, retrações gengivais e restaurações antigas. Assim, o resultado é previsível e seguro.',
      'Você recebe um plano personalizado, com opções de consultório ou caseiro supervisionado, e acompanhamento até o tom desejado.',
    ],
    includes: [
      'Avaliação prévia da saúde bucal',
      'Protocolo de consultório ou caseiro supervisionado',
      'Orientações de manutenção e prevenção',
    ],
    icon: Sparkles,
  },
  {
    id: 'estetica-dental',
    title: 'Estética dental',
    summary:
      'Facetas, restaurações estéticas e harmonização do sorriso com olhar atento às proporções do seu rosto.',
    detail: [
      'Estética, para nós, não é padronizar sorrisos. É equilibrar forma, cor e textura dos dentes com seus traços, preservando o máximo de estrutura dental.',
      'Fazemos um planejamento com fotos e simulações para você visualizar as possibilidades antes de decidir.',
    ],
    includes: [
      'Planejamento do sorriso com fotos e simulação',
      'Facetas e restaurações estéticas',
      'Ajustes finais e polimento',
    ],
    icon: Gem,
  },
  {
    id: 'prevencao',
    title: 'Prevenção e limpeza',
    summary:
      'Limpeza profissional, orientação de higiene e revisões periódicas para evitar que problemas apareçam.',
    detail: [
      'A consulta de prevenção é o melhor investimento para manter o sorriso saudável. Removemos placa e tártaro, avaliamos gengivas e dentes e ajustamos a sua rotina de higiene.',
      'Também identificamos sinais precoces de cáries e desgastes, resolvendo pequenas questões antes que virem tratamentos maiores.',
    ],
    includes: [
      'Profilaxia, remoção de tártaro e polimento',
      'Orientação de higiene bucal personalizada',
      'Plano de revisões periódicas',
    ],
    icon: ShieldCheck,
  },
  {
    id: 'urgencia',
    title: 'Urgência odontológica',
    summary:
      'Atendimento prioritário para dores, fraturas e imprevistos, com acolhimento e alívio rápido do desconforto.',
    detail: [
      'Imprevistos acontecem. Reservamos horários para urgências e priorizamos primeiro o alívio da dor e a estabilização do caso.',
      'Depois do atendimento inicial, você entende o que aconteceu e quais são os próximos passos, sem decisões precipitadas.',
    ],
    includes: [
      'Avaliação e alívio da dor',
      'Atendimento para fraturas e perda de restauração',
      'Orientação e plano de continuidade',
    ],
    icon: Siren,
  },
]

export const clinicContent = {
  eyebrow: 'A Clínica',
  title: 'Um cuidado que começa por ouvir',
  paragraphs: [
    'A Lumina nasceu de uma ideia simples: ir ao dentista não precisa ser um momento de tensão. Em Moema, criamos um espaço leve, silencioso e organizado para que você tenha tempo de conversar, entender e decidir com calma.',
    'Cada avaliação começa pela sua história — o que incomoda, o que você quer preservar e o que prefere evitar. Só depois vêm o exame clínico, as imagens digitais e um plano explicado em linguagem clara, com alternativas e prioridades.',
    'Trabalhamos com hora marcada, materiais de linha, protocolos rigorosos de biossegurança e uma equipe que acompanha você entre as consultas. Ciência, cuidado e estética andam juntos — sem atalhos e sem pressa.',
  ],
  bullets: [
    {
      icon: HeartHandshake,
      title: 'Escuta ativa em todas as consultas',
      text: 'Seu tempo e suas prioridades guiam cada decisão do plano.',
    },
    {
      icon: ScanLine,
      title: 'Diagnóstico apoiado em imagem digital',
      text: 'Radiografias e escaneamentos explicados na tela, sem termos difíceis.',
    },
    {
      icon: ShieldCheck,
      title: 'Biossegurança e materiais rastreados',
      text: 'Protocolos de esterilização e insumos de procedência rastreada.',
    },
  ],
  quote:
    '“Fundei a Lumina para ser o tipo de clínica em que eu também gostaria de ser atendida: calma, transparente e atenta aos detalhes.”',
  quoteAuthor: 'Dra. Helena Prado',
  quoteRole: 'Fundadora e ortodontista · CRO-SP 00.000 (fictício)',
  image: IMAGES.clinicConsult as ImageAsset,
  imageCaption: 'Avaliação com imagens digitais, explicadas na tela.',
} as const

export type FirstVisitStep = {
  number: string
  title: string
  text: string
}

export const firstVisit = {
  eyebrow: 'Primeira consulta',
  title: 'Três passos, sem surpresas',
  description:
    'Você sabe exatamente o que esperar antes de sentar na cadeira. E decide cada etapa com calma.',
  steps: [
    {
      number: '01',
      title: 'Agende',
      text: 'Escolha o melhor dia e horário pelo formulário ou WhatsApp. Confirmamos sua vaga e enviamos um lembrete antes da consulta.',
    },
    {
      number: '02',
      title: 'Avaliação e plano',
      text: 'Reservamos tempo para ouvir você, examinar com calma e mostrar as imagens do seu sorriso. Você sai com um plano claro, prioridades e valores.',
    },
    {
      number: '03',
      title: 'Tratamento e acompanhamento',
      text: 'Se fizer sentido seguir, agendamos as etapas no seu ritmo. Depois de cada fase, revisamos o resultado e ajustamos o cuidado.',
    },
  ] satisfies FirstVisitStep[],
} as const

export type TeamMember = {
  name: string
  specialty: string
  cro: string
  bio: string
  image: ImageAsset
}

export const teamContent = {
  eyebrow: 'Equipe',
  title: 'Quem cuida do seu sorriso',
  description:
    'Profissionais com formações complementares que conversam entre si antes de propor qualquer tratamento.',
  note: 'Equipe, currículos e registros fictícios. Retratos ilustrativos de banco de imagens.',
  members: [
    {
      name: 'Dra. Helena Prado',
      specialty: 'Ortodontia',
      cro: 'CRO-SP 00.000 (fictício)',
      bio: 'Fundadora da Lumina. Gosta de explicar cada etapa do aparelho e dos alinhadores com calma e clareza.',
      image: IMAGES.teamHelena as ImageAsset,
    },
    {
      name: 'Dr. Rafael Nunes',
      specialty: 'Implantodontia',
      cro: 'CRO-SP 00.000 (fictício)',
      bio: 'Focado em reabilitação oral, planejamento digital e cirurgias minimamente invasivas.',
      image: IMAGES.teamRafael as ImageAsset,
    },
    {
      name: 'Dra. Camila Reis',
      specialty: 'Estética dental',
      cro: 'CRO-SP 00.000 (fictício)',
      bio: 'Cuida dos detalhes que fazem diferença no sorriso natural: dentes, gengiva e expressão facial em harmonia.',
      image: IMAGES.teamCamila as ImageAsset,
    },
  ] satisfies TeamMember[],
} as const

export type Testimonial = {
  quote: string
  name: string
  context: string
  initials: string
  rating: number
}

export const testimonialsContent = {
  eyebrow: 'Depoimentos',
  title: 'A confiança de quem é cuidado com calma',
  description:
    'Histórias curtas de pessoas que passaram pela avaliação e decidiram cuidar do sorriso no próprio ritmo.',
  note: 'Depoimentos ilustrativos — textos e nomes fictícios, criados para este projeto de portfólio.',
  items: [
    {
      quote:
        'Fui sem saber se queria tratar ou só entender melhor. Saí da avaliação com um plano claro, sem pressão e com todas as minhas dúvidas respondidas com calma.',
      name: 'Mariana A.',
      context: 'Paciente de Ortodontia',
      initials: 'MA',
      rating: 5,
    },
    {
      quote:
        'O que mais me marcou foi a pontualidade e o cuidado em explicar cada etapa. Fiz meus implantes no meu ritmo e me senti acompanhada do início ao fim.',
      name: 'João P.',
      context: 'Paciente de Implantodontia',
      initials: 'JP',
      rating: 5,
    },
    {
      quote:
        'Eu tinha vergonha de sorrir em fotos. O clareamento foi leve, no tom natural que eu queria, e a equipe me deixou à vontade desde a primeira conversa.',
      name: 'Carolina M.',
      context: 'Paciente de Estética dental',
      initials: 'CM',
      rating: 5,
    },
  ] satisfies Testimonial[],
} as const

export type GalleryItem = {
  image: ImageAsset
  caption: string
  sizes: string
}

export const galleryContent = {
  eyebrow: 'Por dentro da Lumina',
  title: 'Ambientes que acalmam antes da cadeira',
  description:
    'Luz natural, materiais quentes e tecnologia discreta. Um espaço pensado para você chegar, respirar e ser bem recebido.',
  note: 'Fotos ilustrativas de ambientes.',
  items: [
    {
      image: IMAGES.galleryOperatory as ImageAsset,
      caption: 'Consultório com vista para a cidade',
      sizes: '(min-width: 1280px) 680px, (min-width: 768px) 55vw, 92vw',
    },
    {
      image: IMAGES.galleryBright as ImageAsset,
      caption: 'Sala de atendimento com luz natural',
      sizes: '(min-width: 1280px) 480px, (min-width: 768px) 40vw, 92vw',
    },
    {
      image: IMAGES.galleryDetail as ImageAsset,
      caption: 'Higiene e prevenção',
      sizes: '(min-width: 1280px) 200px, (min-width: 768px) 18vw, 92vw',
    },
    {
      image: IMAGES.galleryNatural as ImageAsset,
      caption: 'Integrado ao jardim',
      sizes: '(min-width: 1280px) 300px, (min-width: 768px) 26vw, 92vw',
    },
  ] satisfies GalleryItem[],
} as const

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export const faqContent = {
  eyebrow: 'Dúvidas',
  title: 'Perguntas frequentes',
  description:
    'Reunimos aqui as dúvidas mais comuns de quem está conhecendo a Lumina. Se a sua não estiver na lista, é só chamar.',
  note: 'Respostas ilustrativas para este projeto conceitual.',
  items: [
    {
      id: 'primeira-consulta',
      question: 'Como funciona a primeira consulta?',
      answer:
        'A primeira consulta é uma avaliação completa, com tempo reservado para ouvir você. Conversamos sobre sua história, seus objetivos e preocupações; em seguida, fazemos o exame clínico e, quando necessário, imagens digitais. Você recebe uma explicação clara do diagnóstico e das opções de tratamento, com prioridades e valores, sem compromisso de iniciar no mesmo dia.',
    },
    {
      id: 'convenios',
      question: 'Vocês atendem convênios?',
      answer:
        'Nossa proposta é de atendimento particular com opções de parcelamento. Não atendemos convênios, o que nos permite reservar tempo adequado para cada consulta. O projeto é conceitual e os dados são ilustrativos.',
    },
    {
      id: 'urgencias',
      question: 'Atendem urgências?',
      answer:
        'Sim. Reservamos horários diários para urgências como dor forte, fratura de dente, trauma ou perda de restauração. Ligue ou envie mensagem pelo WhatsApp: nossa equipe orienta os primeiros cuidados e encaixa você o quanto antes, conforme a disponibilidade. Telefone e WhatsApp fictícios.',
    },
    {
      id: 'localizacao',
      question: 'Onde fica a clínica e há estacionamento?',
      answer:
        'Estamos na Rua dos Bem-Te-Vis, 428, em Moema, São Paulo — a poucos minutos da Av. Ibirapuera e do metrô (endereço fictício). Há estacionamento com valet no prédio e vagas para bicicletas.',
    },
    {
      id: 'pagamento',
      question: 'Quais formas de pagamento?',
      answer:
        'Aceitamos Pix, cartões de crédito e débito, e transferência bancária. Tratamentos mais extensos podem ser parcelados em até 12 vezes no cartão, com condições apresentadas no plano. Valores e condições são ilustrativos.',
    },
    {
      id: 'remarcar',
      question: 'Posso remarcar minha consulta?',
      answer:
        'Pode, sim. Pedimos apenas que avise com pelo menos 24 horas de antecedência para que possamos oferecer o horário a outra pessoa. Remarcações feitas com antecedência não têm custo. Regra ilustrativa.',
    },
  ] satisfies FaqItem[],
} as const

export const contactContent = {
  eyebrow: 'Contato',
  title: 'Vamos cuidar do seu sorriso',
  description:
    'Conte o que você procura ou apenas agende sua avaliação. Respondemos em horário comercial, com calma e sem enrolação.',
  address: {
    line1: 'Rua dos Bem-Te-Vis, 428 — Moema',
    line2: 'São Paulo/SP · 04542-000',
    note: 'Endereço fictício',
  },
  phone: { label: '(11) 4002-8922', note: 'Telefone fictício' },
  whatsapp: { label: '(11) 99999-0000', note: 'WhatsApp fictício' },
  email: { label: 'ola@luminaodontologia.com.br', note: 'E-mail fictício' },
  hours: [
    { label: 'Segunda a sexta', value: '8h às 19h' },
    { label: 'Sábado', value: '8h às 13h' },
  ],
  hoursNote: 'Horários fictícios · atendimento com hora marcada',
  parkingNote: 'Estacionamento com valet no local (ilustrativo).',
  mapLabel:
    'Mapa ilustrativo da localização fictícia da Lumina Odontologia em Moema, com as avenidas Ibirapuera e dos Bandeirantes e a estação de metrô Eucaliptos.',
  form: {
    title: 'Solicite seu horário',
    description:
      'Preencha os campos e retornaremos com opções de horário. Esta é uma demonstração: nenhum dado é enviado.',
    interestOptions: [
      { value: 'avaliacao', label: 'Ainda não sei — avaliação geral' },
      { value: 'ortodontia', label: 'Ortodontia' },
      { value: 'implantes', label: 'Implantes' },
      { value: 'clareamento', label: 'Clareamento' },
      { value: 'estetica-dental', label: 'Estética dental' },
      { value: 'prevencao', label: 'Prevenção e limpeza' },
      { value: 'urgencia', label: 'Urgência odontológica' },
    ],
  },
} as const

export const finalCtaContent = {
  eyebrow: 'Vamos começar?',
  title: 'Um sorriso cuidado começa com uma boa conversa.',
  description:
    'Agende sua avaliação em Moema e conheça uma forma mais leve de cuidar da saúde bucal.',
  cta: { label: 'Agendar avaliação', href: '#contato' },
  note: 'Atendimento particular · Hora marcada',
} as const

export const footerContent = {
  tagline: 'Odontologia com hora marcada em Moema, São Paulo. Um cuidado que começa por ouvir.',
  socialNote: 'Perfis fictícios criados apenas para ilustrar o layout.',
  columns: {
    navTitle: 'Navegar',
    contactTitle: 'Contato',
  },
} as const

export const treatmentOptions = contactContent.form.interestOptions
