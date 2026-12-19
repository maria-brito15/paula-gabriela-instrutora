// Extrai as fotos das capturas do Instagram (originals/, intocadas), recorta, corrige e amplia
// para src/assets/images/. Uso: node tools/enhance-photos.mjs   — idempotente, sempre parte dos originais.
// As capturas têm 738×1600; a foto do post ocupa uma faixa no meio da tela (coordenadas abaixo).
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const OUT = 'src/assets/images';
const TARGET_LUM = 122;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** saída ← origem + recorte { left, top, width, height } (px da captura) */
const jobs = [
  // Paula apontando para o aluno aprovado, ao lado do HB20 automático (post de 29/11)
  { out: 'historias/aprovado-baliza.jpg', src: 'orig-05.jpg', crop: { left: 0, top: 446, width: 738, height: 738 } },
  // Paula com aluna aprovada ao lado do HB20 (retrato 4:5, sem a faixa da marca no topo)
  { out: 'historias/aprovada-hb20.jpg', src: 'orig-11.jpg', crop: { left: 74, top: 500, width: 547, height: 684 } },
  // Histórias que dirigem sonhos
  { out: 'historias/capitulo-02.jpg', src: 'orig-02.jpg', crop: { left: 0, top: 446, width: 738, height: 738 } },
  { out: 'historias/capitulo-01.jpg', src: 'orig-03.jpg', crop: { left: 0, top: 446, width: 738, height: 738 } },
  { out: 'historias/aprovacao.jpg', src: 'orig-09.jpg', crop: { left: 0, top: 446, width: 738, height: 738 } },
  // Fotos avulsas recebidas em 19/12/2026 (a segunda sem a borda preta do topo da captura)
  { out: 'historias/aprovado-resultado.jpg', src: 'orig-15.png', crop: { left: 0, top: 0, width: 555, height: 527 } },
  { out: 'historias/aprovadas-dupla.jpg', src: 'orig-16.png', crop: { left: 0, top: 6, width: 738, height: 586 } },
];

for (const { out, src, crop } of jobs) {
  const dest = `${OUT}/${out}`;
  mkdirSync(dirname(dest), { recursive: true });
  const base = sharp(`originals/${src}`).rotate().extract(crop);
  const buf = await base.toBuffer();
  const { channels } = await sharp(buf).stats();
  const [r, g, b] = channels.map((c) => c.mean);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // balanço de branco parcial ("gray world" pela metade) + leve calor; exposição rumo ao alvo
  const wb = [r, g, b].map((m) => clamp(Math.pow(lum / m, 0.5), 0.9, 1.1));
  const warm = [1.015, 1.0, 0.98];
  const ex = clamp(Math.pow(TARGET_LUM / lum, 0.55), 0.9, 1.18);
  const gains = wb.map((w, i) => w * warm[i] * ex);
  const w = Math.round(crop.width * 2); // 2× com lanczos: as fontes vêm comprimidas pelo WhatsApp/Instagram
  await sharp(buf)
    .median(3)                       // tira o "mosquito" da compressão JPEG antes de ampliar
    .linear(gains, [0, 0, 0])
    .modulate({ saturation: 1.08 })
    .resize({ width: w, kernel: 'lanczos3' })
    .sharpen({ sigma: 1.2, m1: 0.6, m2: 1.6 })
    .jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(dest);
  console.log(out.padEnd(38), `lum ${lum.toFixed(0)} ex ${ex.toFixed(2)} wb ${wb.map((x) => x.toFixed(2)).join('/')} ${crop.width}→${w}px`);
}
