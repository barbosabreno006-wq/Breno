import Bottle from './Bottle'
export default function ProductImage({ product, className = '' }) {
  if (product.image) return <img src={product.image} alt={product.name} loading="lazy" className={`object-contain ${className}`} />
  return <Bottle product={product} className={className} />
}
