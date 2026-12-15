/**
 * Conteúdo da seção "CNH hoje". Conferido em dezembro de 2026 com base na Resolução Contran
 * nº 1.020/2025, na Portaria Senatran nº 923/2025 e em comunicados do Detran-MG / Agência Minas.
 * As regras mudam: revise este arquivo sempre que houver alteração oficial.
 */
export const checkedAt = 'dezembro de 2026';
export const officialUrl = 'https://transito.mg.gov.br/';

export const changes = [
  {
    id: 'autoescola', source: { label: 'Resolução Contran nº 1.020/2025', url: 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf' }, icon: 'school', tag: 'Contran · Res. 1.020/2025',
    title: 'A autoescola deixou de ser obrigatória',
    text: 'As aulas práticas podem ser feitas com um instrutor autônomo credenciado pelo Detran, sem matrícula em autoescola. Você escolhe com quem aprender.',
  },
  {
    id: 'horas', source: { label: 'Portaria Senatran nº 923/2025', url: 'https://www.gov.br/transportes/pt-br/assuntos/transito/arquivos-senatran/portarias/2025/Portaria9232025.pdf' }, icon: 'clock', tag: 'Antes: 20 horas',
    title: 'Mínimo de 2 horas de aula prática',
    text: 'A carga mínima para a categoria B caiu de 20 para 2 horas. Mas mínimo não é o ideal: quem nunca dirigiu costuma precisar de mais tempo para ir à prova com segurança.',
  },
  {
    id: 'teorico', source: { label: 'Resolução Contran nº 1.020/2025', url: 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf' }, icon: 'phone', tag: 'App CNH do Brasil',
    title: 'Curso teórico mais flexível',
    text: 'O curso teórico pode ser feito a distância, inclusive pelo aplicativo oficial CNH do Brasil, ou presencialmente. A prova teórica continua obrigatória.',
  },
  {
    id: 'baliza', source: { label: 'Agência Minas (governo de MG)', url: 'https://www.agenciaminas.mg.gov.br/noticia/minas-gerais-adota-novo-modelo-de-exames-de-direcao-a-partir-desta-sexta-feira-13-2-129077' }, icon: 'parking', tag: 'Minas · desde 13/02/2026',
    title: 'A baliza não reprova mais sozinha',
    text: 'No novo modelo de exame de Minas, a baliza continua na prova, mas faz parte do percurso e não tem mais tempo cronometrado. O examinador avalia o conjunto da sua condução, não um erro isolado.',
  },
  {
    id: 'agendamento', source: { label: 'Agência Minas (governo de MG)', url: 'https://www.agenciaminas.mg.gov.br/noticia/candidatos-a-habilitacao-aprovados-nas-etapas-anteriores-ja-podem-agendar-exame-pratico-diretamente-no-site-do-detran-mg-128988' }, icon: 'calendar', tag: 'Detran-MG',
    title: 'Exame prático marcado pela internet',
    text: 'A prova de direção agora é agendada direto no site do Detran-MG, na área de Habilitação, depois da aprovação nas etapas anteriores.',
  },
  {
    id: 'toxicologico', source: { label: 'Itatiaia', url: 'https://www.itatiaia.com.br/brasil/sudeste/mg/vai-tirar-a-carteira-de-carro-ou-moto-entenda-a-nova-exigencia-do-exame-toxicologico-em-mg/' }, icon: 'flask', tag: 'Minas · desde 20/06/2026',
    title: 'Exame toxicológico também para carro',
    text: 'Nos novos processos de primeira habilitação das categorias A e B, o exame toxicológico passou a ser exigido antes da emissão da Permissão para Dirigir.',
  },
] as const;

export const steps = [
  { title: 'Abra o processo', text: 'Pelo aplicativo CNH do Brasil ou pelo site do Detran-MG. É preciso ter 18 anos, saber ler e escrever e ter CPF e documento de identidade.' },
  { title: 'Exames médico e psicológico', text: 'Feitos em clínicas credenciadas pelo Detran-MG.' },
  { title: 'Curso e prova teórica', text: 'Faça o curso teórico e a prova de legislação. Aprovado, você recebe a Licença de Aprendizagem (LADV).' },
  { title: 'Aulas práticas', text: 'Com a LADV em mãos, faça as aulas com autoescola ou instrutor autônomo credenciado. Elas ficam registradas no sistema.' },
  { title: 'Exame prático', text: 'Com a Paula, você não precisa se preocupar com o agendamento: ela cuida de tudo na hora de marcar a prova.' },
  { title: 'Permissão para Dirigir', text: 'Aprovado, você recebe a PPD, válida por um ano. Sem infrações graves, ela vira a CNH definitiva.' },
] as const;
