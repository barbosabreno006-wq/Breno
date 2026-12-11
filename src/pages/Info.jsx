import { Link } from 'react-router-dom'
import { useState } from 'react'
import { STORE } from '../data/config'
import { whatsappLink } from '../components/WhatsAppButton'

const Page = ({ eyebrow, title, children }) => (
  <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 min-h-[60vh]">
    <p className="text-gold text-[11px] tracking-[.4em] uppercase mb-2">{eyebrow}</p>
    <h1 className="font-serif text-4xl sm:text-6xl">{title}</h1><div className="mt-3 mb-8 h-px w-16 bg-gold" />
    <div className="space-y-4 text-white/75 leading-relaxed">{children}</div>
  </div>
)

export const About = () => (
  <Page eyebrow="Nossa história" title="Sobre a Arabian Essence">
    <p>A Arabian Essence nasceu para aproximar o brasileiro da tradição da perfumaria árabe: fragrâncias intensas, de longa duração, com notas de oud, âmbar, baunilha e especiarias.</p>
    <p>Nossa curadoria reúne casas como Lattafa, Afnan, Armaf, Maison Alhambra, Al Haramain, Rasasi e Fragrance World, com atendimento próximo e entrega para todo o Brasil.</p>
    <p className="text-xs text-white/40">Texto institucional de exemplo — substitua pela história real da sua loja.</p>
    <Link to="/catalogo" className="btn-gold px-8 py-4 mt-4">Conhecer os perfumes</Link>
  </Page>
)

export function Contact() {
  const [sent, setSent] = useState(false)
  const [f, setF] = useState({ name: '', email: '', msg: '' })
  const submit = (e) => {
    e.preventDefault()
    const text = `Olá! Meu nome é ${f.name} (${f.email}). ${f.msg}`
    window.open(whatsappLink(text), '_blank', 'noopener')
    setSent(true)
  }
  return (
    <Page eyebrow="Fale conosco" title="Contato">
      <p>Dúvidas sobre perfumes, pedidos ou entrega? Envie sua mensagem — ela abrirá uma conversa no WhatsApp.</p>
      <form onSubmit={submit} className="space-y-3">
        <input required className="field" placeholder="Nome" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <input required type="email" className="field" placeholder="E-mail" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <textarea required rows="4" className="field" placeholder="Mensagem" value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} />
        <button className="btn-gold px-8 py-4">Enviar pelo WhatsApp</button>
        {sent && <p className="text-green-400 text-sm">Conversa aberta no WhatsApp. Obrigado!</p>}
      </form>
      <p className="text-sm">{STORE.email} • {STORE.instagram}</p>
    </Page>
  )
}

export const Policies = () => (
  <Page eyebrow="Informações" title="Trocas, entregas e privacidade">
    <h2 className="font-serif text-2xl text-white">Entrega</h2><p>Enviamos para todo o Brasil. Frete grátis acima de R$ {STORE.freeShippingFrom}. Prazos e valores finais serão calculados por CEP quando a integração com transportadora for ativada.</p>
    <h2 className="font-serif text-2xl text-white">Trocas e devoluções</h2><p>Seguem o Código de Defesa do Consumidor: 7 dias para arrependimento em compras online.</p>
    <h2 className="font-serif text-2xl text-white">Privacidade</h2><p>Seus dados são usados apenas para processar pedidos e atendimento, conforme a LGPD.</p>
    <p className="text-xs text-white/40">Textos-modelo: revise com seu contador/advogado antes de publicar.</p>
  </Page>
)

export const NotFound = () => (
  <Page eyebrow="Erro 404" title="Página não encontrada"><p>O conteúdo que você procura não existe ou foi movido.</p><Link to="/catalogo" className="btn-gold px-8 py-4">Ver perfumes</Link></Page>
)
