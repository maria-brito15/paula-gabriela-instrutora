// Gera a imagem de compartilhamento (Open Graph) e os ícones do site com as fontes reais do projeto.
// Uso: node tools/generate-brand-assets.mjs   (saída em public/)
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const fonts = resolve('src/assets/fonts');
const f = (n) => pathToFileURL(`${fonts}/${n}`).href;
const faces = `
@font-face{font-family:'BG';src:url(${f('bricolage-grotesque-latin-wght-normal.woff2')});font-weight:200 800}
@font-face{font-family:'DM';src:url(${f('dm-sans-latin-wght-normal.woff2')});font-weight:100 1000}`;
const C = { asphalt: '#14212B', asphalt2: '#1F3342', cream: '#F6F1E7', signal: '#F2B53A', soft: '#F8D98E', sage: '#2F6E5E', sageSoft: '#A9D3C4' };

const photo = pathToFileURL(resolve('src/assets/images/historias/aprovado-baliza.jpg')).href;
// Banner de compartilhamento (WhatsApp, Instagram, Facebook, Google): mesma cara do site,
// foto real e textos grandes o bastante para ler na miniatura do WhatsApp.
const og = `<!doctype html><meta charset="utf-8"><style>${faces}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;position:relative;overflow:hidden;background:${C.cream};font-family:'DM';color:${C.asphalt}}
body:after{content:'';position:absolute;left:0;right:0;bottom:0;height:14px;background:${C.asphalt}}
.road{position:absolute;left:0;right:0;bottom:4px;height:6px;z-index:2;background:repeating-linear-gradient(90deg,${C.signal} 0 44px,transparent 44px 72px)}
.l{position:absolute;left:64px;top:52px;bottom:64px;width:620px;display:flex;flex-direction:column;justify-content:space-between}
.brand{display:flex;align-items:center;gap:16px}
.logo{width:64px;height:64px;border-radius:50%;background:${C.signal};border:3px solid ${C.asphalt};display:grid;place-items:center;font-family:'BG';font-weight:800;font-size:28px;letter-spacing:-.04em}
.brand b{display:block;font-family:'BG';font-weight:800;font-size:32px;letter-spacing:-.02em;line-height:1}
.brand small{display:block;margin-top:6px;font-size:17px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${C.sage}}
h1{font-family:'BG';font-weight:800;font-size:80px;line-height:.94;letter-spacing:-.045em}
h1 .g{color:${C.sage}}
h1 .u{display:inline-block;padding-bottom:12px;background:repeating-linear-gradient(90deg,${C.signal} 0 40px,transparent 40px 56px) left bottom/100% 9px no-repeat}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chips span{font-size:22px;font-weight:700;padding:9px 18px;border-radius:99px;border:2px solid ${C.asphalt};background:#fff}
.chips .wa{background:${C.asphalt};color:${C.cream}}
.chips .wa i{color:${C.signal};font-style:normal}
.ph{position:absolute;right:56px;top:46px;width:430px;height:516px;border-radius:28px;border:4px solid ${C.asphalt};box-shadow:12px 12px 0 ${C.signal};background:url(${photo}) center 30%/cover no-repeat;transform:rotate(2deg)}
.seal{position:absolute;right:420px;bottom:54px;width:150px;height:150px;border-radius:50%;background:${C.sage};color:${C.cream};border:4px solid ${C.cream};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;transform:rotate(-8deg);box-shadow:0 8px 24px rgba(20,33,43,.25);z-index:3}
.seal b{font-family:'BG';font-weight:800;font-size:44px;line-height:1;letter-spacing:-.03em}
.seal span{font-size:14px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;line-height:1.25;margin-top:4px}
</style><body>
<div class="l">
  <div class="brand"><div class="logo">PG</div><div><b>Paula Gabriela</b><small>Instrutora de direção · BH</small></div></div>
  <h1>Aprenda a dirigir<br><span class="g">sem medo,</span><br><span class="u">no seu tempo.</span></h1>
  <div class="chips"><span>Carro automático</span><span>Busco e levo você</span><span class="wa"><i>WhatsApp</i> (31) 98260-1117</span></div>
</div>
<div class="ph"></div>
<div class="seal"><span>Credenciada</span><b>2016</b><span>Detran-MG</span></div>
<div class="road"></div>
</body>`;

const icon = (r) => `<!doctype html><meta charset="utf-8"><style>${faces}*{margin:0}
body{width:512px;height:512px;background:${C.signal};${r ? 'border-radius:50%;' : ''}display:flex;align-items:center;justify-content:center}
span{font-family:'BG';font-weight:800;font-size:250px;letter-spacing:-.05em;line-height:1;color:${C.asphalt};transform:translateY(-10px)}</style><body><span>PG</span></body>`;

const b = await chromium.launch();
const shot = async (html, w, h, scale = 1, omit = false) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const file = `${mkdtempSync(`${tmpdir()}/brand-`)}/p.html`; writeFileSync(file, html);
  await p.goto(pathToFileURL(file).href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  const buf = await p.screenshot({ omitBackground: omit }); await p.close(); return buf;
};

const ogPng = await shot(og, 1200, 630);
writeFileSync('public/og-image.jpg', await sharp(ogPng).jpeg({ quality: 84, mozjpeg: true }).toBuffer());

const square = await shot(icon(false), 512, 512);
const rounded = await shot(icon(true), 512, 512, 1, true);
const out = (name, buf, size) => sharp(buf).resize(size, size).png({ compressionLevel: 9 }).toFile(`public/${name}`);
await Promise.all([
  out('apple-touch-icon.png', square, 180), out('icon-192.png', square, 192), out('icon-512.png', square, 512),
  out('favicon-32.png', rounded, 32), out('favicon-16.png', rounded, 16),
]);
// favicon.ico com PNGs embutidos (16, 32, 48)
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(rounded).resize(s, s).png().toBuffer()));
const head = Buffer.alloc(6 + 16 * sizes.length); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let off = head.length;
sizes.forEach((s, i) => { const o = 6 + i * 16; head[o] = s; head[o + 1] = s; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(pngs[i].length, o + 8); head.writeUInt32LE(off, o + 12); off += pngs[i].length; });
writeFileSync('public/favicon.ico', Buffer.concat([head, ...pngs]));
await b.close();
console.log('ok');
