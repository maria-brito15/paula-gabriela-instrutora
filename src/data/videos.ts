import type { ImageMetadata } from 'astro';

/**
 * Depoimentos em vídeo: cada `nome.mp4` de src/assets/videos precisa de uma capa `nome.jpg`.
 * Aparecem em ordem de nome; sem capa, o vídeo não é exibido.
 */
const files = import.meta.glob<string>('../assets/videos/*.mp4', { eager: true, query: '?url', import: 'default' });
const posters = import.meta.glob<ImageMetadata>('../assets/videos/*.jpg', { eager: true, import: 'default' });

export const videos = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, 'pt-BR', { numeric: true }))
  .flatMap(([path, src]) => {
    const poster = posters[path.replace(/\.mp4$/, '.jpg')];
    return poster ? [{ src, poster }] : [];
  });
