/**
 * MODO ATUAL: o pagamento é concluído pelo WhatsApp (venda assistida).
 * O código abaixo fica como estrutura para uma integração futura.
 *
 * INTEGRAÇÃO DE PAGAMENTOS — ESTRUTURA PREPARADA (Mercado Pago, Pix, Cartão)
 *
 * IMPORTANTE: nenhum pagamento real é processado neste projeto.
 * Chaves secretas (Access Token) NUNCA devem ficar no front-end. O fluxo
 * correto é:
 *
 *  1. Front-end envia o pedido para o SEU backend (POST /api/orders).
 *  2. Backend cria o pagamento/preferência no Mercado Pago usando o
 *     Access Token (variável de ambiente no servidor) e devolve:
 *       - Pix:     { qr_code, qr_code_base64, expires_at }
 *       - Cartão:  resultado do pagamento (token gerado pelo SDK no front)
 *       - Checkout Pro: { init_point } para redirecionar
 *  3. Webhook do Mercado Pago atualiza o status do pedido.
 *
 * O que falta configurar para ativar:
 *  - Conta Mercado Pago + credenciais (Public Key e Access Token)
 *  - Backend com os endpoints abaixo
 *  - VITE_API_URL e VITE_MP_PUBLIC_KEY no arquivo .env
 */
const API_URL = import.meta.env.VITE_API_URL || ''
export const MP_PUBLIC_KEY = import.meta.env.VITE_MP_PUBLIC_KEY || ''

export const PAYMENT_METHODS = [
  { id: 'pix', label: 'Pix', hint: 'Chave enviada pelo WhatsApp • 5% de desconto' },
  { id: 'card', label: 'Cartão de crédito', hint: 'Link de pagamento enviado pelo WhatsApp • até 6x' },
]

export const isPaymentConfigured = () => Boolean(API_URL && MP_PUBLIC_KEY)

export async function createPixPayment(order) {
  if (!isPaymentConfigured()) return { configured: false, method: 'pix' }
  const res = await fetch(`${API_URL}/api/payments/pix`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(order) })
  return { configured: true, ...(await res.json()) }
}

export async function createCardPayment(order, cardToken) {
  if (!isPaymentConfigured()) return { configured: false, method: 'card' }
  const res = await fetch(`${API_URL}/api/payments/card`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ order, cardToken }) })
  return { configured: true, ...(await res.json()) }
}

export async function createCheckoutPreference(order) {
  if (!isPaymentConfigured()) return { configured: false, method: 'mercadopago' }
  const res = await fetch(`${API_URL}/api/payments/preference`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(order) })
  return { configured: true, ...(await res.json()) }
}

export const startPayment = (method, order) =>
  method === 'pix' ? createPixPayment(order) : method === 'card' ? createCardPayment(order) : createCheckoutPreference(order)
