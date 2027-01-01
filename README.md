# Paula Gabriela, instrutora de direção

**Português** · [English](README.en.md)

One-page estática, mobile first, para uma instrutora de direção autônoma de Belo Horizonte, construída com Astro 7, TypeScript strict e Tailwind CSS 4. O deploy é feito no Netlify.

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/tests-Playwright_+_axe--core-2EAD33?logo=playwright&logoColor=white)
![Node](https://img.shields.io/badge/node-%E2%89%A522.12-339933?logo=nodedotjs&logoColor=white)

**Demo:** https://paulagabrielainstrutora.netlify.app/

<p align="center">
  <img src="docs/desktop.jpg" alt="Captura da página no desktop" width="760" />
</p>
<p align="center">
  <img src="docs/mobile.jpg" alt="Captura da página no celular (topo)" width="260" />
  &nbsp;
  <img src="docs/mobile-precos.jpg" alt="Captura da página no celular (preços)" width="260" />
</p>

## Sumário

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Como executar](#como-executar)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Decisões de implementação](#decisões-de-implementação)
- [Pipeline de imagens](#pipeline-de-imagens)
- [SEO e metadados](#seo-e-metadados)
- [Acessibilidade e performance](#acessibilidade-e-performance)
- [Testes](#testes)
- [Deploy](#deploy)

## Funcionalidades

- Pacotes de aulas, com valor por aula e economia calculados
- Informações sobre a CNH, com link para as fontes oficiais
- Galeria de alunos aprovados
- Botões de contato com mensagem própria para cada pacote
- Menu e barra de contato para celular

## Tecnologias

| Camada | Escolha |
|---|---|
| Framework | [Astro 7](https://astro.build/), `output: 'static'`, sem framework de UI no cliente |
| Linguagem | TypeScript (`strict`), validado com `astro check` |
| Estilos | Tailwind CSS 4 via `@tailwindcss/vite`, design tokens em CSS custom properties e estilos com escopo por componente |
| Interação | [Motion](https://motion.dev/) (`inView`, `animate`, `stagger`) e scripts TypeScript mínimos |
| Ícones | `@lucide/astro`, SVG inline renderizado no build |
| Imagens | `astro:assets` (`<Picture>`, AVIF/WebP responsivo) e scripts próprios com `sharp` |
| SEO | `@astrojs/sitemap`, `robots.txt` gerado, JSON-LD `@graph` |
| Testes | Playwright (e2e) e `@axe-core/playwright` (WCAG A/AA) |
| Hospedagem | Netlify, com headers de segurança e de cache em `netlify.toml` |

## Como executar

```bash
git clone https://github.com/maria-brito15/paula-gabriela-instrutora.git
cd paula-gabriela-instrutora
nvm use            # Node 24 (.nvmrc); mínimo 22.12
npm install
npm run dev        # http://localhost:4321
npm run check      # astro check (tipos + diagnósticos)
npm run build      # gera dist/
npm run preview    # serve dist/
npm run test:e2e   # build + Playwright + axe
```

## Estrutura do projeto

```
src/
├── config/business.ts       # fonte única: contato, horários, cidade, mensagens do WhatsApp
├── data/                    # conteúdo tipado, separado da apresentação
│   ├── prices.ts            #   pacotes (valor por aula e economia são derivados)
│   ├── cnh.ts               #   regras da CNH, cada item com { label, url } da fonte oficial
│   ├── stories.ts           #   galeria de alunos aprovados
│   ├── images.ts            #   slots de imagem → arquivo + alt
│   ├── nav.ts               #   âncoras do menu (compartilhadas por header e scroll-spy)
│   └── testimonials.ts      #   vazio = seção não renderizada
├── types/business.ts        # contratos (Business, PriceOption, Variant, …)
├── utils/
│   ├── whatsapp.ts          # contactLink(): WhatsApp → Instagram → #contato
│   └── images.ts            # findImage(): import.meta.glob sobre src/assets/images
├── components/
│   ├── graphics/            # Visual (foto ou fallback) + Graphic (SVGs da marca)
│   ├── layout/              # Header, Footer, MobileBar
│   └── sections/            # uma seção por arquivo, montadas em pages/index.astro
├── layouts/BaseLayout.astro # <head>, Open Graph, JSON-LD, fontes
├── scripts/                 # navigation.ts (menu, scroll-spy), animations.ts
└── styles/                  # tokens.css, global.css, animations.css
tools/
├── enhance-photos.mjs       # recorte + correção + upscale das fotos de origem
└── generate-brand-assets.mjs# OG image e ícones renderizados com as fontes do projeto
tests/                       # site.spec.ts, seo.spec.ts, serve.mjs (servidor estático do dist/)
```

Cada seção lê só de `config/` e `data/`. Nenhum texto de negócio fica escrito direto nos componentes, então mudar preço, horário ou telefone é uma edição num único arquivo, e a mudança se propaga para a UI, o JSON-LD e as mensagens do WhatsApp.

## Decisões de implementação

- **Zero JS de framework no cliente.** Toda a página é renderizada no build. O JavaScript enviado se limita ao menu mobile, ao scroll-spy com `IntersectionObserver` e às animações de entrada, que respeitam `prefers-reduced-motion`.
- **Mobile first de verdade.** Os estilos base são os do celular e as variações entram com `min-width`. No celular, as listas longas viram carrosséis com `scroll-snap` e `tabindex="0"` para navegação por teclado. Os alvos de toque têm pelo menos 44 px.
- **CTAs contextuais.** `contactLink(message)` monta `wa.me/<número>?text=<mensagem>` com uma mensagem diferente por botão, descrevendo a origem do clique (pacote escolhido, valor, intenção). Se o número não estiver configurado, o link cai para o Instagram e depois para a âncora de contato, e nunca aponta para um destino fictício.
- **Imagem opcional por slot.** `<Visual>` procura o arquivo via `import.meta.glob`. Se ele existir, renderiza `<Picture>` (AVIF/WebP, 480–1600 px). Se não, renderiza a composição SVG da marca (`<Graphic>`). Assim o layout nunca quebra por falta de foto.
- **Ilustrações por proporção.** A variante do topo tem duas composições SVG, uma vertical (desktop) e uma 16:9 (celular), trocadas por media query. Isso evita o recorte de `preserveAspectRatio="slice"` cortando o elemento principal.
- **Conteúdo verificável.** Cada afirmação sobre legislação em `data/cnh.ts` carrega a fonte (Contran, Senatran, Agência Minas) e o link é exibido ao lado do fato.
- **Derivação em vez de duplicação.** O valor por aula, a economia de cada pacote, o "a partir de" do topo, o `priceRange` e as `Offer` do JSON-LD são calculados a partir de `prices.ts`.

## Pipeline de imagens

`tools/enhance-photos.mjs` processa as fotos de origem, que são capturas comprimidas de redes sociais com 738 px de largura, de forma determinística e sempre a partir dos originais:

1. `extract` com coordenadas de recorte por arquivo
2. balanço de branco parcial (*gray world* com expoente 0,5, limitado a 0,9–1,1) e um leve ajuste quente
3. exposição rumo a uma luminância-alvo (limitada a 0,9–1,18)
4. `median(3)` para atenuar artefatos de JPEG antes de ampliar
5. saturação +8%, upscale 2× com `lanczos3` e `sharpen` moderado
6. JPEG mozjpeg q88 com 4:4:4. As variantes responsivas são geradas depois pelo `astro:assets`

`tools/generate-brand-assets.mjs` renderiza o banner Open Graph (1200×630, JPEG com cerca de 100 KB, abaixo do limite de 300 KB do WhatsApp) e os ícones (favicon, apple-touch, PWA) com Playwright/Chromium e as mesmas fontes `woff2` do site. As capturas brutas (`originals/`) não são versionadas.

## SEO e metadados

- `<title>`, `description`, canonical e `robots` com `max-image-preview:large`
- Open Graph e Twitter Card completos (`og:image` com dimensões, tipo e `alt`)
- JSON-LD `@graph` ligando `WebSite`, `WebPage` e `DrivingSchool`/`LocalBusiness` por `@id`, com `telephone`, `openingHoursSpecification`, `areaServed`, `priceRange`, `hasOfferCatalog`, `sameAs` e `employee`
- `sitemap-index.xml` via `@astrojs/sitemap` e `robots.txt` gerado em `src/pages/robots.txt.ts`
- `manifest.webmanifest` e conjunto completo de ícones

O domínio é definido em `astro.config.ts` (com override por `SITE_URL`), em vez da variável `URL` do Netlify, que mantém o subdomínio automático depois que o site é renomeado.

## Acessibilidade e performance

- HTML semântico, um único `h1`, `aria-labelledby` por seção e link "Ir para o conteúdo"
- Foco visível, contraste AA verificado com axe, `alt` em todas as imagens e SVGs decorativos com `aria-hidden`
- Fontes locais (`woff2` com eixo variável), sem requisições a terceiros
- CSS crítico inline (`inlineStylesheets: 'auto'`), HTML comprimido e imagens com `width`/`height` para evitar CLS
- `/_astro/*` servido com `Cache-Control: immutable`, mais headers `nosniff`, `X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy`

## Testes

`npm run test:e2e` gera o build e roda os testes contra o `dist/`, servido por `tests/serve.mjs`:

| Suite | Cobertura |
|---|---|
| `site.spec.ts` | sem erros de console e sem overflow horizontal; axe sem violações WCAG A/AA; dados do negócio; preços e valor por aula; conteúdo e fontes da seção CNH; todos os CTAs apontando para o WhatsApp com mensagem; menu mobile |
| `seo.spec.ts` | meta tags, OG e Twitter; disponibilidade da OG image, ícones, manifest, robots e sitemap; JSON-LD válido e coerente com o conteúdo; hierarquia de headings e `alt` |

## Deploy

Netlify, com build `npm run build` e pasta `dist/` (veja `netlify.toml`, Node 24). O site é 100% estático, sem funções nem fallback SPA.

---

Desenvolvido por [Duda P. Brito](https://dudabrito.netlify.app/)

Quer apoiar quem desenvolveu este site? [Me paga um café no Ko-fi](https://ko-fi.com/dudapbrt) ☕ A doação vai para quem fez o site, não para a instrutora.
