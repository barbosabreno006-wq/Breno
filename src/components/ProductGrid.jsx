import ProductCard from './ProductCard'
export default function ProductGrid({ items }) {
  if (!items.length) return <p className="text-center text-white/60 py-16">Nenhum perfume encontrado.</p>
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-5">
      {items.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  )
}
