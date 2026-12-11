import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { products } from '../data/products'
import { brl, finalPrice } from '../utils'
import ProductImage from './ProductImage'
import { Close, Search } from './Icons'

const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
export const matches = (p, q) => norm(`${p.name} ${p.brand} ${p.category} ${p.family} ${Object.values(p.notes).join(' ')}`).includes(norm(q))

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore()
  const [q, setQ] = useState('')
  const ref = useRef()
  const nav = useNavigate()
  useEffect(() => { if (searchOpen) setTimeout(() => ref.current?.focus(), 50); else setQ('') }, [searchOpen])
  useEffect(() => { const h = (e) => e.key === 'Escape' && setSearchOpen(false); window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h) }, [setSearchOpen])
  const results = useMemo(() => (q.trim() ? products.filter((p) => matches(p, q)).slice(0, 6) : []), [q])
  if (!searchOpen) return null
  const go = (e) => { e.preventDefault(); if (q.trim()) { setSearchOpen(false); nav(`/catalogo?q=${encodeURIComponent(q.trim())}`) } }
  return (
    <div className="fixed inset-0 z-50 bg-ink/95 backdrop-blur animate-fadeUp overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 pt-6 pb-12">
        <div className="flex justify-end"><button onClick={() => setSearchOpen(false)} className="text-gold p-2" aria-label="Fechar"><Close /></button></div>
        <form onSubmit={go} className="flex items-center gap-3 border-b border-gold pb-3 mt-4">
          <Search className="text-gold" />
          <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar perfume, marca ou nota…" className="bg-transparent flex-1 outline-none font-serif text-2xl sm:text-3xl placeholder:text-white/30" />
        </form>
        <div className="mt-6 space-y-2">
          {results.map((p) => (
            <Link key={p.id} to={`/produto/${p.slug}`} onClick={() => setSearchOpen(false)} className="flex items-center gap-4 p-3 border border-white/5 hover:border-gold/60 transition">
              <div className="w-12 h-14 shrink-0"><ProductImage product={p} className="w-full h-full" /></div>
              <div className="flex-1"><p className="text-[10px] tracking-widest text-gold uppercase">{p.brand}</p><p className="font-serif text-lg">{p.name}</p></div>
              <span className="text-sm">{brl(finalPrice(p))}</span>
            </Link>
          ))}
          {q.trim() && results.length === 0 && <p className="text-white/60 text-center py-8">Nenhum resultado para “{q}”.</p>}
          {q.trim() && results.length > 0 && <button onClick={go} className="btn-outline w-full mt-4">Ver todos os resultados</button>}
          {!q.trim() && (
            <div className="pt-4"><p className="text-xs tracking-widest uppercase text-white/50 mb-3">Buscas populares</p>
              <div className="flex flex-wrap gap-2">{['Khamrah', 'Lattafa', 'Oud', 'Baunilha', 'Armaf', 'Fresco'].map((t) => <button key={t} onClick={() => setQ(t)} className="border border-gold/40 px-3 py-1.5 text-sm hover:bg-gold hover:text-ink transition">{t}</button>)}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
