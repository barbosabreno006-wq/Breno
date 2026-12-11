const P = ({ d, ...r }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...r}>{d}</svg>
)
export const Search = (p) => <P {...p} d={<><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>} />
export const Bag = (p) => <P {...p} d={<><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 016 0v2" /></>} />
export const Heart = ({ filled, ...p }) => <P {...p} fill={filled ? 'currentColor' : 'none'} d={<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z" />} />
export const Menu = (p) => <P {...p} d={<path d="M4 7h16M4 12h16M4 17h16" />} />
export const Close = (p) => <P {...p} d={<path d="M6 6l12 12M18 6L6 18" />} />
export const Shield = (p) => <P {...p} d={<><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></>} />
export const Truck = (p) => <P {...p} d={<><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.8" /><circle cx="17" cy="18" r="1.8" /></>} />
export const Award = (p) => <P {...p} d={<><circle cx="12" cy="9" r="6" /><path d="M8.5 14L7 21l5-3 5 3-1.5-7" /></>} />
export const Lock = (p) => <P {...p} d={<><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>} />
export const Plus = (p) => <P {...p} d={<path d="M12 5v14M5 12h14" />} />
export const Minus = (p) => <P {...p} d={<path d="M5 12h14" />} />
export const Trash = (p) => <P {...p} d={<><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></>} />
export const Filter = (p) => <P {...p} d={<path d="M4 5h16l-6 8v6l-4-2v-4L4 5z" />} />
export const Check = (p) => <P {...p} d={<path d="M5 12l5 5 9-10" />} />
export const WhatsApp = (p) => (
  <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" {...p}>
    <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.200z" />
    <path d="M16.600 14.200c-.2-.1-1.400-.7-1.600-.8-.2-.1-.4-.1-.5.100l-.7.900c-.1.200-.3.200-.5.100a6.700 6.700 0 01-3.300-2.900c-.2-.4.200-.4.700-1.300.1-.1 0-.3 0-.4l-.7-1.600c-.2-.4-.3-.4-.5-.4h-.4c-.1 0-.4.100-.6.300-.2.200-.8.800-.8 1.900s.8 2.200.9 2.300c.1.200 1.600 2.500 3.900 3.500 1.400.6 2 .6 2.700.5.400-.1 1.400-.6 1.600-1.200.2-.6.200-1 .1-1.100-.1-.1-.2-.1-.5-.3z" />
  </svg>
)
