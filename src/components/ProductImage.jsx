import { useState } from 'react'
import Bottle from './Bottle'

/**
 * Foto do produto. Ordem de busca:
 *  1. product.image (URL ou caminho)
 *  2. public/produtos/<slug>.jpg  (basta colocar o arquivo lá)
 *  3. ilustração vetorial (fallback)
 */
export default function ProductImage({ product, className = '' }) {
  const [failed, setFailed] = useState(false)
  const src = product.image || `${import.meta.env.BASE_URL}produtos/${product.slug}.jpg`
  if (failed) return <Bottle product={product} className={className} />
  return <img src={src} alt={product.name} loading="lazy" onError={() => setFailed(true)} className={`object-contain ${className}`} />
}
