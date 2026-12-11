import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { brl, discountPct, finalPrice } from '../utils'
import { STORE } from '../data/config'
import ProductImage from './ProductImage'
import Stars from './Stars'
import { Heart, Minus, Plus } from './Icons'

const Tag = () => <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M21.4 11.6l-9-9A2 2 0 0011 2H4a2 2 0 00-2 2v7a2 2 0 00.6 1.4l9 9a2 2 0 002.8 0l7-7a2 2 0 000-2.8zM6.5 8A1.5 1.5 0 118 6.5 1.5 1.5 0 016.5 8z" /></svg>

export default function ProductCard({ product: p }) {
  const { add, toggleFav, favorites } = useStore()
  const [qty, setQty] = useState(1)
  const nav = useNavigate()
  const fav = favorites.includes(p.id)
  const off = discountPct(p)
  const price = finalPrice(p)
  return (
    <article className="group flex flex-col h-full text-center">
      <div className="relative aspect-[4/5] bg-ink-800 overflow-hidden">
        <Link to={`/produto/${p.slug}`} aria-label={p.name} className="absolute inset-0 flex items-center justify-center p-5">
          <ProductImage product={p} className="h-full w-full transition-transform duration-700 group-hover:scale-110" />
        </Link>
        <div className="absolute top-2 right-2 flex flex-col items-end gap-1">
          {off > 0 && <span className="inline-flex items-center gap-1 bg-gold text-[#fff] text-[11px] sm:text-xs font-semibold px-2 py-1 rounded-sm"><Tag />{off}% OFF</span>}
          {p.tags.includes('new') && <span className="border border-gold text-gold text-[10px] tracking-wider px-2 py-0.5 bg-ink">NOVO</span>}
        </div>
        <button onClick={() => toggleFav(p.id)} aria-label={fav ? 'Remover dos favoritos' : 'Favoritar'} className={`absolute top-2 left-2 h-9 w-9 grid place-items-center rounded-full bg-ink/80 backdrop-blur transition hover:scale-110 ${fav ? 'text-gold' : 'text-white/60 hover:text-gold'}`}>
          <Heart filled={fav} width="18" height="18" />
        </button>
      </div>
      <div className="flex flex-col flex-1 pt-3 gap-1">
        <span className="text-[10px] tracking-[.2em] text-gold uppercase">{p.brand}</span>
        <Link to={`/produto/${p.slug}`} className="text-sm sm:text-base leading-snug line-clamp-2 min-h-[2.6em] hover:text-gold transition">Perfume {p.category === 'Unissex' ? '' : p.category} {p.brand} {p.name}</Link>
        <div className="flex justify-center"><Stars rating={p.rating} reviews={p.reviews} small /></div>
        <div className="flex items-baseline justify-center gap-2 flex-wrap">
          <span className="text-lg sm:text-xl font-bold">{brl(price)}</span>
          {p.salePrice && <span className="text-xs sm:text-sm text-white/40 line-through">{brl(p.price)}</span>}
        </div>
        <p className="text-[11px] sm:text-xs text-white/60">em até {STORE.maxInstallments}x de <b className="text-white">{brl(price / STORE.maxInstallments)}</b></p>
        <div className="mt-auto pt-3 grid gap-2">
          <div className="flex items-center border border-white/20 w-28">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-10 w-9 grid place-items-center hover:bg-gold/10" aria-label="Diminuir"><Minus width="14" height="14" /></button>
            <span className="flex-1 text-sm">{qty}</span>
            <button onClick={() => setQty((q) => Math.min(10, q + 1))} className="h-10 w-9 grid place-items-center hover:bg-gold/10" aria-label="Aumentar"><Plus width="14" height="14" /></button>
          </div>
          <button onClick={() => { add(p.id, qty); setQty(1) }} className="w-full border border-white py-3 text-xs sm:text-sm font-semibold hover:bg-white hover:text-ink transition">Adicionar ao carrinho</button>
          <button onClick={() => { add(p.id, qty, false); nav('/checkout') }} className="btn-gold w-full text-[11px] sm:text-xs">Comprar agora</button>
        </div>
      </div>
    </article>
  )
}
