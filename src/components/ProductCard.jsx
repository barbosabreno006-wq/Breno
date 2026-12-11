import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { brl, discountPct, finalPrice } from '../utils'
import ProductImage from './ProductImage'
import Stars from './Stars'
import { Heart } from './Icons'

export default function ProductCard({ product: p }) {
  const { add, toggleFav, favorites } = useStore()
  const nav = useNavigate()
  const fav = favorites.includes(p.id)
  const off = discountPct(p)
  return (
    <article className="group flex flex-col bg-ink-800 border border-white/5 hover:border-gold/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(201,162,75,.35)]">
      <div className="relative aspect-[4/5] bg-gradient-to-b from-ink-700 to-ink-900 overflow-hidden">
        <Link to={`/produto/${p.slug}`} aria-label={p.name} className="absolute inset-0 flex items-center justify-center p-6">
          <ProductImage product={p} className="h-full w-full transition-transform duration-700 group-hover:scale-110" />
        </Link>
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {off > 0 && <span className="bg-gold text-ink text-[10px] font-semibold tracking-wider px-2 py-1">-{off}%</span>}
          {p.tags.includes('new') && <span className="border border-gold text-gold text-[10px] tracking-wider px-2 py-1 bg-ink/70">NOVO</span>}
        </div>
        <button onClick={() => toggleFav(p.id)} aria-label={fav ? 'Remover dos favoritos' : 'Favoritar'} className={`absolute top-2 right-2 h-9 w-9 grid place-items-center rounded-full bg-ink/70 backdrop-blur transition hover:scale-110 ${fav ? 'text-gold' : 'text-white/80 hover:text-gold'}`}>
          <Heart filled={fav} width="18" height="18" />
        </button>
      </div>
      <div className="flex flex-col flex-1 p-3 sm:p-4 gap-1.5">
        <span className="text-[10px] sm:text-[11px] tracking-[.2em] text-gold uppercase">{p.brand}</span>
        <Link to={`/produto/${p.slug}`} className="font-serif text-lg sm:text-xl leading-tight hover:text-gold-light transition">{p.name}</Link>
        <span className="text-[11px] text-white/50">{p.size} ml • {p.category}</span>
        <Stars rating={p.rating} reviews={p.reviews} small />
        <div className="mt-1 flex items-baseline gap-2 flex-wrap">
          <span className="text-lg font-semibold text-white">{brl(finalPrice(p))}</span>
          {p.salePrice && <span className="text-xs text-white/40 line-through">{brl(p.price)}</span>}
        </div>
        <div className="mt-auto pt-3 grid gap-2">
          <button onClick={() => add(p.id)} className="btn-outline w-full text-[11px] sm:text-xs">Adicionar ao carrinho</button>
          <button onClick={() => { add(p.id, 1, false); nav('/checkout') }} className="btn-gold w-full text-[11px] sm:text-xs">Comprar agora</button>
        </div>
      </div>
    </article>
  )
}
