import { test, expect } from '@playwright/test';

const SITE = 'https://paulagabrielainstrutora.netlify.app';

test('metadados de SEO, Open Graph e Twitter Card', async ({ page }) => {
  await page.goto('/');
  const meta = (sel: string) => page.locator(sel).getAttribute('content');
  const title = await page.title();
  expect(title.length).toBeGreaterThan(20);
  expect(title.length).toBeLessThanOrEqual(65);
  const desc = (await meta('meta[name=description]')) ?? '';
  expect(desc.length).toBeGreaterThan(80);
  expect(desc.length).toBeLessThanOrEqual(165);
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `${SITE}/`);
  expect(await meta('meta[name=robots]')).toContain('index');

  expect(await meta('meta[property="og:title"]')).toBe(title);
  expect(await meta('meta[property="og:description"]')).toBe(desc);
  expect(await meta('meta[property="og:url"]')).toBe(`${SITE}/`);
  expect(await meta('meta[property="og:type"]')).toBe('website');
  expect(await meta('meta[property="og:site_name"]')).toBeTruthy();
  expect(await meta('meta[property="og:locale"]')).toBe('pt_BR');
  expect(await meta('meta[property="og:image"]')).toBe(`${SITE}/og-image.jpg`);
  expect(await meta('meta[property="og:image:width"]')).toBe('1200');
  expect(await meta('meta[property="og:image:height"]')).toBe('630');
  expect(await meta('meta[property="og:image:alt"]')).toBeTruthy();
  expect(await meta('meta[name="twitter:card"]')).toBe('summary_large_image');
  expect(await meta('meta[name="twitter:image"]')).toBe(`${SITE}/og-image.jpg`);
  expect(await meta('meta[name="twitter:image:alt"]')).toBeTruthy();

  // sem metadados duplicados
  for (const sel of ['title', 'meta[name=description]', 'link[rel=canonical]', 'meta[property="og:title"]', 'meta[property="og:image"]', 'meta[name="twitter:card"]', 'meta[name=robots]']) {
    await expect(page.locator(sel)).toHaveCount(1);
  }
});

test('imagem OG, ícones, manifest, robots e sitemap acessíveis', async ({ request }) => {
  const og = await request.get('/og-image.jpg');
  expect(og.status()).toBe(200);
  expect(og.headers()['content-type']).toContain('image/jpeg');
  expect((await og.body()).length).toBeLessThan(300_000);
  for (const f of ['/favicon.ico', '/favicon.svg', '/favicon-32.png', '/favicon-16.png', '/apple-touch-icon.png', '/icon-192.png', '/icon-512.png']) {
    expect((await request.get(f)).status(), f).toBe(200);
  }
  const manifest = await (await request.get('/manifest.webmanifest')).json();
  expect(manifest.icons.length).toBeGreaterThan(1);
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain(`Sitemap: ${SITE}/sitemap-index.xml`);
  const idx = await (await request.get('/sitemap-index.xml')).text();
  expect(idx).toContain('sitemap-0.xml');
  const sm = await (await request.get('/sitemap-0.xml')).text();
  expect(sm).toContain(`<loc>${SITE}/</loc>`);
});

test('JSON-LD válido e coerente com o conteúdo', async ({ page }) => {
  await page.goto('/');
  const raw = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(raw).toHaveLength(1);
  const ld = JSON.parse(raw[0]);
  const graph = ld['@graph'] as Array<Record<string, any>>;
  const types = graph.map((n) => n['@type']);
  expect(types).toContain('WebSite');
  expect(types).toContain('WebPage');
  const biz = graph.find((n) => Array.isArray(n['@type']) && n['@type'].includes('DrivingSchool'))!;
  expect(biz.address.addressLocality).toBe('Belo Horizonte');
  expect(biz.telephone).toBe('+5531982601117');
  expect(biz.image).toBe(`${SITE}/og-image.jpg`);
  expect(biz.openingHoursSpecification[0]).toMatchObject({ opens: '06:00', closes: '18:30' });
  expect(biz.openingHoursSpecification[0].dayOfWeek).toEqual(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']);
  expect(biz).not.toHaveProperty('aggregateRating');
  const salon = biz;
  // @id referenciados existem
  const ids = new Set(graph.map((n) => n['@id']));
  expect(ids.has(salon['@id'])).toBe(true);
  expect(ids.has(graph.find((n) => n['@type'] === 'WebPage')!.about['@id'])).toBe(true);
});

test('hierarquia de headings e imagens com alt', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  const levels = await page.$$eval('h1,h2,h3,h4', (hs) => hs.map((h) => Number(h.tagName[1])));
  expect(levels[0]).toBe(1);
  levels.forEach((l, i) => { if (i) expect(l - levels[i - 1], `salto de heading #${i}`).toBeLessThanOrEqual(1); });
  const noAlt = await page.$$eval('img', (imgs) => imgs.filter((i) => !i.hasAttribute('alt')).length);
  expect(noAlt).toBe(0);
  const noDims = await page.$$eval('img', (imgs) => imgs.filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).length);
  expect(noDims).toBe(0);
});
