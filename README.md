# Arabian Essence — Loja de perfumes árabes

React + Vite + Tailwind CSS + React Router. Carrinho, favoritos e pedidos ficam no `localStorage`.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # produção (pasta dist/)
```

## Estrutura
- `src/data/products.js` — catálogo (adicione/edite/remova perfumes aqui)
- `src/data/config.js` — nome, WhatsApp, frete, cupons
- `src/services/api.js` — camada de dados: troque por chamadas ao seu banco/API
- `src/services/payments.js` — estrutura de Mercado Pago / Pix / cartão
- `src/context/StoreContext.jsx` — carrinho, cupom, favoritos
- `src/components`, `src/pages` — UI reutilizável e páginas

## O que falta configurar (não incluído por depender de credenciais)
1. **WhatsApp**: defina `VITE_WHATSAPP_NUMBER` no `.env` (hoje é um número fictício).
2. **Pagamentos**: crie conta Mercado Pago, um backend com os endpoints de `payments.js`
   (Access Token apenas no servidor) e defina `VITE_API_URL` e `VITE_MP_PUBLIC_KEY`.
   Sem isso, o pedido é registrado e o cliente conclui pelo WhatsApp; nenhum pagamento é simulado.
3. **Banco de dados**: implemente as funções de `api.js` (produtos, pedidos). Cupons devem ser validados no servidor.
4. **Fotos reais**: preencha `image` em cada produto (hoje são ilustrações vetoriais).
5. **Dados reais**: preços, avaliações, estoque e textos são DEMONSTRATIVOS. Confirme autenticidade e procedência dos produtos antes de vender.
6. **Frete por CEP**: hoje é valor fixo (grátis acima de R$ 299); integre Correios/Melhor Envio.
7. Textos legais (trocas, privacidade) são modelos: revise antes de publicar.

## Fotos dos perfumes
Coloque `public/produtos/<slug>.jpg` (slug em `src/data/products.js`). Sem o arquivo, o site mostra a ilustração.
