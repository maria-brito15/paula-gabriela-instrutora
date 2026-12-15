<div align="center">

# 🚗 Paula Gabriela · Instrutora de Direção

**Aprenda a dirigir sem medo, no seu tempo.**

Site da Paula Gabriela, instrutora de direção credenciada pelo Detran-MG desde 2016, em Belo Horizonte.
Aulas em carro automático, para quem vai tirar a primeira habilitação e para habilitados que querem voltar a dirigir.

[**🌐 Ver o site no ar**](https://paulagabrielainstrutora.netlify.app/) · [Instagram](https://www.instagram.com/paulagabrielainstrutora/)

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-e2e_+_axe-2EAD33?logo=playwright&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-deploy-00C7B7?logo=netlify&logoColor=white)

<img src="docs/desktop.jpg" alt="Topo do site no computador: título 'Aprenda a dirigir sem medo, no seu tempo.' ao lado de uma ilustração de estrada com carro" width="820" />

</div>

---

## ✨ O que o site oferece

| | |
|---|---|
| 📍 **Levo e trago** | O grande diferencial: a Paula busca o aluno e deixa onde ele quiser, em 26 bairros de BH. |
| 🙌 **Especialista em medo de dirigir** | Uma seção inteira, com o passo a passo de como as aulas ajudam a ganhar confiança. |
| 🎓 **Três tipos de aula** | Já habilitados, primeira habilitação e preparação para o exame (com agendamento da prova). |
| 💰 **Preços claros** | Aula avulsa e pacotes com valor por aula calculado, aluguel do carro para a prova e aviso de promoções. |
| 📜 **CNH hoje** | O que mudou nas regras de 2025/2026 e no exame de Minas Gerais, cada fato com a fonte oficial. |
| 🏆 **Histórias de alunos aprovados** | Fotos reais com as palavras da própria Paula. |
| 💬 **WhatsApp em cada botão** | Cada botão abre uma mensagem cordial já escrita, explicando o que a pessoa quer. |

## 📱 Pensado primeiro para o celular

<div align="center">
<img src="docs/mobile.jpg" alt="Topo do site no celular" width="300" />
&nbsp;&nbsp;
<img src="docs/mobile-precos.jpg" alt="Seção de preços no celular, com aviso de promoções" width="300" />
</div>

- Layout desenhado a partir do celular, com áreas de toque de pelo menos 44 px
- Barra fixa "Agendar aula no WhatsApp" e carrosséis de arrastar
- Ilustrações próprias com versão horizontal para telas pequenas

## 🔎 SEO e compartilhamento

- Título, descrição, canonical, `sitemap` e `robots.txt`
- Dados estruturados (`DrivingSchool` + `LocalBusiness`) com telefone, horários, preços e Instagram
- Banner de compartilhamento 1200×630 gerado com as fontes do site
- Imagens em AVIF/WebP, fontes locais e página estática, sem JavaScript pesado

## 🛠️ Rodando localmente

Requer Node.js ≥ 22.12 (veja `.nvmrc`).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera dist/
npm run check     # verificação de tipos
npm run test:e2e  # Playwright + acessibilidade (axe)
```

## 🗂️ Onde editar cada coisa

| O quê | Onde |
|---|---|
| WhatsApp, horários, carro, bairros, Instagram | `src/config/business.ts` |
| Mensagens do WhatsApp de cada botão | `messages` em `src/config/business.ts` |
| Preços, pacotes e aluguel do carro | `src/data/prices.ts` |
| Conteúdo "CNH hoje" (com fontes) | `src/data/cnh.ts`, para revisar sempre que as regras mudarem |
| Histórias de alunos aprovados | `src/data/stories.ts` |
| Ilustrações | `src/components/graphics/Graphic.astro` |
| Tratamento das fotos | `node tools/enhance-photos.mjs` (recorte, cor, exposição, ampliação e nitidez) |
| Banner de compartilhamento e ícones | `node tools/generate-brand-assets.mjs` |

> **Fotos:** as fotos dos alunos e as capturas originais não são versionadas, por privacidade. Sem elas, o site usa as ilustrações da marca automaticamente.

## 🎨 Identidade visual

Asfalto `#14212B` · creme `#F6F1E7` · amarelo de sinalização `#F2B53A` · verde calma `#2F6E5E`.
Títulos em **Bricolage Grotesque** e textos em **DM Sans**, ambas servidas pelo próprio site.

## 🚀 Deploy

Netlify: build `npm run build`, pasta `dist` (configurado em `netlify.toml`).
O domínio fica em `astro.config.ts` e pode ser trocado pela variável `SITE_URL`.

---

<div align="center">

Feito por [**Maria Brito**](https://mariabdev.netlify.app/) · Quer um site assim para o seu negócio? **pbrito.duda@gmail.com**

</div>
