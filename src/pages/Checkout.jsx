import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { brl, finalPrice, maskCEP, maskCPF, maskPhone, onlyDigits, validCPF } from '../utils'
import { STORE } from '../data/config'
import { createOrder } from '../services/api'
import { PAYMENT_METHODS, startPayment } from '../services/payments'
import { CouponBox, Totals } from '../components/CartDrawer'
import ProductImage from '../components/ProductImage'

const UF = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ')
const empty = { name: '', cpf: '', phone: '', email: '', cep: '', street: '', number: '', complement: '', district: '', city: '', state: '' }

export default function Checkout() {
  const { items, total, subtotal, discount, shipping, couponCode, clear } = useStore()
  const [f, setF] = useState(empty)
  const [method, setMethod] = useState('pix')
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [cepMsg, setCepMsg] = useState('')
  const nav = useNavigate()

  if (!items.length) return (
    <div className="max-w-xl mx-auto text-center py-24 px-4"><h1 className="font-serif text-4xl mb-3">Carrinho vazio</h1><p className="text-white/60 mb-6">Adicione perfumes para finalizar a compra.</p><Link to="/catalogo" className="btn-gold px-8 py-4">Ver perfumes</Link></div>
  )

  const set = (k, mask = (v) => v) => (e) => { setF((s) => ({ ...s, [k]: mask(e.target.value) })); setErrors((s) => ({ ...s, [k]: undefined })) }
  const lookupCEP = async (cep) => {
    const d = onlyDigits(cep); if (d.length !== 8) return
    setCepMsg('Buscando endereço…')
    try {
      const r = await fetch(`https://viacep.com.br/ws/${d}/json/`); const j = await r.json()
      if (j.erro) { setCepMsg('CEP não encontrado. Preencha manualmente.'); return }
      setF((s) => ({ ...s, street: j.logradouro || s.street, district: j.bairro || s.district, city: j.localidade, state: j.uf }))
      setCepMsg('')
    } catch { setCepMsg('Não foi possível buscar o CEP. Preencha manualmente.') }
  }

  const validate = () => {
    const e = {}
    if (f.name.trim().split(' ').filter(Boolean).length < 2) e.name = 'Informe nome e sobrenome'
    if (!validCPF(f.cpf)) e.cpf = 'CPF inválido'
    if (onlyDigits(f.phone).length < 10) e.phone = 'Telefone inválido'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'E-mail inválido'
    if (onlyDigits(f.cep).length !== 8) e.cep = 'CEP inválido'
    if (!f.street.trim()) e.street = 'Obrigatório'
    if (!f.number.trim()) e.number = 'Obrigatório'
    if (!f.district.trim()) e.district = 'Obrigatório'
    if (!f.city.trim()) e.city = 'Obrigatório'
    if (!f.state) e.state = 'Obrigatório'
    return e
  }

  const submit = async (ev) => {
    ev.preventDefault()
    const e = validate(); setErrors(e)
    if (Object.keys(e).length) { document.querySelector('[data-err="1"]')?.focus(); return }
    setBusy(true)
    const payTotal = method === 'pix' ? total * (1 - STORE.pixDiscount) : total
    const order = {
      customer: f, paymentMethod: method, coupon: couponCode, subtotal, discount, shipping, total: payTotal,
      items: items.map((i) => ({ id: i.id, name: i.product.name, brand: i.product.brand, qty: i.qty, unitPrice: finalPrice(i.product) })),
    }
    const saved = await createOrder(order)
    const payment = await startPayment(method, saved) // não simula: retorna configured:false sem credenciais
    sessionStorage.setItem('ae_last_order', JSON.stringify({ ...saved, payment }))
    if (payment.configured && payment.init_point) { clear(); window.location.href = payment.init_point; return }
    clear(); nav(`/pedido/${saved.id}`)
  }

  const E = ({ k }) => errors[k] ? <p className="text-xs text-red-400 mt-1">{errors[k]}</p> : null
  const inp = (k, label, { mask, cls = '', ...props } = {}) => (
    <label className={cls}><span className="text-[11px] tracking-widest uppercase text-white/60">{label}</span>
      <input {...props} data-err={errors[k] ? 1 : 0} value={f[k]} onChange={set(k, mask)} className={`field mt-1 ${errors[k] ? 'err' : ''}`} /><E k={k} /></label>
  )
  const pixTotal = total * (1 - STORE.pixDiscount)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <p className="text-gold text-[11px] tracking-[.4em] uppercase mb-2">Compra segura</p>
      <h1 className="font-serif text-4xl sm:text-6xl mb-8">Finalizar compra</h1>
      <form onSubmit={submit} noValidate className="grid lg:grid-cols-[1fr_400px] gap-8 lg:gap-12">
        <div className="space-y-10">
          <fieldset className="space-y-4"><legend className="font-serif text-2xl mb-3"><span className="text-gold">1.</span> Seus dados</legend>
            {inp('name', 'Nome completo', { autoComplete: 'name', placeholder: 'Maria da Silva' })}
            <div className="grid sm:grid-cols-2 gap-4">
              {inp('cpf', 'CPF', { mask: maskCPF, inputMode: 'numeric', placeholder: '000.000.000-00' })}
              {inp('phone', 'Telefone / WhatsApp', { mask: maskPhone, inputMode: 'tel', autoComplete: 'tel', placeholder: '(11) 99999-9999' })}
            </div>
            {inp('email', 'E-mail', { type: 'email', autoComplete: 'email', placeholder: 'voce@email.com' })}
          </fieldset>
          <fieldset className="space-y-4"><legend className="font-serif text-2xl mb-3"><span className="text-gold">2.</span> Endereço de entrega</legend>
            <label className="block max-w-xs"><span className="text-[11px] tracking-widest uppercase text-white/60">CEP</span>
              <input data-err={errors.cep ? 1 : 0} inputMode="numeric" placeholder="00000-000" value={f.cep} onChange={(e) => { const v = maskCEP(e.target.value); setF({ ...f, cep: v }); setErrors({ ...errors, cep: undefined }); lookupCEP(v) }} className={`field mt-1 ${errors.cep ? 'err' : ''}`} /><E k="cep" />
              {cepMsg && <p className="text-xs text-white/50 mt-1">{cepMsg}</p>}</label>
            <div className="grid grid-cols-[1fr_110px] gap-4">{inp('street', 'Rua / Avenida', { autoComplete: 'address-line1' })}{inp('number', 'Número', { inputMode: 'numeric' })}</div>
            <div className="grid sm:grid-cols-2 gap-4">{inp('complement', 'Complemento (opcional)')}{inp('district', 'Bairro')}</div>
            <div className="grid grid-cols-[1fr_100px] gap-4">{inp('city', 'Cidade')}
              <label><span className="text-[11px] tracking-widest uppercase text-white/60">UF</span>
                <select data-err={errors.state ? 1 : 0} value={f.state} onChange={set('state')} className={`field mt-1 ${errors.state ? 'err' : ''}`}><option value="">--</option>{UF.map((u) => <option key={u}>{u}</option>)}</select><E k="state" /></label></div>
          </fieldset>
          <fieldset><legend className="font-serif text-2xl mb-3"><span className="text-gold">3.</span> Forma de pagamento preferida</legend>
            <div className="space-y-2">
              {PAYMENT_METHODS.map((m) => (
                <label key={m.id} className={`flex items-center gap-3 p-4 border cursor-pointer transition ${method === m.id ? 'border-gold bg-gold/10' : 'border-white/15 hover:border-gold/50'}`}>
                  <input type="radio" name="pay" checked={method === m.id} onChange={() => setMethod(m.id)} className="accent-[#c9a24b] h-4 w-4" />
                  <span className="flex-1"><span className="block font-medium">{m.label}</span><span className="block text-xs text-white/55">{m.hint}</span></span>
                  {m.id === 'pix' && <b className="text-gold text-sm">{brl(pixTotal)}</b>}
                </label>
              ))}
            </div>
            <p className="text-xs text-white/50 mt-3 border border-white/10 p-3">O pagamento é concluído pelo WhatsApp: ao finalizar, você envia o pedido ao nosso atendimento e recebe a chave Pix ou o link do cartão. Nada é cobrado antes disso.</p>
          </fieldset>
        </div>

        <aside className="lg:sticky lg:top-32 self-start border border-gold/30 bg-ink-800 p-5 space-y-5">
          <h2 className="font-serif text-2xl">Resumo do pedido</h2>
          <ul className="space-y-3 max-h-64 overflow-y-auto">
            {items.map(({ product: p, qty }) => (
              <li key={p.id} className="flex gap-3 items-center"><div className="w-12 h-14 bg-ink-700 p-1 relative shrink-0"><ProductImage product={p} className="w-full h-full" /><span className="absolute -top-2 -right-2 bg-gold text-ink text-[10px] h-5 w-5 rounded-full grid place-items-center font-semibold">{qty}</span></div>
                <div className="flex-1 text-sm leading-tight"><p className="text-[10px] tracking-widest text-gold uppercase">{p.brand}</p>{p.name}</div><span className="text-sm">{brl(finalPrice(p) * qty)}</span></li>
            ))}
          </ul>
          <CouponBox /><Totals />
          {method === 'pix' && <p className="text-sm text-green-400 flex justify-between"><span>Total no Pix (-{STORE.pixDiscount * 100}%)</span><b>{brl(pixTotal)}</b></p>}
          <button disabled={busy} className="btn-gold w-full py-4 text-sm">{busy ? 'Registrando…' : 'Finalizar pedido'}</button>
          <p className="text-[11px] text-white/40 text-center">Você só paga depois de confirmar o pedido com o atendimento</p>
        </aside>
      </form>
    </div>
  )
}
