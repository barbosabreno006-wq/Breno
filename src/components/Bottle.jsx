import { useId } from 'react'

/** Ilustração vetorial do frasco (substitua por fotos reais via campo `image` do produto). */
export default function Bottle({ product, className = '' }) {
  const uid = useId().replace(/:/g, '')
  const { color, liquid, shape } = product.bottle
  const body = {
    tall: { x: 62, y: 70, w: 76, h: 150, r: 10 },
    square: { x: 50, y: 90, w: 100, h: 130, r: 8 },
    round: { x: 48, y: 100, w: 104, h: 120, r: 50 },
  }[shape]
  const label = product.brand.toUpperCase()
  return (
    <svg viewBox="0 0 200 260" className={className} role="img" aria-label={`Frasco ${product.name}`}>
      <defs>
        <linearGradient id={`g${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor={color} stopOpacity=".95" />
          <stop offset=".5" stopColor={liquid} stopOpacity=".9" />
          <stop offset="1" stopColor={color} />
        </linearGradient>
        <linearGradient id={`c${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#9a762a" /><stop offset=".5" stopColor="#f0d78c" /><stop offset="1" stopColor="#9a762a" />
        </linearGradient>
        <radialGradient id={`s${uid}`} cx=".5" cy=".5"><stop offset="0" stopColor="#000" stopOpacity=".5" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="100" cy="232" rx="70" ry="9" fill={`url(#s${uid})`} />
      {/* tampa */}
      <rect x="82" y={body.y - 52} width="36" height="30" rx="4" fill={`url(#c${uid})`} />
      <rect x="90" y={body.y - 24} width="20" height="14" fill="#c9a24b" />
      {/* corpo */}
      <rect x={body.x} y={body.y} width={body.w} height={body.h} rx={body.r} fill={`url(#g${uid})`} stroke="#e6c878" strokeOpacity=".6" />
      <rect x={body.x + 8} y={body.y + 10} width="8" height={body.h - 24} rx="4" fill="#fff" opacity=".22" />
      {/* rótulo */}
      <rect x={body.x + body.w * 0.18} y={body.y + body.h * 0.34} width={body.w * 0.64} height={body.h * 0.3} fill="#0a0a0a" opacity=".78" stroke="#c9a24b" strokeWidth=".8" />
      <text x="100" y={body.y + body.h * 0.34 + 14} textAnchor="middle" fontSize="7.5" fill="#e6c878" fontFamily="Montserrat, sans-serif" letterSpacing="1.5">{label.length > 13 ? label.slice(0, 13) : label}</text>
      <text x="100" y={body.y + body.h * 0.34 + 28} textAnchor="middle" fontSize={product.name.length > 12 ? 8 : 10} fill="#fff" fontFamily="Cormorant Garamond, serif" fontWeight="600">{product.name.length > 18 ? product.name.slice(0, 17) + '…' : product.name}</text>
    </svg>
  )
}
