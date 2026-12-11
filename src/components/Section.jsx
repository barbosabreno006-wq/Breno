import { Link } from 'react-router-dom'
export default function Section({ eyebrow, title, link, linkLabel = 'Ver todos', children, className = '' }) {
  return (
    <section className={`max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20 ${className}`}>
      <div className="flex items-end justify-between mb-8 gap-4">
        <div>
          {eyebrow && <p className="text-gold text-[11px] tracking-[.35em] uppercase mb-2">{eyebrow}</p>}
          <h2 className="font-serif text-3xl sm:text-5xl">{title}</h2>
          <div className="mt-3 h-px w-16 bg-gold" />
        </div>
        {link && <Link to={link} className="text-xs tracking-widest uppercase text-gold hover:text-gold-light whitespace-nowrap">{linkLabel} →</Link>}
      </div>
      {children}
    </section>
  )
}
