import type { PriceOption } from '../types/business';

/** Duração de cada aula, em minutos. */
export const lessonMinutes = 50;

const money = (v: number) => `R$ ${v.toLocaleString('pt-BR')}`;
// Mensagens do WhatsApp de cada opção: dizem o que a pessoa escolheu e por quanto.
const pack = (n: number, price: number) => `Olá, Paula! Tudo bem? Vi no seu site o pacote de ${n} aulas de direção (${money(price)}) e tenho interesse. Podemos combinar os dias e horários? Desde já, agradeço!`;

// Edite valores e textos aqui. O valor por aula é calculado automaticamente.
export const prices: PriceOption[] = [
  { id: 'aula-1', lessons: 1, title: 'Aula avulsa', price: 120, note: 'Para experimentar, tirar uma dúvida pontual ou reforçar antes da prova.', waMessage: `Olá, Paula! Tudo bem? Gostaria de agendar uma aula avulsa de direção (${lessonMinutes} minutos, ${money(120)}). Quais dias e horários você tem disponíveis? Desde já, agradeço!` },
  { id: 'aula-5', lessons: 5, title: 'Pacote 5 aulas', price: 590, note: 'Bom para quem já tem alguma prática e quer ganhar confiança.', waMessage: pack(5, 590) },
  { id: 'aula-10', lessons: 10, title: 'Pacote 10 aulas', price: 1150, note: 'Tempo para evoluir com calma, do básico ao trânsito real.', highlight: true, waMessage: pack(10, 1150) },
  { id: 'aula-20', lessons: 20, title: 'Pacote 20 aulas', price: 2200, note: 'Para quem está começando do zero ou quer vencer o medo de vez.', waMessage: pack(20, 2200) },
];

/** Aluguel do carro de aula para o exame prático. */
export const examCar: PriceOption = {
  id: 'aluguel', lessons: 0, title: 'Aluguel do carro para a prova', price: 250,
  note: 'Faça o exame prático no mesmo carro em que treinou: ajuda muito a controlar o nervosismo.',
  waMessage: `Olá, Paula! Tudo bem? Vou fazer o exame prático do Detran-MG e gostaria de alugar o seu carro para a prova (${money(250)}). Podemos ver juntos a data e os detalhes? Desde já, agradeço!`,
};
