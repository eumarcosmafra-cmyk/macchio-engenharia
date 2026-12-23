# Macchio Engenharia

Site https://macchioengenharia.com.br/ em [Astro](https://astro.build), que substituiu o WordPress. O build gera HTML estático, sem framework no navegador: só o CSS e o JS da pasta `public/assets/`.

- Prévia: https://macchio-engenharia.vercel.app/ (com `noindex` em `*.vercel.app`)
- A v3 aplicou o "Plano de melhorias UX/UI" enviado em 29/10/2026.
- A v4 mantém **exatamente as mesmas URLs do site antigo**: cada página existente tem a sua própria página, com os mesmos slugs.

## Estrutura (mesmas URLs do sitemap do WordPress, menos os projetos removidos)

| URL | Conteúdo |
|---|---|
| `/` | Hero com posicionamento, 2 CTAs e atalhos por serviço · "Nós somos a Macchio" + registros (link para Sobre) · grade com 6 projetos (link para Portfólio) · resumo dos 4 serviços (link para Serviços) · 3 depoimentos · faixa de orçamento |
| `/sobre/` | "Nós somos a Macchio" · história e fundador · missão, visão e valores (texto do site atual) · dados da empresa · faixa de orçamento |
| `/servicos/` | "Nossos serviços" · 4 cards (o que inclui + WhatsApp próprio + formulário já com o serviço escolhido) · etapas do atendimento · FAQ · faixa de orçamento |
| `/portfolio/` | 9 obras entregues e 9 projetos em grade uniforme ou lista; filtro por tipo |
| `/portfolio/<slug original>/` | As 9 páginas de projeto, com os slugs do site atual (inclusive `https-macchioengenharia-com-br-portfolio-residencia-unifamiliar-n-e-a`, mantido para não quebrar a URL indexada). Título descritivo + nome original, ficha técnica, descrição, galeria, plantas, CTA e relacionados |
| `/contato/` | "O que você precisa resolver?" · formulário que envia por e-mail ou abre o WhatsApp com a mensagem pronta (aceita `?interesse=projetos\|obras\|financiamento\|imoveis\|regularizacao`) · canais de contato |

Menu igual ao atual: Início · Sobre a empresa · Serviços · Portfólio · Contato · botão **Orçamento** (para `/contato/`).

**Removidos a pedido da Macchio em 22/12/2026:** Interiores J e J, Interiores J e D, Residências M e L, A e L e N e C, Multifamiliares 02, 03 e 04. As URLs antigas redirecionam (301) para `/portfolio/`; os dados e imagens continuam no histórico do Git. Para voltar a exibir, restaure a pasta de imagens e o item em `projetos.json` e apague o redirecionamento (`vercel.json` e `public/_redirects`). No mesmo dia, a pedido da Macchio, "interiores" saiu dos serviços e do título da abertura.

## Regras de conteúdo aplicadas

- **Render × obra:** cada imagem é identificada como foto da obra ou perspectiva 3D, no selo do card, na legenda, nos títulos da galeria e na imagem ampliada. Nas obras entregues, o tipo vem do campo `kind` (`pronta`, `etapa` ou `3d`) em `src/data/projetos.json`. A F.G. só tem perspectivas 3D: faltam fotos da obra pronta.
- **Obras entregues (`/portfolio/obra-entregue-<iniciais>/`):** o cliente aparece só pelas iniciais, inclusive nos nomes de arquivo. Não publicar nome, endereço, placa de veículo nem os metadados das fotos (localização). Cidade e área ficam em branco até a Macchio confirmar.
- **Escopo:** "Projeto" para todas as obras. "Execução: prevista pela Macchio" só nas 2 publicadas em que o site atual diz "a execução dessa obra também será da Macchio" (P e R e Multifamiliar 01). Só as obras entregues têm a situação "Obra entregue".
- **Títulos descritivos** (ex.: "Chalé com mezanino e vista panorâmica em Aurora") tirados da descrição real de cada obra. O nome original (ex.: "Residência P e R") aparece logo abaixo.
- **Financiamento:** sem promessa de aprovação. Há um aviso de que crédito, condições e prazos dependem da instituição financeira.
- **WhatsApp contextual:** cada serviço e cada obra abre o WhatsApp com uma mensagem própria. O formulário envia por e-mail e também oferece o WhatsApp, com a mensagem montada a partir da área escolhida.
- **Sem carrossel, slideshow ou texto escondido:** depoimentos, etapas e serviços ficam visíveis de uma vez.

## Qualidade (Lighthouse 12.6, celular, servidor local, 29/10/2026)

| Página | Performance | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|
| Início | 98 | 100 | 100 | 100 |
| Sobre | 99 | 100 | 100 | 100 |
| Serviços | 99 | 100 | 100 | 100 |
| Contato | 99 | 100 | 100 | 100 |
| Portfólio | 95 | 100 | 100 | 100 |
| Projeto (P e R) | 99 | 100 | 100 | 100 |

Os números finais devem ser confirmados no PageSpeed com o domínio definitivo.

Testado: rastreamento completo pelos links internos (as 22 páginas são alcançadas, sem link quebrado e com um H1 por página), sitemap idêntico ao do WordPress, menu mobile, filtros e lista, galeria por teclado e toque, formulário (validação, confirmação e serviço pré-selecionado), mensagens de WhatsApp e console sem erros.

## Como editar

```sh
npm install      # só na primeira vez (Node 22.23.4 ou mais novo)
npm run dev      # prévia local, atualiza ao salvar
npm run build    # gera o site em dist/
npm run preview  # abre o resultado do build
```

1. Obras: `src/data/projetos.json` (título descritivo, nome, tipo, cidade, área, escopo, execução, descrição, imagens). As imagens ficam em `public/assets/img/projetos/<slug>/`, em WebP, nas larguras 800, 1280, 1600, 1920 e 2400 que existirem. A imagem de compartilhamento (`og.jpg`) é criada no build quando falta.
2. Contatos, serviços, etapas, depoimentos, perguntas e mensagens de WhatsApp: `src/data/site.ts`.
3. Textos de cada página: `src/pages/`. Partes repetidas (cabeçalho, rodapé, cartões, galeria): `src/components/`.
4. Enquadramento: o quadro acompanha a imagem (4:3 para foto de obra, 16:9 para perspectiva 3D), então nada é cortado. Só a F.G. usa um 3D em quadro 4:3, com o ponto de foco em `cover_pos`.
5. Estilos: `public/assets/css/site.css`. Interações: `public/assets/js/site.js`. O número de versão no endereço desses arquivos é calculado no build.

## Validar com a Macchio

1. **Serviços:** confirmar as entregas listadas em cada card. Saíram do site atual e dos depoimentos: tipos de projeto, regularização, ampliação, execução × gerenciamento, reuniões de acompanhamento, intermediação, busca de terrenos e apoio burocrático.
2. **Prioridade comercial:** qual serviço destacar primeiro. Hoje a ordem é Projetos → Obras → Financiamento → Imóveis.
3. **Execução das 2 obras "previstas":** se foram executadas, trocar para "Obra executada" e, se possível, incluir fotos reais da obra pronta.
4. **Títulos descritivos:** revisar os 9 títulos em `src/data/projetos.json`.
5. **Cidade da F e M** ("Autora" no site atual, corrigido para Aurora/SC).
6. **Facebook oficial** (`/macchio.imobi` × `/macchio.eng`), **razão social/CNPJ**, **titular do CREA 177418-0**.
7. **Logo vetorial oficial** e **foto do Djonas e do escritório**.
8. **Domínio da imobiliária** (macchioimobiliaria.com.br): unificar aqui com 301.
9. **Formulário:** a caixa de destino precisa ser confirmada pelo link que a Cloudflare enviou.

## Formulário

Os formulários enviam para `contato@macchioengenharia.com.br` pelo Cloudflare Email Service, sem custo e sem senha no código:

- `_cloudflare/worker.mjs`: caixa de destino, remetente (`formulario@site.macchioengenharia.com.br`) e assuntos. `_cloudflare/contato.mjs`: validação e envio. Testes: `npm test`.
- O remetente usa o subdomínio `site.`, separado do e-mail da empresa: os registros de e-mail do domínio principal não foram alterados.
- A caixa de destino precisa estar confirmada na conta Cloudflare (Email Service > Destination Addresses). Para trocar de caixa: confirmar a nova lá e mudar o endereço em `_cloudflare/worker.mjs` e em `wrangler.jsonc`.
- O site só mostra “Mensagem enviada” quando o serviço aceita o envio. Se falhar, os dados continuam no formulário e o WhatsApp é oferecido.
- As prévias na Vercel não enviam e-mail: o teste real é no site oficial.

## Webmail

O e-mail da empresa continua no servidor antigo. O webmail abria pelo endereço do site; agora o endereço é `https://mail.macchioengenharia.com.br/webmail`. Os caminhos antigos (`/webmail`, `/cpsess…`, `/roundcube…`) desviam para lá, em `public/_redirects`. Não apagar o registro `mail` do domínio.

## Publicar

Cada push na `main` publica sozinho:

- **Site oficial (Cloudflare Workers):** o Workers Builds roda `npm run build` e `npx wrangler deploy` (`wrangler.jsonc`), que publica só a pasta `dist/`. Se o build falhar, a versão anterior continua no ar.
- **Prévia (Vercel):** `vercel.json` já define Astro, o build e a pasta `dist/`. Endereços `*.vercel.app` recebem `noindex`.
- Redirecionamentos e cabeçalhos ficam em dois lugares, um para cada hospedagem: `public/_redirects` e `public/_headers` (Cloudflare) e `vercel.json` (Vercel). Ao mudar um, mude o outro.
- As URLs são as mesmas do WordPress, então não há redirect de páginas. Os redirecionamentos cobrem resíduos do WordPress (`/feed/`, `/comments/feed/`, `/author/*`, `/elementor-hf/*` → início; `/wp-sitemap.xml` → `/sitemap.xml`) e os links da prévia anterior (`/projetos/*` → `/portfolio/*`). `trailingSlash: true` mantém a barra final, como no WordPress.
- Imagens antigas (`/wp-content/uploads/...`) não são redirecionadas. Se o Google Imagens trouxer tráfego relevante para elas, dá para mapeá-las depois.
