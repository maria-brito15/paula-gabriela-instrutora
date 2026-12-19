# Pendências de conteúdo

Nada foi inventado: o que não foi informado aparece como composição gráfica ou fica oculto.

## 1. Fotografias (`src/assets/images/`)
Aplicadas (14/12/2026): 5 fotos extraídas das capturas dos posts do Instagram (`originals/orig-*.jpg`), tratadas por `tools/enhance-photos.mjs`: todas em "Histórias que dirigem sonhos" (`historias/`, só com as frases dos posts, sem títulos). Decisão: fotos de alunos só nessa seção (e no banner de compartilhamento); topo e "Quem vai te ensinar" usam ilustração. Detalhes e transcrições em `originals/TRANSCRICOES.md`.
- Mais 2 fotos (19/12/2026, `originals/orig-15.png` e `orig-16.png`), sem legenda da Paula: os textos em `src/data/stories.ts` só descrevem a foto. Pedir a ela uma frase para cada uma.
- **Autorização de imagem**: confirmar que os alunos que aparecem nas fotos aceitam aparecer no site (nos posts eles já são públicos, mas o site é outro meio).
- **Qualidade**: as fontes são capturas de tela (738 px de largura), ampliadas 2×. Para um resultado nítido, pedir à Paula os **arquivos originais** das fotos (galeria do celular) e trocar em `originals/`.
- Três das fotos de "Histórias" mostram o carro de uma autoescola em que ela trabalhou antes. Se preferir só o HB20 atual, troque em `src/data/stories.ts`.
- **Logotipo** da Paula (volante + "Instrutora de direção · Especialista em alunos com medo") aparece nas artes dela: pedir o arquivo (SVG/PNG) para usar no cabeçalho e na imagem de compartilhamento.
- Banner de compartilhamento (`public/og-image.jpg`) já usa a foto real (gerado por `tools/generate-brand-assets.mjs`).

## 2. Informações a confirmar
- **Bairros atendidos**: os posts dizem "26 bairros de Belo Horizonte". Vale ter a lista (ou a região) para o site.
- **Busca e retorno**: o deslocamento conta dentro dos 50 min? Tem custo extra?
- **Promoções**: o site avisa que os valores podem variar em promoções (Natal, Black Friday etc.). Se houver uma promoção ativa, dá para destacá-la em `src/components/sections/Prices.astro`.
- **Formas de pagamento** e validade dos pacotes (não exibidas).
- **Domínio**: no ar em https://paulagabrielainstrutora.netlify.app/. Se comprar um `.com.br`, trocar em `astro.config.ts` e configurar no Netlify.
- Confirmado pelos posts: exame prático em carro automático em MG ("Aprovada de primeira no carro automático", 14/12/2026) e Instagram **@paulagabrielainstrutora** (configurado).

## 3. Depoimentos (`src/data/testimonials.ts`)
- 9 avaliações 5 estrelas do Google publicadas em carrossel (19/12/2026), com o texto original e só o primeiro nome. Para incluir outras, copie o texto sem alterar.
- **Conferir**: a avaliação assinada por "Marco" diz "uma mulher segura no volante"; confirmar se o nome está certo.
- 5 depoimentos em vídeo (`src/assets/videos/`, capa `.jpg` de mesmo nome). **Confirmar a autorização** dos alunos para o uso no site. No vídeo 1 aparece um documento na mão da aluna (ilegível nesta resolução). Faltam legendas.

## 4. Regras da CNH (`src/data/cnh.ts`)
Conferidas em dezembro de 2026 (Res. Contran 1.020/2025, Portaria Senatran 923/2025, Agência Minas/Detran-MG):
- autoescola opcional, aulas com instrutor autônomo credenciado;
- mínimo de 2 h de aula prática (antes 20 h) — há proposta na Câmara para subir para 5 h-aula; acompanhar;
- MG, desde 13/02/2026: baliza integrada ao percurso, sem cronômetro, sem eliminação isolada;
- MG: agendamento do exame prático pelo próprio candidato no site;
- MG, desde 20/06/2026: exame toxicológico nos novos processos de categorias A e B.
Revisar quando houver mudança oficial.
