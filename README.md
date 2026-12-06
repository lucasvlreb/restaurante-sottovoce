# Sottovoce — Cucina Italiana

Site institucional para um restaurante italiano contemporâneo. O projeto usa React, Vite, React Router, Tailwind CSS e Motion, com seis páginas independentes e responsivas.

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm

## Começar

```bash
npm install
cp .env.example .env
```

No Windows PowerShell, use `Copy-Item .env.example .env` no lugar do comando `cp`. Edite `.env` e informe `VITE_WHATSAPP_PHONE` com DDI + DDD + número, apenas dígitos (por exemplo, `5511999999999`). O formulário de reserva abrirá uma conversa com os dados preenchidos. Sem esse valor, o formulário explica como habilitar o encaminhamento.

```bash
npm run dev
```

O Vite mostrará o endereço local. Para gerar os arquivos de publicação: `npm run build`; para visualizar o build: `npm run preview`.

## Páginas

- `/` — apresentação e história em destaque
- `/sobre` — origem e filosofia
- `/cardapio` — categorias interativas e preços
- `/experiencia` — ambiente do restaurante
- `/reservas` — formulário que encaminha o pedido ao WhatsApp
- `/contato` — endereço, horários, telefone, mapa e Instagram

## Animações

- **ScrollExpand** abre a fotografia principal conforme a rolagem.
- **SplitText** revela o nome do restaurante letra por letra.
- **BlurText** traz o texto da filosofia ao foco quando entra na tela.
- **Magnet** dá um movimento discreto aos botões principais quando o cursor se aproxima.

As animações respeitam a preferência por movimento reduzido. Seus componentes estão em `src/components/animations/`.

## Testes

```bash
npm test
```

O teste de interface usa Playwright. Se for a primeira execução, instale o Chromium com `npx playwright install chromium`.

## Personalização

Edite `src/data/site.js` para ajustar nome, informações, fotografias e cardápio. As imagens estão referenciadas por URLs do Unsplash; substitua-as pelas fotografias autorizadas do restaurante quando disponíveis. Endereço, horários e contatos atuais são conteúdo demonstrativo.

## Acessibilidade e movimento

Inclui navegação por teclado, link para pular ao conteúdo, rótulos de formulário, foco visível e suporte a `prefers-reduced-motion`.

## Stack de interface

O projeto agora segue a estrutura de componentes do shadcn/ui, com Tailwind CSS v4 e TypeScript habilitado. Os componentes reutilizáveis ficam em `src/components/ui`, e as funções compartilhadas ficam em `src/lib`.

### Instalação local

```bash
npm install
npm run dev
```

### Verificações

```bash
npm run typecheck
npm run build
npm test
```

### Componentes adicionados

- `InteractiveHoverButton` e `Button`: ações com estados consistentes e estrutura compatível com shadcn/ui.
- `Magnet`: atração sutil do cursor em elementos selecionados.
- `AnimatedList`: seleção animada das categorias do cardápio.
- `ScrollStack`: cartões editoriais empilhados na página Experiência.
- `ScrollReveal`: entrada de texto ao rolar a página.
- `ThreeDMarquee`: galeria de imagens em perspectiva.
- `CircularText`: selo circular animado na seção de cozinha.

O Tailwind CSS v4 e a biblioteca `motion` já faziam parte do projeto. Por isso, o 3D Marquee e o Circular Text usam `motion/react`, evitando adicionar uma segunda biblioteca de animação equivalente (`framer-motion`).

### Fotografias

As fotografias principais continuam apontando para os endereços originais do Unsplash. Foi adicionada uma imagem local de contingência em `public/images/photo-fallback.svg`, usada quando uma imagem externa falha ao carregar. Assim, a página não fica com espaços vazios em navegadores ou redes que bloqueiem a origem externa. Para eliminar totalmente a dependência externa antes da publicação final, substitua as URLs em `src/data/site.js` por fotografias próprias/autorizadas dentro de `public/images`.

Na primeira instalação, use `npm install` (em vez de `npm ci`) para sincronizar o arquivo de dependências com os novos pacotes de TypeScript e utilitários de classes.
