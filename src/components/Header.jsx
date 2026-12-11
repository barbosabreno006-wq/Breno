import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { Bag, Close, Heart, Menu, Search } from './Icons'
import { STORE } from '../data/config'

const links = [
  ['/catalogo', 'Todos os perfumes'],
  ['/catalogo?category=Masculino', 'Masculinos'],
  ['/catalogo?category=Feminino', 'Femininos'],
  ['/catalogo?category=Unissex', 'Unissex'],
  ['/catalogo?tag=offer', 'Ofertas'],
  ['/sobre', 'Sobre'],
]

export function Logo({ className = '' }) {
  return (
    <Link to="/" className={`flex flex-col items-center leading-none ${className}`} aria-label={STORE.name}>
      <span className="font-serif text-2xl sm:text-3xl tracking-[.25em] text-gold-light uppercase">Arabian</span>
      <span className="text-[9px] sm:text-[10px] tracking-[.6em] text-white/70 uppercase mt-1">Essence</span>
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const { count, favorites, setCartOpen, setSearchOpen } = useStore()
  return (
    <header className="sticky top-0 z-40 bg-ink/90 backdrop-blur border-b border-gold/20">
      <div className="bg-gold text-ink text-[10px] sm:text-xs text-center py-1.5 tracking-widest uppercase font-medium">
        Frete grátis acima de R$ {STORE.freeShippingFrom} • 5% off no Pix
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
        <button className="lg:hidden p-2 -ml-2 text-gold" onClick={() => setOpen(true)} aria-label="Abrir menu"><Menu /></button>
        <nav className="hidden lg:flex gap-7 text-[11px] tracking-[.2em] uppercase flex-1">
          {links.slice(0, 3).map(([to, l]) => <Link key={to} to={to} className="hover:text-gold transition relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 hover:after:w-full after:bg-gold after:transition-all">{l}</Link>)}
        </nav>
        <Logo />
        <div className="flex items-center justify-end gap-1 sm:gap-3 flex-1">
          <nav className="hidden lg:flex gap-7 text-[11px] tracking-[.2em] uppercase mr-4">
            {links.slice(3).map(([to, l]) => <Link key={to} to={to} className="hover:text-gold transition">{l}</Link>)}
          </nav>
          <button onClick={() => setSearchOpen(true)} className="p-2 hover:text-gold transition" aria-label="Pesquisar"><Search /></button>
          <NavLink to="/favoritos" className="p-2 hover:text-gold transition relative hidden sm:block" aria-label="Favoritos">
            <Heart />{favorites.length > 0 && <span className="absolute top-0 right-0 bg-gold text-ink text-[10px] h-4 min-w-4 px-1 rounded-full grid place-items-center font-semibold">{favorites.length}</span>}
          </NavLink>
          <button onClick={() => setCartOpen(true)} className="p-2 hover:text-gold transition relative" aria-label="Carrinho">
            <Bag />{count > 0 && <span className="absolute top-0 right-0 bg-gold text-ink text-[10px] h-4 min-w-4 px-1 rounded-full grid place-items-center font-semibold">{count}</span>}
          </button>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/70" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-4/5 max-w-xs bg-ink border-r border-gold/30 p-6 animate-fadeUp">
            <div className="flex justify-between items-center mb-8"><Logo /><button onClick={() => setOpen(false)} className="text-gold" aria-label="Fechar"><Close /></button></div>
            <nav className="flex flex-col">
              {[['/', 'Início'], ...links, ['/favoritos', `Favoritos (${favorites.length})`], ['/contato', 'Contato']].map(([to, l]) => (
                <Link key={l} to={to} onClick={() => setOpen(false)} className="py-3.5 border-b border-white/10 text-sm tracking-widest uppercase hover:text-gold">{l}</Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
