# Organização do Sottovoce

## Decisões de arquitetura

- **Rotas:** `src/app/App.jsx` mapeia URLs públicas para seis páginas. Cada página tem uma unidade de leitura e evolução própria.
- **Conteúdo:** `src/data/site.js` concentra dados editáveis do restaurante, fotografias e pratos para manter uma fonte única.
- **Moldura:** `src/components/Layout.jsx` cuida da navegação global, do menu móvel e do rodapé.
- **Primitivos visuais:** `src/components/Primitives.jsx` concentra introduções e revelações de imagem, mantendo ritmo e acessibilidade consistentes.
- **Reserva:** `src/pages/ReservationPage.jsx` valida a entrada e monta o pedido; `VITE_WHATSAPP_PHONE` é o adaptador de saída. Sem configuração, a página informa como ativá-lo.

As interfaces são pequenas e públicas: páginas recebem dados claros, a navegação segue URLs e o único fluxo externo fica atrás da configuração do WhatsApp. Isso mantém as mudanças localizadas e permite verificar os percursos principais pelo navegador.

## Áreas de evolução

- Trocar os dados demonstrativos de endereço, telefone, horários e pratos pelos dados do restaurante real.
- Substituir URLs de imagem por fotografias autorizadas e otimizadas do restaurante.
- Ligar reservas a um provedor quando existir um fluxo de confirmação e disponibilidade.

Esses pontos ficam fora do escopo do site institucional demonstrativo porque ainda não há dados reais nem uma conta de reservas fornecida.
