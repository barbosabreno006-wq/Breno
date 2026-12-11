export const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
export const finalPrice = (p) => p.salePrice ?? p.price
export const discountPct = (p) => (p.salePrice ? Math.round((1 - p.salePrice / p.price) * 100) : 0)
export const onlyDigits = (s) => s.replace(/\D/g, '')
export const maskCPF = (v) => onlyDigits(v).slice(0, 11).replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2')
export const maskPhone = (v) => { const d = onlyDigits(v).slice(0, 11); return d.length > 10 ? d.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3') : d.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3').replace(/-$/, '') }
export const maskCEP = (v) => onlyDigits(v).slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2')
export const validCPF = (cpf) => {
  const d = onlyDigits(cpf); if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false
  const calc = (n) => { let s = 0; for (let i = 0; i < n; i++) s += +d[i] * (n + 1 - i); const r = (s * 10) % 11; return r === 10 ? 0 : r }
  return calc(9) === +d[9] && calc(10) === +d[10]
}
