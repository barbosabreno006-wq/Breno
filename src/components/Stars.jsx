export default function Stars({ rating, reviews, small }) {
  const full = Math.round(rating)
  return (
    <div className={`flex items-center gap-1 ${small ? 'text-[11px]' : 'text-sm'}`}>
      <span className="text-gold tracking-tight" aria-label={`Nota ${rating} de 5`}>{'★'.repeat(full)}<span className="text-white/20">{'★'.repeat(5 - full)}</span></span>
      <span className="text-white/60">{rating.toFixed(1)}{reviews != null && ` (${reviews})`}</span>
    </div>
  )
}
