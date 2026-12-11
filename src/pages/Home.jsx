import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import Section from '../components/Section'
import Carousel from '../components/Carousel'
import ProductCard from '../components/ProductCard'
import Bottle from '../components/Bottle'
import { Award, Lock, Truck } from '../components/Icons'
import { STORE } from '../data/config'

const reviews = [
  { name: 'Cliente demonstrativo 1', city: 'São Paulo, SP', text: 'Texto de exemplo: aqui entrará a avaliação real de um cliente da sua loja.', stars: 5 },
  { name: 'Cliente demonstrativo 2', city: 'Rio de Janeiro, RJ', text: 'Texto de exemplo: substitua por depoimentos autorizados de clientes reais.', stars: 5 },
  { name: 'Cliente demonstrativo 3', city: 'Belo Horizonte, MG', text: 'Texto de exemplo: o layout comporta nome, cidade, nota e comentário.', stars: 4 },
]
const by = (f) => products.filter(f)
const P = (...ids) => ids.map((i) => products.find((p) => p.id === i))

function Shelf({ title, link, items }) {
  return (
    <Section title={title} link={link}>
      <Carousel>{items.map((p) => <ProductCard key={p.id} product={p} />)}</Carousel>
    </Section>
  )
}

function Banner({ dark, eyebrow, title, accent, to, bottles }) {
  return (
    <Link to={to} className={`block my-6 sm:my-10 overflow-hidden group ${dark ? 'theme-dark bg-ink text-white' : 'bg-gradient-to-r from-[#f6dbe4] to-[#fbeff3] text-[#1a1a1a]'}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-10 h-40 sm:h-64 flex items-center justify-between gap-4">
        <div>
          <p className="italic font-serif text-sm sm:text-xl opacity-80">{eyebrow}</p>
          <p className="font-sans font-extrabold uppercase text-2xl sm:text-5xl leading-none mt-1">{title}</p>
          <p className="font-sans font-extrabold uppercase text-2xl sm:text-5xl leading-none text-gold-light">{accent}</p>
          <span className="inline-block mt-3 border border-current px-3 py-1 text-[11px] sm:text-xs rounded group-hover:bg-gold group-hover:border-gold group-hover:text-[#fff] transition">Compre agora ›</span>
        </div>
        <div className="flex items-end h-full gap-1 pt-3">{bottles.map((b) => <Bottle key={b.id} product={b} className="h-full w-auto transition-transform duration-500 group-hover:-translate-y-1" />)}</div>
      </div>
    </Link>
  )
}

function Hero() {
  const [i, setI] = useState(0)
  const slides = [
    { dark: false, eyebrow: 'Cupom de primeira compra', title: <>Ganhe <b className="gold-text">10% OFF</b><br />no primeiro pedido</>, text: <>Use o cupom <b className="bg-black text-[#fff] px-2 py-1">BEMVINDO10</b> no carrinho.</>, cta: ['Aproveite', '/catalogo'], bottles: P(3, 5, 6, 10, 2) },
    { dark: true, eyebrow: 'Perfumaria árabe de luxo', title: <>O luxo tem uma <i className="gold-text">essência.</i><br />Descubra a sua.</>, text: 'Lattafa, Afnan, Armaf, Al Haramain e outras casas orientais, com entrega para todo o Brasil.', cta: ['Comprar agora', '/catalogo'], bottles: P(1, 10, 14, 4, 12) },
    { dark: false, eyebrow: 'Acabaram de chegar', title: <>Novos<br />lançamentos</>, text: 'Fragrâncias recém-chegadas ao catálogo.', cta: ['Ver lançamentos', '/catalogo?tag=new'], bottles: P(7, 15, 13, 9, 4) },
  ]
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000); return () => clearInterval(t) }, [slides.length])
  const s = slides[i]
  return (
    <section className={`relative ${s.dark ? 'theme-dark bg-[radial-gradient(ellipse_at_50%_100%,rgba(201,162,75,.25),transparent_60%)] bg-ink text-white' : 'bg-gradient-to-b from-[#f1f1f1] to-[#e6e6e6] text-[#111]'} transition-colors duration-700`}>
      <div key={i} className="max-w-7xl mx-auto px-5 sm:px-10 pt-10 pb-0 grid grid-cols-1 md:grid-cols-2 items-center min-h-[560px] md:min-h-[520px] animate-fadeUp text-center md:text-left">
        <div className="pb-6 md:pb-0 min-w-0">
          <p className="font-serif italic text-lg sm:text-2xl text-gold-light">{s.eyebrow}</p>
          <h1 className="font-sans font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.1] mt-2">{s.title}</h1>
          <p className="mt-4 text-sm sm:text-lg opacity-80 max-w-md mx-auto md:mx-0">{s.text}</p>
          <Link to={s.cta[1]} className="btn-gold mt-6 px-10 py-4 text-sm">{s.cta[0]}</Link>
        </div>
        <div className="flex items-end justify-center gap-0 h-56 sm:h-96 md:h-[440px] min-w-0 overflow-hidden">
          {s.bottles.map((b, k) => <Bottle key={b.id} product={b} className={`w-auto min-w-0 shrink ${k === 2 ? 'h-full z-10' : k % 2 ? 'h-[78%]' : 'h-[62%]'} drop-shadow-xl`} />)}
        </div>
      </div>
      <div className="absolute bottom-3 inset-x-0 flex justify-center gap-3">
        {slides.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} className={`h-3 w-3 rounded-full transition ${k === i ? 'bg-gold scale-110' : 'bg-black/30'}`} />)}
      </div>
    </section>
  )
}

export default function Home() {
  const men = by((p) => p.category === 'Masculino')
  const women = by((p) => p.category === 'Feminino')
  return (
    <>
      <Hero />
      <Shelf title="Os mais desejados" link="/catalogo?tag=bestseller" items={by((p) => p.tags.includes('bestseller'))} />
      <Shelf title="Perfumes masculinos" link="/catalogo?category=Masculino" items={men} />
      <Banner dark eyebrow="Conheça a nossa linha" title="Árabes" accent="Masculinos" to="/catalogo?category=Masculino" bottles={P(6, 5, 2)} />
      <Shelf title="Perfumes femininos" link="/catalogo?category=Feminino" items={women} />
      <Banner eyebrow="Conheça a nossa linha" title="Árabes" accent="Femininos" to="/catalogo?category=Feminino" bottles={P(3, 13, 15)} />
      <Shelf title="Unissex" link="/catalogo?category=Unissex" items={by((p) => p.category === 'Unissex')} />
      <Shelf title="Ofertas especiais" link="/catalogo?tag=offer" items={by((p) => p.tags.includes('offer'))} />
      <Shelf title="Lançamentos" link="/catalogo?tag=new" items={by((p) => p.tags.includes('new'))} />

      <Section title="Nossas marcas">
        <div className="flex flex-wrap gap-3">
          {['Lattafa', 'Afnan', 'Armaf', 'Maison Alhambra', 'Al Haramain', 'Rasasi', 'Fragrance World'].map((b) => (
            <Link key={b} to={`/catalogo?brand=${encodeURIComponent(b)}`} className="border border-white/20 px-5 py-3 font-serif text-lg tracking-wider hover:bg-gold hover:border-gold hover:text-ink transition">{b}</Link>
          ))}
        </div>
      </Section>

      <section className="bg-ink-800 mt-8">
        <div className="max-w-3xl mx-auto px-5 py-14 text-center">
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl">Sobre nós</h2>
          <div className="space-y-4 mt-6 text-white/80 leading-relaxed">
            <p>A Arabian Essence nasceu para aproximar o brasileiro da tradição da perfumaria árabe: fragrâncias intensas, de longa duração, com notas de oud, âmbar, baunilha e especiarias.</p>
            <p>Nossa curadoria reúne casas como Lattafa, Afnan, Armaf, Maison Alhambra, Al Haramain, Rasasi e Fragrance World, com atendimento próximo e entrega para todo o Brasil.</p>
            <p className="text-xs text-white/40">Texto institucional de exemplo — substitua pela história real da sua loja.</p>
          </div>
          <Link to="/catalogo" className="btn-gold mt-8 px-10 py-4 text-sm">Conheça nossos produtos</Link>
        </div>
      </section>

      <div className="border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid sm:grid-cols-3 gap-6">
          {[[Award, 'Produtos originais', 'Curadoria de casas orientais reconhecidas.'], [Lock, 'Pagamento seguro', 'Pix ou cartão, combinados com nosso atendimento.'], [Truck, 'Entrega para todo o Brasil', `Frete grátis acima de R$ ${STORE.freeShippingFrom}.`]].map(([I, t, d]) => (
            <div key={t} className="flex items-center gap-4 justify-center sm:justify-start"><span className="text-gold border border-gold/40 p-3 rounded-full"><I /></span><div><p className="font-semibold text-sm">{t}</p><p className="text-xs text-white/60">{d}</p></div></div>
          ))}
        </div>
      </div>

      <Section title="O que dizem nossos clientes">
        <div className="grid md:grid-cols-3 gap-4">
          {reviews.map((r) => (
            <figure key={r.name} className="border border-white/10 bg-ink-800 p-6">
              <div className="text-gold mb-3">{'★'.repeat(r.stars)}<span className="text-white/20">{'★'.repeat(5 - r.stars)}</span></div>
              <blockquote className="font-serif text-xl leading-snug">“{r.text}”</blockquote>
              <figcaption className="mt-4 text-sm text-white/60">{r.name} • {r.city}</figcaption>
            </figure>
          ))}
        </div>
        <p className="text-xs text-white/40 mt-4 text-center">Avaliações ilustrativas, apenas para demonstração do layout. Substitua por depoimentos reais.</p>
      </Section>
    </>
  )
}
