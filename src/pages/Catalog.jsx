import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { brands, categories, families, products } from '../data/products'
import { finalPrice } from '../utils'
import ProductGrid from '../components/ProductGrid'
import { matches } from '../components/SearchOverlay'
import { Close, Filter } from '../components/Icons'

const RANGES = [['', 'Qualquer preço'], ['0-200', 'Até R$ 200'], ['200-300', 'R$ 200 a R$ 300'], ['300-9999', 'Acima de R$ 300']]
const TAGS = { bestseller: 'Mais vendidos', new: 'Lançamentos', offer: 'Ofertas especiais' }

export default function Catalog() {
  const [sp, setSp] = useSearchParams()
  const [open, setOpen] = useState(false)
  const q = sp.get('q') || '', brand = sp.get('brand') || '', category = sp.get('category') || '', family = sp.get('family') || '', price = sp.get('price') || '', tag = sp.get('tag') || '', sort = sp.get('sort') || 'relevance'
  const set = (k, v) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); setSp(n, { replace: true }) }

  const list = useMemo(() => {
    let l = products.filter((p) =>
      (!q || matches(p, q)) && (!brand || p.brand === brand) && (!category || p.category === category) && (!family || p.family === family) && (!tag || p.tags.includes(tag)) &&
      (!price || (() => { const [a, b] = price.split('-').map(Number); const v = finalPrice(p); return v >= a && v <= b })()))
    const s = { 'price-asc': (a, b) => finalPrice(a) - finalPrice(b), 'price-desc': (a, b) => finalPrice(b) - finalPrice(a), rating: (a, b) => b.rating - a.rating, name: (a, b) => a.name.localeCompare(b.name) }[sort]
    return s ? [...l].sort(s) : l
  }, [q, brand, category, family, price, tag, sort])

  const Select = ({ label, k, v, opts }) => (
    <label className="block"><span className="text-[11px] tracking-[.2em] uppercase text-gold">{label}</span>
      <select value={v} onChange={(e) => set(k, e.target.value)} className="field mt-1.5">{opts.map(([val, t]) => <option key={val} value={val}>{t}</option>)}</select></label>
  )
  const filters = (
    <div className="space-y-5">
      <Select label="Marca" k="brand" v={brand} opts={[['', 'Todas as marcas'], ...brands.map((b) => [b, b])]} />
      <Select label="Categoria" k="category" v={category} opts={[['', 'Todas'], ...categories.map((b) => [b, b])]} />
      <Select label="Família olfativa" k="family" v={family} opts={[['', 'Todas'], ...families.map((b) => [b, b])]} />
      <Select label="Preço" k="price" v={price} opts={RANGES} />
      <Select label="Destaque" k="tag" v={tag} opts={[['', 'Todos'], ...Object.entries(TAGS)]} />
      <button onClick={() => setSp({}, { replace: true })} className="btn-outline w-full">Limpar filtros</button>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <p className="text-gold text-[11px] tracking-[.4em] uppercase mb-2">Catálogo</p>
      <h1 className="font-serif text-4xl sm:text-6xl">{tag ? TAGS[tag] : q ? `Resultados para “${q}”` : 'Todos os perfumes'}</h1>
      <div className="mt-3 h-px w-16 bg-gold" />
      <div className="mt-8 flex items-center justify-between gap-3">
        <button onClick={() => setOpen(true)} className="lg:hidden btn-outline gap-2"><Filter width="16" height="16" /> Filtros</button>
        <p className="text-sm text-white/60 hidden sm:block">{list.length} {list.length === 1 ? 'perfume' : 'perfumes'}</p>
        <select aria-label="Ordenar" value={sort} onChange={(e) => set('sort', e.target.value)} className="field !w-auto ml-auto">
          <option value="relevance">Relevância</option><option value="price-asc">Menor preço</option><option value="price-desc">Maior preço</option><option value="rating">Melhor avaliação</option><option value="name">Nome (A–Z)</option>
        </select>
      </div>
      <div className="mt-6 grid lg:grid-cols-[240px_1fr] gap-8">
        <aside className="hidden lg:block sticky top-32 self-start">{filters}</aside>
        <ProductGrid items={list} />
      </div>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/70" onClick={() => setOpen(false)} />
          <div className="absolute bottom-0 inset-x-0 bg-ink-900 border-t border-gold/40 p-6 max-h-[85vh] overflow-y-auto animate-fadeUp">
            <div className="flex justify-between mb-5"><h2 className="font-serif text-2xl">Filtros</h2><button onClick={() => setOpen(false)} className="text-gold" aria-label="Fechar"><Close /></button></div>
            {filters}
            <button onClick={() => setOpen(false)} className="btn-gold w-full mt-4 py-4">Ver {list.length} resultados</button>
          </div>
        </div>
      )}
    </div>
  )
}
