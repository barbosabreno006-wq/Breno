// Configurações da loja — altere aqui (ou via variáveis de ambiente VITE_*)
export const STORE = {
  name: 'Arabian Essence',
  // Número no formato internacional, sem + ou espaços. Ex.: 5511999999999
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '5500000000000',
  whatsappMessage: 'Olá! Gostaria de saber quais perfumes árabes estão disponíveis na Arabian Essence.',
  email: 'contato@arabianessence.example',
  instagram: '@arabianessence',
  freeShippingFrom: 299,
  baseShipping: 24.9,
  pixDiscount: 0.05, // 5% de desconto no Pix
  maxInstallments: 6,
}

// Cupons de demonstração. Em produção, valide no servidor.
export const COUPONS = {
  BEMVINDO10: { type: 'percent', value: 10, label: '10% de desconto' },
  ESSENCE15: { type: 'percent', value: 15, label: '15% de desconto' },
  FRETEGRATIS: { type: 'shipping', value: 0, label: 'Frete grátis' },
}
