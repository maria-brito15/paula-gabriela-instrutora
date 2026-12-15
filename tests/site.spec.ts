import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const WA = 'https://wa.me/5531982601117';

test('sem erros de console, sem rolagem horizontal e com headline', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto('/');
  await expect(page.locator('h1')).toContainText(/Aprenda a dirigir\s*sem medo/i);
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
});

test('acessibilidade (axe) sem violações WCAG A/AA', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(2500);
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test('informações do negócio: credenciamento, horários, carro e telefone', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#sobre')).toContainText(/credenciada desde 2016/i);
  await expect(page.locator('#busca')).toContainText(/deixo onde você quiser/i);
  await expect(page.locator('#aulas')).toContainText('Já sou habilitado');
  await expect(page.locator('#contato')).toContainText('Segunda a sexta');
  await expect(page.locator('#contato')).toContainText('6h às 18h30');
  await expect(page.locator('#contato')).toContainText('(31) 98260-1117');
  await expect(page.locator('body')).not.toContainText('[ADICIONAR');
  await expect(page.locator('#historias img')).toHaveCount(5);
  await expect(page.locator('#inicio img, #sobre img')).toHaveCount(0);
  await expect(page.locator('#precos')).toContainText(/Black Friday/);
});

test('preços: pacotes, valor por aula e aluguel do carro', async ({ page }) => {
  await page.goto('/');
  const sec = page.locator('#precos');
  for (const v of ['R$ 120', 'R$ 590', 'R$ 1.150', 'R$ 2.200', 'R$ 250']) await expect(sec).toContainText(v);
  await expect(sec).toContainText('R$ 118 por aula');
  await expect(sec).toContainText('R$ 115 por aula');
  await expect(sec).toContainText('R$ 110 por aula');
  await expect(sec).toContainText('50 min');
});

test('CNH hoje: mudanças principais explicadas', async ({ page }) => {
  await page.goto('/');
  const sec = page.locator('#cnh');
  await expect(sec).toContainText('1.020/2025');
  await expect(sec).toContainText('2 horas');
  await expect(sec).toContainText(/baliza/i);
  await expect(sec.locator('a[href^="https://transito.mg.gov.br"]')).toHaveCount(1);
  // cada fato de "O que mudou" tem fonte
  await expect(sec.locator('.cn__changes > li')).toHaveCount(6);
  await expect(sec.locator('.cn__changes > li a.cn__src')).toHaveCount(6);
});

test('todos os CTAs de contato levam ao WhatsApp com mensagem', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('a[href*="wa.me"]');
  expect(await links.count()).toBeGreaterThan(10);
  for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''))) {
    expect(href.startsWith(`${WA}?text=`)).toBe(true);
  }
  await expect(page.locator('.hd__cta')).toHaveText('Agendar aula');
});

test('menu mobile abre, navega e fecha', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.click('#menu-toggle');
  await expect(page.locator('#mobile-menu')).toBeVisible();
  await page.click('#mobile-menu a[data-nav=cnh]');
  await expect(page.locator('#mobile-menu')).toBeHidden();
  await expect(page).toHaveURL(/#cnh$/);
});
