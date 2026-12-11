import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { products } from '../data/products'
import ProductGrid from '../components/ProductGrid'

export default function Favorites() {
  const { favorites } = useStore()
  const list = products.filter((p) => favorites.includes(p.id))
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 min-h-[60vh]">
      <p className="text-gold text-[11px] tracking-[.4em] uppercase mb-2">Sua lista</p>
      <h1 className="font-serif text-4xl sm:text-6xl mb-8">Favoritos</h1>
      {list.length ? <ProductGrid items={list} /> : (
        <div className="text-center py-16"><p className="font-serif text-2xl mb-2">Nenhum favorito ainda</p><p className="text-white/60 mb-6">Toque no coração dos perfumes que mais gostar.</p><Link to="/catalogo" className="btn-gold px-8 py-4">Explorar perfumes</Link></div>
      )}
    </div>
  )
}
