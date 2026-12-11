import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { products } from '../data/products'
import { useStore } from '../context/StoreContext'
import { brl, discountPct, finalPrice } from '../utils'
import { STORE } from '../data/config'
import ProductImage from '../components/ProductImage'
import Stars from '../components/Stars'
import ProductGrid from '../components/ProductGrid'
import Section from '../components/Section'
import { Heart, Minus, Plus } from '../components/Icons'
import { whatsappLink } from '../components/WhatsAppButton'
import { NotFound } from './Info'

export default function Product() {
  const { slug } = useParams()
  const p = products.find((x) => x.slug === slug)
  const { add, toggleFav, favorites } = useStore()
  const [qty, setQty] = useState(1)
  const nav = useNavigate()
  if (!p) return <NotFound />
  const price = finalPrice(p)
  const related = products.filter((x) => x.id !== p.id && (x.brand === p.brand || x.category === p.category)).slice(0, 4)
  const fav = favorites.includes(p.id)
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-14">
        <nav className="text-xs text-white/50 mb-6"><Link to="/" className="hover:text-gold">Início</Link> / <Link to="/catalogo" className="hover:text-gold">Catálogo</Link> / <Link to={`/catalogo?brand=${encodeURIComponent(p.brand)}`} className="hover:text-gold">{p.brand}</Link></nav>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          <div className="relative bg-gradient-to-b from-ink-700 to-ink-900 border border-gold/20 aspect-square md:aspect-[4/5] grid place-items-center p-10 sm:p-16">
            <ProductImage product={p} className="h-full w-full animate-float" />
            {discountPct(p) > 0 && <span className="absolute top-4 left-4 bg-gold text-ink text-xs font-semibold px-3 py-1.5">-{discountPct(p)}%</span>}
          </div>
          <div className="space-y-5">
            <Link to={`/catalogo?brand=${encodeURIComponent(p.brand)}`} className="text-gold text-xs tracking-[.3em] uppercase">{p.brand}</Link>
            <h1 className="font-serif text-5xl sm:text-6xl leading-none">{p.name}</h1>
            <Stars rating={p.rating} reviews={p.reviews} />
            <p className="text-[11px] text-white/40 -mt-3">Avaliação demonstrativa</p>
            <div className="flex items-baseline gap-3"><span className="text-3xl font-semibold text-gold-light">{brl(price)}</span>{p.salePrice && <span className="text-white/40 line-through">{brl(p.price)}</span>}</div>
            <p className="text-sm text-white/60">ou até {STORE.maxInstallments}x de {brl(price / STORE.maxInstallments)} • <b className="text-gold">{brl(price * (1 - STORE.pixDiscount))}</b> no Pix</p>
            <p className="text-white/80 leading-relaxed">{p.description}</p>
            <dl className="grid grid-cols-3 gap-px bg-white/10 border border-white/10 text-center text-sm">
              {[['Volume', `${p.size} ml`], ['Categoria', p.category], ['Família', p.family]].map(([k, v]) => <div key={k} className="bg-ink-800 py-3"><dt className="text-[10px] tracking-widest uppercase text-gold">{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-gold/50">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-12 w-12 grid place-items-center hover:bg-gold/20" aria-label="Diminuir"><Minus width="16" height="16" /></button>
                <span className="w-10 text-center">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(10, q + 1))} className="h-12 w-12 grid place-items-center hover:bg-gold/20" aria-label="Aumentar"><Plus width="16" height="16" /></button>
              </div>
              <button onClick={() => toggleFav(p.id)} className={`h-12 w-12 grid place-items-center border ${fav ? 'border-gold text-gold' : 'border-white/20 hover:border-gold hover:text-gold'} transition`} aria-label="Favoritar"><Heart filled={fav} /></button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <button onClick={() => add(p.id, qty)} className="btn-outline py-4">Adicionar ao carrinho</button>
              <button onClick={() => { add(p.id, qty, false); nav('/checkout') }} className="btn-gold py-4">Comprar agora</button>
            </div>
            <a target="_blank" rel="noreferrer" href={whatsappLink(`Olá! Tenho interesse no perfume ${p.brand} ${p.name}. Ele está disponível?`)} className="block text-center text-sm text-gold underline underline-offset-4">Tirar dúvidas pelo WhatsApp</a>
            <div className="border-t border-white/10 pt-5">
              <h3 className="font-serif text-2xl mb-3">Pirâmide olfativa</h3>
              <div className="space-y-3 text-sm">{[['Topo', p.notes.top], ['Coração', p.notes.heart], ['Fundo', p.notes.base]].map(([k, v]) => <div key={k} className="grid grid-cols-[80px_1fr] gap-3"><span className="text-gold uppercase text-xs tracking-widest pt-0.5">{k}</span><span className="text-white/75">{v}</span></div>)}</div>
              <p className="text-[11px] text-white/40 mt-4">Notas e descrição ilustrativas — confira com o fabricante antes de publicar.</p>
            </div>
          </div>
        </div>
      </div>
      <Section eyebrow="Você também pode gostar" title="Perfumes relacionados"><ProductGrid items={related} /></Section>
    </>
  )
}
