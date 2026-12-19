import type { Business } from '../types/business';

/**
 * ÚNICA fonte das informações comerciais.
 * Campos vazios / null fazem o site omitir a informação e nunca geram links falsos.
 * Veja PENDENCIAS_CONTEUDO.md.
 */
export const business: Business = {
  name: 'Paula Gabriela · Instrutora de Direção',
  shortName: 'Paula Gabriela',
  role: 'Instrutora de direção credenciada pelo Detran\u2011MG',
  tagline: 'Bora dirigir?',
  city: 'Belo Horizonte',
  state: 'MG',
  credentialedSince: 2016,
  neighborhoodsServed: 26,
  car: 'Hyundai HB20 automático',

  // Somente dígitos, com 55 + DDD. Informado: +55 31 9 8260-1117
  whatsappNumber: '5531982601117',
  phoneDisplay: '(31) 98260-1117',

  // Perfil no Instagram (@paulagabrielainstrutora, visto nas artes dos posts)
  instagramUrl: 'https://www.instagram.com/paulagabrielainstrutora/',

  // Perfil no Google Maps (cid = identificador do perfil)
  googleReviewsUrl: 'https://www.google.com/maps?cid=17493367525441343465',

  openingHours: [
    { days: 'Segunda a sexta', hours: '6h às 18h30', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '06:00', closes: '18:30' },
  ],
};

export const yearsCredentialed = new Date().getFullYear() - business.credentialedSince;

/** Formata um valor em reais, ex.: 1150 → "R$ 1.150". */
export const brl = (v: number) =>
  'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 });

/**
 * Mensagens pré-preenchidas (WhatsApp). Cada CTA do site usa a sua.
 * Ajuste o texto aqui; nenhum componente precisa ser editado.
 */
// Mensagens que já chegam escritas no WhatsApp, uma para cada botão: cordiais e explicando
// de onde a pessoa veio e o que quer, para a Paula responder sem precisar perguntar de novo.
const hi = 'Olá, Paula! Tudo bem?';
const thanks = 'Desde já, agradeço!';
export const messages = {
  /** "Conversar com a Paula" (Quem vai te ensinar) e o número de telefone no Contato */
  general: `${hi} Conheci o seu trabalho pelo site e gostaria de saber mais sobre as suas aulas de direção em carro automático. Pode me contar como funcionam? ${thanks}`,
  /** "Agendar aula" (topo, menu, barra do celular e rodapé) */
  booking: `${hi} Vi o seu site e gostaria de agendar uma aula de direção em carro automático. Quais dias e horários você tem disponíveis? ${thanks}`,
  /** "Quero perder o medo" (Medo de dirigir) */
  fear: `${hi} Vi no seu site que você é especialista em alunos com medo de dirigir, e esse é o meu caso. Gostaria de conversar sobre como seriam as aulas para eu ganhar confiança no meu tempo. ${thanks}`,
  /** "Quero tirar minha CNH" (Aulas › Primeira habilitação) */
  firstLicense: `${hi} Estou tirando a minha primeira habilitação (categoria B) e gostaria de fazer as aulas práticas com você, em carro automático. Pode me explicar como funcionam as aulas e o passo a passo até a prova? ${thanks}`,
  /** "Quero voltar a dirigir" (Aulas › Já sou habilitado) */
  licensed: `${hi} Já tenho CNH, mas estou sem prática ou com receio de dirigir, e gostaria de fazer algumas aulas para voltar a dirigir com segurança. Podemos conversar sobre como seriam? ${thanks}`,
  /** "Quero treinar para a prova" (Aulas › Preparação para o exame) */
  exam: `${hi} Quero me preparar para o exame prático do Detran-MG e vi no seu site que você também cuida do agendamento da prova. Pode me explicar como funciona a preparação? ${thanks}`,
  /** reserva, sem botão no momento */
  automatic: `${hi} Gostaria de fazer aulas para aprender a dirigir carro automático. Pode me explicar como funcionam? ${thanks}`,
  /** "Combinar endereço" (Levo e trago) e "Consultar meu endereço" (Contato) */
  pickup: `${hi} Vi no seu site que você busca o aluno e deixa onde ele quiser. Gostaria de confirmar se você atende o meu bairro, que é: `,
  /** "Consulte as condições do momento" (Preços) */
  promo: `${hi} Vi os valores das aulas no seu site e gostaria de saber se há alguma promoção ou condição especial no momento. ${thanks}`,
  /** "Chamar no WhatsApp" (Contato) */
  contact: `${hi} Vim pelo seu site e gostaria de conversar sobre as aulas de direção para combinarmos o melhor dia e horário para começar. ${thanks}`,
  /** "Tirar uma dúvida com a Paula" (CNH hoje) */
  questions: `${hi} Li no seu site sobre as novas regras da CNH em Minas Gerais e fiquei com uma dúvida: `,
};
