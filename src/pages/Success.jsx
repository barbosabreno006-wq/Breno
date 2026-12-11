import { Link, useParams } from 'react-router-dom'
import { brl } from '../utils'
import { whatsappLink } from '../components/WhatsAppButton'
import { Check } from '../components/Icons'

export default function Success() {
  const { id } = useParams()
  let o = null
  try { o = JSON.parse(sessionStorage.getItem('ae_last_order')) } catch { /* ignore */ }
  if (!o || o.id !== id) return <div className="text-center py-24 px-4"><h1 className="font-serif text-4xl mb-4">Pedido não encontrado</h1><Link to="/" className="btn-gold px-8 py-4">Voltar à loja</Link></div>
  const methodName = { pix: 'Pix', card: 'Cartão de crédito', mercadopago: 'Mercado Pago' }[o.paymentMethod]
  const lines = o.items.map((i) => `• ${i.qty}x ${i.brand} ${i.name} — ${brl(i.unitPrice * i.qty)}`).join('\n')
  const c = o.customer
  const msg = `Olá! Acabei de fazer o pedido ${o.id} na Arabian Essence e gostaria de concluir o pagamento.\n\n${lines}\n\nTotal: ${brl(o.total)} (${methodName})\nNome: ${c.name}\nEntrega: ${c.street}, ${c.number} ${c.complement || ''} - ${c.district}, ${c.city}/${c.state}, CEP ${c.cep}`
  return (
    <div className="max-w-2xl mx-auto px-4 py-14 sm:py-20 text-center">
      <div className="mx-auto h-16 w-16 rounded-full border border-gold text-gold grid place-items-center mb-6"><Check width="32" height="32" /></div>
      <p className="text-gold text-[11px] tracking-[.4em] uppercase">Falta só um passo</p>
      <h1 className="font-serif text-4xl sm:text-5xl mt-2">Obrigado, {c.name.split(' ')[0]}!</h1>
      <p className="mt-4 text-white/70">Pedido <b className="text-gold">{o.id}</b> • {methodName} • {brl(o.total)}</p>
      <div className="mt-8 border border-gold/30 bg-ink-800 p-6 text-left text-sm space-y-2">
        <p className="font-medium">Envie o pedido pelo WhatsApp para concluir</p>
        {o.payment?.configured ? <p className="text-white/70">Siga as instruções de pagamento recebidas.</p> :
          <p className="text-white/70">Toque no botão abaixo para enviar o resumo ao nosso atendimento. Lá confirmamos o estoque, o frete e enviamos a chave Pix ou o link do cartão. Nenhum valor foi cobrado ainda.</p>}
        <ul className="pt-3 border-t border-white/10 space-y-1">{o.items.map((i) => <li key={i.id} className="flex justify-between"><span>{i.qty}x {i.brand} {i.name}</span><span>{brl(i.unitPrice * i.qty)}</span></li>)}</ul>
      </div>
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <a href={whatsappLink(msg)} target="_blank" rel="noreferrer" className="btn-gold px-8 py-4">Enviar pedido pelo WhatsApp</a>
        <Link to="/catalogo" className="btn-outline px-8 py-4">Continuar comprando</Link>
      </div>
    </div>
  )
}
