/**
 * Slots de imagem do site. Coloque o arquivo indicado em src/assets/images/ (nome exato) e ele
 * substitui automaticamente a composição gráfica — nenhuma outra edição é necessária.
 * Decisão: fotos de pessoas (alunos) aparecem só em "Histórias que dirigem sonhos" (src/data/stories.ts).
 */
export const slots = {
  hero: { file: 'hero.jpg', alt: 'Ilustração de um carro numa estrada indo de um ponto de partida até o destino' },
  paula: { file: 'paula.jpg', alt: 'Ilustração de um volante com um coração no centro' },
  carro: { file: 'carro.jpg', alt: 'Hyundai HB20 automático usado nas aulas de direção' },
} as const;
