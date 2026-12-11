import { STORE } from '../data/config'
import { WhatsApp } from './Icons'

export const whatsappLink = (msg = STORE.whatsappMessage) => `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(msg)}`

export default function WhatsAppButton() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-4 z-30 h-14 w-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-[0_8px_30px_rgba(37,211,102,.45)] hover:scale-110 transition group">
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
      <WhatsApp className="relative" />
      <span className="hidden sm:block absolute right-16 bg-ink text-white text-xs px-3 py-2 border border-gold/40 whitespace-nowrap opacity-0 group-hover:opacity-100 transition pointer-events-none">Fale com a gente</span>
    </a>
  )
}
