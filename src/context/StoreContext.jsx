import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { COUPONS, STORE } from '../data/config'
import { products } from '../data/products'
import { finalPrice } from '../utils'

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

function usePersisted(key, initial) {
  const [v, setV] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial }
  })
  useEffect(() => { localStorage.setItem(key, JSON.stringify(v)) }, [key, v])
  return [v, setV]
}

export function StoreProvider({ children }) {
  const [cart, setCart] = usePersisted('ae_cart', []) // [{id, qty}]
  const [favorites, setFavorites] = usePersisted('ae_fav', [])
  const [couponCode, setCouponCode] = usePersisted('ae_coupon', null)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [toasts, setToasts] = useState([])

  const toast = useCallback((msg) => {
    const id = Math.random()
    setToasts((t) => [...t, { id, msg }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600)
  }, [])

  const add = useCallback((id, qty = 1, open = true) => {
    setCart((c) => {
      const f = c.find((i) => i.id === id)
      return f ? c.map((i) => (i.id === id ? { ...i, qty: Math.min(10, i.qty + qty) } : i)) : [...c, { id, qty }]
    })
    const p = products.find((x) => x.id === id)
    if (open) setCartOpen(true)
    else toast(`${p?.name} adicionado ao carrinho`)
  }, [setCart, toast])

  const setQty = (id, qty) =>
    setCart((c) => (qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty: Math.min(10, qty) } : i))))
  const remove = (id) => setCart((c) => c.filter((i) => i.id !== id))
  const clear = () => { setCart([]); setCouponCode(null) }

  const toggleFav = (id) => {
    const on = favorites.includes(id)
    setFavorites((f) => (on ? f.filter((x) => x !== id) : [...f, id]))
    toast(on ? 'Removido dos favoritos' : 'Adicionado aos favoritos')
  }

  const items = useMemo(
    () => cart.map((i) => ({ ...i, product: products.find((p) => p.id === i.id) })).filter((i) => i.product),
    [cart]
  )
  const count = items.reduce((s, i) => s + i.qty, 0)
  const subtotal = items.reduce((s, i) => s + finalPrice(i.product) * i.qty, 0)
  const coupon = couponCode ? COUPONS[couponCode] : null
  const discount = coupon?.type === 'percent' ? subtotal * (coupon.value / 100) : 0
  const freeShip = subtotal >= STORE.freeShippingFrom || coupon?.type === 'shipping'
  const shipping = items.length === 0 ? 0 : freeShip ? 0 : STORE.baseShipping
  const total = Math.max(0, subtotal - discount + shipping)

  const applyCoupon = (code) => {
    const c = code.trim().toUpperCase()
    if (!COUPONS[c]) return { ok: false, msg: 'Cupom inválido.' }
    setCouponCode(c)
    return { ok: true, msg: `Cupom ${c} aplicado: ${COUPONS[c].label}.` }
  }

  const value = {
    items, count, subtotal, discount, shipping, total, coupon, couponCode, freeShip,
    add, setQty, remove, clear, applyCoupon, removeCoupon: () => setCouponCode(null),
    favorites, toggleFav, cartOpen, setCartOpen, searchOpen, setSearchOpen, toasts, toast,
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
