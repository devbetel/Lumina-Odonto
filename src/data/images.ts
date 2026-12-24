export type ImageAsset = {
  /** Nome base dos arquivos em public/images (sem largura e sem extensão). */
  name: string
  alt: string
  /** Dimensões de referência (maior variante) para evitar CLS. */
  width: number
  height: number
  /** Larguras disponíveis em public/images. */
  widths: number[]
  /** object-position opcional para enquadramentos específicos. */
  position?: string
}

export const IMAGES = {
  heroSmile: {
    name: 'hero-smile',
    alt: 'Mulher adulta sorrindo de forma espontânea ao ar livre, com luz natural e palmeiras ao fundo.',
    width: 1280,
    height: 1600,
    widths: [640, 960, 1280],
    position: '50% 38%',
  },
  clinicConsult: {
    name: 'clinic-consult',
    alt: 'Dentista mostrando uma imagem digital do sorriso para uma paciente sentada na cadeira odontológica.',
    width: 1280,
    height: 1024,
    widths: [640, 960, 1280],
  },
  teamHelena: {
    name: 'team-helena',
    alt: 'Retrato ilustrativo de uma profissional de jaleco branco sorrindo ao ar livre, usado para representar a fictícia Dra. Helena Prado.',
    width: 800,
    height: 1000,
    widths: [400, 800],
  },
  teamRafael: {
    name: 'team-rafael',
    alt: 'Retrato ilustrativo de um profissional de jaleco branco e óculos, usado para representar o fictício Dr. Rafael Nunes.',
    width: 800,
    height: 1000,
    widths: [400, 800],
  },
  teamCamila: {
    name: 'team-camila',
    alt: 'Retrato ilustrativo de uma profissional de scrub verde-petróleo sorrindo, usado para representar a fictícia Dra. Camila Reis.',
    width: 800,
    height: 1000,
    widths: [400, 800],
  },
  galleryOperatory: {
    name: 'gallery-operatory',
    alt: 'Consultório odontológico moderno com cadeira vinho, armários brancos e janelas amplas com vista para a cidade.',
    width: 1280,
    height: 800,
    widths: [640, 960, 1280],
  },
  galleryBright: {
    name: 'gallery-bright',
    alt: 'Sala de atendimento odontológico clara e equipada, com cadeira odontológica e monitores.',
    width: 960,
    height: 640,
    widths: [640, 960],
  },
  galleryNatural: {
    name: 'gallery-natural',
    alt: 'Consultório odontológico com parede de pedra, plantas e luz natural, onde um dentista atende uma paciente.',
    width: 960,
    height: 640,
    widths: [640, 960],
  },
  galleryDetail: {
    name: 'gallery-detail',
    alt: 'Escovas de dentes de bambu em um pote de vidro ao lado de um ramo de eucalipto sobre uma bancada clara.',
    width: 800,
    height: 800,
    widths: [480, 800],
  },
} as const satisfies Record<string, ImageAsset>
