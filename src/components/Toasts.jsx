import { useStore } from '../context/StoreContext'
export default function Toasts() {
  const { toasts } = useStore()
  return (
    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] space-y-2 pointer-events-none w-[90%] max-w-sm" aria-live="polite">
      {toasts.map((t) => <div key={t.id} className="animate-fadeUp bg-ink border border-gold text-sm px-4 py-3 text-center shadow-xl">{t.msg}</div>)}
    </div>
  )
}
