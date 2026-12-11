import { Link } from 'react-router-dom'
export default function Section({ title, link, linkLabel = 'Ver mais', children, className = '' }) {
  return (
    <section className={`max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 ${className}`}>
      <div className="flex items-end justify-between mb-5 sm:mb-7 gap-4">
        <h2 className="font-sans font-extrabold uppercase text-2xl sm:text-4xl tracking-tight leading-tight">{title}</h2>
        {link && <Link to={link} className="text-sm sm:text-base hover:text-gold whitespace-nowrap underline-offset-4 hover:underline">{linkLabel}</Link>}
      </div>
      {children}
    </section>
  )
}
