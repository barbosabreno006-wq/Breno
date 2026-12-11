/**
 * CAMADA DE DADOS
 * Todas as telas consomem produtos por aqui. Para integrar um banco de dados
 * (Supabase, Firebase, Postgres via API etc.) basta trocar o corpo destas
 * funções por chamadas `fetch` — o resto do site não muda.
 *
 * Exemplo (REST):
 *   export const getProducts = () => fetch(`${API_URL}/products`).then(r => r.json())
 */
import { products } from '../data/products'

const delay = (v) => Promise.resolve(v)

export const getProducts = () => delay(products)
export const getProductBySlug = (slug) => delay(products.find((p) => p.slug === slug) || null)

// CRUD (preparado para o painel admin / banco de dados)
export const createProduct = async (data) => { throw new Error('Implemente createProduct na sua API: ' + data?.name) }
export const updateProduct = async (id) => { throw new Error('Implemente updateProduct na sua API: ' + id) }
export const deleteProduct = async (id) => { throw new Error('Implemente deleteProduct na sua API: ' + id) }

// Pedidos: envie para seu backend (que cria o pagamento no Mercado Pago)
export const createOrder = async (order) => {
  const key = 'ae_orders'
  const list = JSON.parse(localStorage.getItem(key) || '[]')
  const saved = { ...order, id: 'AE' + Date.now().toString().slice(-8), status: 'aguardando_pagamento', createdAt: new Date().toISOString() }
  list.push(saved)
  localStorage.setItem(key, JSON.stringify(list))
  return saved
}
