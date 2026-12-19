export type Variant = 'hero' | 'road' | 'calm' | 'car' | 'pickup' | 'portrait';

export interface OpeningHoursEntry {
  /** Ex.: "Segunda a sexta" */
  days: string;
  /** Ex.: "6h às 18h30" */
  hours: string;
  /** Para o Google (JSON-LD): dias em inglês (schema.org) e horários HH:MM. */
  dayOfWeek: string[];
  opens: string;
  closes: string;
}

export interface Business {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  city: string;
  state: string;
  /** Ano do credenciamento como instrutora de trânsito. */
  credentialedSince: number;
  /** Quantos bairros de BH são atendidos (informado pela Paula no Instagram). */
  neighborhoodsServed: number;
  /** Modelo do carro usado nas aulas. */
  car: string;
  /** Somente dígitos com DDI+DDD, ex.: 5531900000000. Vazio = não configurado. */
  whatsappNumber: string;
  /** Número formatado para exibição. */
  phoneDisplay: string;
  /** URL completa do perfil. Vazio = não configurado. */
  instagramUrl: string;
  /** Perfil da Paula no Google Maps, com as avaliações. Vazio = não configurado. */
  googleReviewsUrl: string;
  openingHours: OpeningHoursEntry[] | null;
}

export interface PriceOption {
  id: string;
  /** Quantidade de aulas (0 = item avulso, como o aluguel do carro). */
  lessons: number;
  title: string;
  price: number;
  note: string;
  highlight?: boolean;
  waMessage: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  source?: string;
}
