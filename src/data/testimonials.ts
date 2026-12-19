import type { Testimonial } from '../types/business';

/**
 * Somente avaliações REAIS, com o texto exatamente como foi publicado no Google.
 * Todas as desta lista são 5 estrelas (o componente exibe 5 estrelas em cada cartão).
 * Vazio = a seção não é exibida.
 */
export const testimonials: Testimonial[] = [
  { id: 'naiara', author: 'Naiara', quote: 'Profissional nota 10! Ótima didática, super paciente e dedicada. Fui aprovada hoje e só tenho a agradecer por todo o suporte e paciência durante as aulas. Indico demais o trabalho da Paula.' },
  { id: 'leo', author: 'Leo', quote: 'Excelente instrutora, super didática e paciente nas aulas. Ensina cada detalhe que faz muiiiitaaa diferença na hora do exame.\nSuper indico.' },
  { id: 'daniel', author: 'Daniel', quote: 'A melhor instrutora. Passa muita confiança, ensina tudo com muita clareza e ajuda em todos os momentos, do início ao fim. Ela explica todas as regras e normas de trânsito além de te preparar para o exame. O atendimento dela é excepcional. Vale cada centavo. Procurem a Paula e tirem sua carteira com ela, ela é sensacional.' },
  { id: 'alex', author: 'Alex', quote: 'Recomendo demais! A Paula é uma excelente instrutora, super paciente e atenciosa. Graças a ela consegui perder o medo de dirigir e hoje me sinto muito mais seguro no trânsito. Nota 10!' },
  { id: 'arthur', author: 'Arthur', quote: 'A Instrutora Paula é excepcional em seu serviço, graças a ela consegui tirar minha CNH e possuir um excelente desenvolvimento no trânsito graças as suas orientações, com certeza indico ela.' },
  { id: 'marco', author: 'Marco', quote: 'A Paula Gabriela, é uma Instrutora sensacional . Me fez com medo de dirigir, para uma mulher segura no volante e que passou na prova prática de primeira.muito feliz com serviços prestados é o tipo de profissional que realmente faz diferença na vida das pessoas.' },
  { id: 'matheus', author: 'Matheus', quote: 'Só tenho a agradecer à instrutora Paula por toda a confiança, paciência e tranquilidade que me transmitiu durante as aulas de direção. Graças à sua excelente forma de ensinar, consegui ser aprovado logo no meu primeiro exame! Super recomendo seu trabalho.' },
  { id: 'flaviana', author: 'Flaviana', quote: 'Paula é sensacional. Quero agradecer de coração por todo o aprendizado, dedicação, competência e paciencia durante as aulas. Sua forma de ensinar e transmitir confiança, especialmente com a orientação no dia do exame, foram fundamentais para me ajudar a manter a calma e enfrentar esse momento com segurança. Obrigada por fazer parte dessa realização. Essa conquista também tem um pouquinho de você!  🚗❤️🙌🏾' },
  { id: 'camila', author: 'Camila', quote: 'Indico muito a Paula! Gente boa demais, extremamente paciente, comprometida e ótima profissional!\nAlém do mais o veículo dela é excelente!  Carro automático é mil vezes mais fácil e confortável de dirigir. Eu já havia feito um exame com o manual e fui reprovada.\nCom a Paula, a aprovação foi de 1ª!\nMinha melhor escolha !!' },
];
