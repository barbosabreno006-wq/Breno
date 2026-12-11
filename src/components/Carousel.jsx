import { useRef } from 'react'

/** Carrossel horizontal nativo (scroll-snap) com setas no desktop. */
export default function Carousel({ children, itemClass = 'w-[46%] sm:w-[31%] lg:w-[23.5%]' }) {
  const ref = useRef(null)
  const go = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' })
  const arrow = 'hidden md:grid absolute top-1/3 z-10 h-11 w-11 place-items-center rounded-full bg-ink border border-gold text-gold shadow-lg hover:bg-gold hover:text-[#fff] transition'
  return (
    <div className="relative">
      <button onClick={() => go(-1)} aria-label="Anterior" className={`${arrow} -left-5`}>‹</button>
      <div ref={ref} className="flex gap-3 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-pl-4 sm:scroll-pl-0 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2">
        {(Array.isArray(children) ? children : [children]).map((c, i) => <div key={i} className={`snap-start shrink-0 min-w-0 ${itemClass}`}>{c}</div>)}
      </div>
      <button onClick={() => go(1)} aria-label="Próximo" className={`${arrow} -right-5`}>›</button>
    </div>
  )
}
