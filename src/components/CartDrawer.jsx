import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { brl, finalPrice } from '../utils'
import { STORE } from '../data/config'
import ProductImage from './ProductImage'
import { Close, Minus, Plus, Trash } from './Icons'

/** Resumo de preços reutilizado no carrinho e checkout */
export function CouponBox() {
  const { applyCoupon, couponCode, removeCoupon, coupon } = useStore()
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState(null)
  return (
    <div>
      {couponCode ? (
        <div className="flex items-center justify-between border border-gold/50 bg-gold/10 px-3 py-2 text-sm">
          <span>Cupom <b className="text-gold">{couponCode}</b> — {coupon.label}</span>
          <button onClick={() => { removeCoupon(); setMsg(null) }} className="text-xs underline text-white/70">remover</button>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); if (code) setMsg(applyCoupon(code)) }} className="flex gap-2">
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Cupom de desconto" className="field flex-1 uppercase" aria-label="Cupom" />
          <button className="btn-outline px-4 text-xs">Aplicar</button>
        </form>
      )}
      {msg && !couponCode && <p className={`text-xs mt-1 ${msg.ok ? 'text-green-400' : 'text-red-400'}`}>{msg.msg}</p>}
      {!couponCode && <p className="text-[11px] text-white/40 mt-1">Cupons de teste: BEMVINDO10, ESSENCE15, FRETEGRATIS</p>}
    </div>
  )
}

export function Totals() {
  const { subtotal, discount, shipping, total, couponCode } = useStore()
  const Row = ({ l, v, g }) => <div className={`flex justify-between text-sm ${g ? 'text-green-400' : 'text-white/70'}`}><span>{l}</span><span>{v}</span></div>
  return (
    <div className="space-y-1.5">
      <Row l="Subtotal" v={brl(subtotal)} />
      {discount > 0 && <Row l={`Desconto (${couponCode})`} v={`- ${brl(discount)}`} g />}
      <Row l="Frete" v={shipping === 0 ? 'Grátis' : brl(shipping)} g={shipping === 0} />
      <div className="flex justify-between text-lg font-semibold pt-2 border-t border-white/10"><span>Total</span><span className="text-gold-light">{brl(total)}</span></div>
    </div>
  )
}

export default function CartDrawer() {
  const { cartOpen, setCartOpen, items, setQty, remove, subtotal } = useStore()
  const nav = useNavigate()
  if (!cartOpen) return null
  const missing = Math.max(0, STORE.freeShippingFrom - subtotal)
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/70" onClick={() => setCartOpen(false)} />
      <aside className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-ink-900 border-l border-gold/30 flex flex-col animate-slideIn">
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <h2 className="font-serif text-2xl">Seu carrinho</h2>
          <button onClick={() => setCartOpen(false)} className="text-gold" aria-label="Fechar carrinho"><Close /></button>
        </div>
        {items.length === 0 ? (
          <div className="flex-1 grid place-items-center text-center p-8">
            <div>
              <p className="font-serif text-2xl mb-2">Seu carrinho está vazio</p>
              <p className="text-white/60 text-sm mb-6">Descubra fragrâncias que contam a sua história.</p>
              <Link to="/catalogo" onClick={() => setCartOpen(false)} className="btn-gold px-8">Explorar perfumes</Link>
            </div>
          </div>
        ) : (
          <>
            <div className="px-5 pt-4">
              <p className="text-xs text-white/70 mb-1.5">{missing > 0 ? <>Faltam <b className="text-gold">{brl(missing)}</b> para frete grátis</> : <span className="text-green-400">Você ganhou frete grátis!</span>}</p>
              <div className="h-1 bg-white/10"><div className="h-full bg-gold transition-all" style={{ width: `${Math.min(100, (subtotal / STORE.freeShippingFrom) * 100)}%` }} /></div>
            </div>
            <ul className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.map(({ product: p, qty }) => (
                <li key={p.id} className="flex gap-3 border-b border-white/5 pb-4">
                  <Link to={`/produto/${p.slug}`} onClick={() => setCartOpen(false)} className="w-20 h-24 bg-ink-700 p-2 shrink-0"><ProductImage product={p} className="w-full h-full" /></Link>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] tracking-widest text-gold uppercase">{p.brand}</p>
                    <p className="font-serif text-lg leading-tight">{p.name}</p>
                    <p className="text-sm text-white/70">{brl(finalPrice(p))}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex items-center border border-gold/40">
                        <button onClick={() => setQty(p.id, qty - 1)} className="h-8 w-8 grid place-items-center hover:bg-gold/20" aria-label="Diminuir"><Minus width="14" height="14" /></button>
                        <span className="w-8 text-center text-sm">{qty}</span>
                        <button onClick={() => setQty(p.id, qty + 1)} className="h-8 w-8 grid place-items-center hover:bg-gold/20" aria-label="Aumentar"><Plus width="14" height="14" /></button>
                      </div>
                      <button onClick={() => remove(p.id)} className="text-white/50 hover:text-red-400 ml-auto" aria-label="Remover"><Trash width="18" height="18" /></button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="p-5 border-t border-white/10 space-y-4 bg-ink">
              <CouponBox />
              <Totals />
              <button onClick={() => { setCartOpen(false); nav('/checkout') }} className="btn-gold w-full py-4">Finalizar compra</button>
              <button onClick={() => setCartOpen(false)} className="w-full text-xs tracking-widest uppercase text-white/60 hover:text-gold">Continuar comprando</button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
