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
