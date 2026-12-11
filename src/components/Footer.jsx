import { Link } from 'react-router-dom'
import { Logo } from './Header'
import { STORE } from '../data/config'
import { whatsappLink } from './WhatsAppButton'
import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return (
    <footer className="theme-dark bg-ink text-white border-t border-gold/30 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="space-y-4"><Logo className="items-start" />
          <p className="text-sm text-white/60 leading-relaxed">Perfumaria árabe de luxo. Fragrâncias intensas, marcantes e inesquecíveis, entregues para todo o Brasil.</p></div>
        <div><h4 className="text-gold text-xs tracking-[.3em] uppercase mb-4">Loja</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link className="hover:text-gold" to="/catalogo">Todos os perfumes</Link></li>
            <li><Link className="hover:text-gold" to="/catalogo?tag=bestseller">Mais vendidos</Link></li>
            <li><Link className="hover:text-gold" to="/catalogo?tag=new">Lançamentos</Link></li>
            <li><Link className="hover:text-gold" to="/catalogo?tag=offer">Ofertas</Link></li>
            <li><Link className="hover:text-gold" to="/favoritos">Favoritos</Link></li></ul></div>
        <div><h4 className="text-gold text-xs tracking-[.3em] uppercase mb-4">Atendimento</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link className="hover:text-gold" to="/sobre">Sobre nós</Link></li>
            <li><Link className="hover:text-gold" to="/contato">Contato</Link></li>
            <li><Link className="hover:text-gold" to="/politicas">Trocas, entregas e privacidade</Link></li>
            <li><a className="hover:text-gold" target="_blank" rel="noreferrer" href={whatsappLink()}>WhatsApp</a></li></ul></div>
        <div><h4 className="text-gold text-xs tracking-[.3em] uppercase mb-4">Newsletter</h4>
          {done ? <p className="text-sm text-green-400">Obrigado! Você receberá nossas novidades.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); if (email) { setDone(true); localStorage.setItem('ae_newsletter', email) } }} className="flex">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Seu e-mail" className="field flex-1 min-w-0" />
              <button className="btn-gold px-4 text-xs">OK</button>
            </form>)}
          <p className="text-xs text-white/40 mt-3">{STORE.email} • {STORE.instagram}</p></div>
      </div>
      <div className="border-t border-white/10 py-5 px-4 text-center text-[11px] text-white/40 space-y-1">
        <p>© {new Date().getFullYear()} {STORE.name}. Todos os direitos reservados.</p>
        <p>Site em fase de demonstração: preços, avaliações e disponibilidade são ilustrativos. Marcas citadas pertencem aos seus respectivos titulares.</p>
      </div>
    </footer>
  )
}
