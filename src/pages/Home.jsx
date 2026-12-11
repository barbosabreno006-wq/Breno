import { Link } from 'react-router-dom'
import { products } from '../data/products'
import Section from '../components/Section'
import ProductGrid from '../components/ProductGrid'
import Bottle from '../components/Bottle'
import { Award, Lock, Truck } from '../components/Icons'
import { STORE } from '../data/config'

const reviews = [
  { name: 'Cliente demonstrativo 1', city: 'São Paulo, SP', text: 'Texto de exemplo: aqui entrará a avaliação real de um cliente da sua loja.', stars: 5 },
  { name: 'Cliente demonstrativo 2', city: 'Rio de Janeiro, RJ', text: 'Texto de exemplo: substitua por depoimentos autorizados de clientes reais.', stars: 5 },
  { name: 'Cliente demonstrativo 3', city: 'Belo Horizonte, MG', text: 'Texto de exemplo: o layout comporta nome, cidade, nota e comentário.', stars: 4 },
]
const by = (tag) => products.filter((p) => p.tags.includes(tag))

export default function Home() {
  const hero = [products[0], products[9], products[5]]
  return (
    <>
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_70%_40%,rgba(201,162,75,.22),transparent_60%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div className="animate-fadeUp text-center lg:text-left">
            <p className="text-gold text-[11px] tracking-[.5em] uppercase mb-5">Perfumaria árabe de luxo</p>
            <h1 className="font-serif text-5xl sm:text-7xl leading-[1.05]">O luxo tem uma <span className="gold-text italic animate-shimmer">essência.</span> Descubra a sua.</h1>
            <p className="mt-6 text-white/70 max-w-lg mx-auto lg:mx-0">Fragrâncias intensas e marcantes de Lattafa, Afnan, Armaf, Al Haramain e outras casas orientais, entregues para todo o Brasil.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link to="/catalogo" className="btn-gold py-4 px-10 text-sm">Comprar agora</Link>
              <Link to="/catalogo?tag=bestseller" className="btn-outline py-4 px-10 text-sm">Mais vendidos</Link>
            </div>
          </div>
          <div className="relative h-[340px] sm:h-[480px]">
            <div className="absolute inset-0 m-auto h-72 w-72 sm:h-96 sm:w-96 rounded-full border border-gold/30" />
            <div className="absolute inset-0 m-auto h-52 w-52 sm:h-72 sm:w-72 rounded-full border border-gold/20" />
            <div className="absolute inset-0 flex items-end justify-center gap-1 sm:gap-4 pb-2">
              <Bottle product={hero[0]} className="h-[58%] w-auto animate-float" />
              <Bottle product={hero[1]} className="h-[92%] w-auto z-10 drop-shadow-[0_20px_40px_rgba(201,162,75,.35)] animate-float [animation-delay:-2s]" />
              <Bottle product={hero[2]} className="h-[58%] w-auto animate-float [animation-delay:-4s]" />
            </div>
          </div>
        </div>
      </section>

      <div className="border-y border-gold/20 bg-ink-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid sm:grid-cols-3 gap-6">
          {[[Award, 'Produtos originais', 'Curadoria de casas orientais reconhecidas.'], [Lock, 'Pagamento seguro', 'Pix, cartão e Mercado Pago.'], [Truck, 'Entrega para todo o Brasil', `Frete grátis acima de R$ ${STORE.freeShippingFrom}.`]].map(([I, t, d]) => (
            <div key={t} className="flex items-center gap-4 justify-center sm:justify-start"><span className="text-gold border border-gold/40 p-3 rounded-full"><I /></span><div><p className="font-medium text-sm tracking-wide">{t}</p><p className="text-xs text-white/55">{d}</p></div></div>
          ))}
        </div>
      </div>

      <Section eyebrow="Favoritos dos clientes" title="Mais vendidos" link="/catalogo?tag=bestseller"><ProductGrid items={by('bestseller').slice(0, 4)} /></Section>

      <section className="bg-ink-900 border-y border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <p className="text-gold text-[11px] tracking-[.4em] uppercase mb-3">Cupom de boas-vindas</p>
            <h3 className="font-serif text-4xl sm:text-5xl">10% off na primeira compra</h3>
            <p className="text-white/60 mt-3">Use o cupom <b className="text-gold">BEMVINDO10</b> no carrinho. (Cupom de demonstração.)</p>
            <Link to="/catalogo" className="btn-gold mt-6 px-8 py-4">Aproveitar</Link>
          </div>
          <div className="grid grid-cols-3 gap-3">{[products[2], products[4], products[13]].map((p) => <Link key={p.id} to={`/produto/${p.slug}`} className="bg-ink-700 p-3 border border-white/5 hover:border-gold transition"><Bottle product={p} className="w-full" /></Link>)}</div>
        </div>
      </section>

      <Section eyebrow="Acabaram de chegar" title="Lançamentos" link="/catalogo?tag=new"><ProductGrid items={by('new').slice(0, 4)} /></Section>
      <Section eyebrow="Por tempo limitado" title="Ofertas especiais" link="/catalogo?tag=offer"><ProductGrid items={by('offer').slice(0, 4)} /></Section>

      <Section eyebrow="Marcas" title="Casas de perfumaria">
        <div className="flex flex-wrap gap-3 justify-center">
          {['Lattafa', 'Afnan', 'Armaf', 'Maison Alhambra', 'Al Haramain', 'Rasasi', 'Fragrance World'].map((b) => (
            <Link key={b} to={`/catalogo?brand=${encodeURIComponent(b)}`} className="border border-gold/30 px-5 py-3 font-serif text-lg tracking-wider hover:bg-gold hover:text-ink transition">{b}</Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="Depoimentos" title="O que dizem nossos clientes">
        <div className="grid md:grid-cols-3 gap-4">
          {reviews.map((r) => (
            <figure key={r.name} className="border border-gold/20 bg-ink-800 p-6">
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
