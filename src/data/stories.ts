/**
 * "Histórias que dirigem sonhos" — série de posts da própria Paula no Instagram.
 * Fotos em src/assets/images/historias/ (geradas por tools/enhance-photos.mjs a partir de originals/).
 * Textos tirados das legendas dela (transcrições em originals/TRANSCRICOES.md).
 * Antes de publicar, confirme que os alunos que aparecem autorizam o uso da imagem no site.
 */
export interface Story {
  id: string;
  file: string;
  alt: string;
  text: string;
  position?: string;
  fit?: 'cover' | 'contain';
}

export const stories: Story[] = [
  // As duas primeiras chegaram sem legenda da Paula: o texto só descreve a foto.
  {
    id: 'aprovadas-dupla', file: 'aprovadas-dupla.jpg', position: 'center 20%',
    alt: 'Paula abraçada a duas alunas que seguram seus documentos, em frente ao HB20 automático das aulas',
    text: 'Duas alunas, duas conquistas e muitos sorrisos.',
  },
  {
    id: 'aprovado-resultado', file: 'aprovado-resultado.jpg', position: 'center 15%',
    alt: 'Paula e um aluno sorrindo, segurando juntos o resultado da prova ao lado do HB20 automático',
    text: 'Resultado na mão e sorriso no rosto: mais um aluno aprovado.',
  },
  {
    id: 'aprovado-baliza', file: 'aprovado-baliza.jpg', position: 'center 25%',
    alt: 'Paula sorrindo e apontando para um aluno recém-aprovado, ao lado do HB20 automático das aulas',
    text: 'Ele se dedicou, enfrentou o nervosismo e treinou cada baliza até chegar aqui.',
  },
  {
    id: 'aprovada-hb20', file: 'aprovada-hb20.jpg', position: 'center 35%',
    alt: 'Paula abraçada a uma aluna que segura o resultado da prova, ao lado do HB20 automático',
    text: 'Dedicação, foco e superação durante as aulas. Agora é aproveitar a liberdade.',
  },
  {
    id: 'capitulo-02', file: 'capitulo-02.jpg', position: 'center 20%',
    alt: 'Paula ao lado de uma aluna sorridente que segura o resultado da prova',
    text: 'Ela não precisava apenas aprender a dirigir. Precisava acreditar que era capaz.',
  },
  {
    id: 'aprovacao', file: 'aprovacao.jpg', position: 'center 30%',
    alt: 'Paula e uma aluna segurando juntas o resultado da aprovação',
    text: 'Nem toda conquista começa quando a pessoa pega o volante. Muitas começam quando ela decide enfrentar o medo.',
  },
  {
    id: 'capitulo-01', file: 'capitulo-01.jpg', position: 'center 62%',
    alt: 'Paula e uma aluna aprovada posando em frente ao carro de aula',
    text: 'Nem toda conquista começa com confiança. Muitas começam com medo e a sensação de que dirigir nunca será possível.',
  },
];
