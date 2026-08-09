import { NavLink } from 'react-router-dom'
import { MapPin, Calendar, Wallet } from 'lucide-react'
import { NAV_HEIGHT } from '../lib/layout'

const linkBase =
  'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap'

const links = [
  { to: '/', end: true, label: 'Itinerario', Icon: MapPin },
  { to: '/calendario', end: false, label: 'Calendario', Icon: Calendar },
  { to: '/costos', end: false, label: 'Costos', Icon: Wallet },
]

export function Nav() {
  return (
    <nav
      style={{ height: NAV_HEIGHT }}
      className="fixed top-0 inset-x-0 z-50 flex items-center justify-center gap-2 px-4 bg-black/40 backdrop-blur-md border-b border-white/10"
    >
      {links.map(({ to, end, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `${linkBase} ${isActive ? 'bg-white text-black' : 'text-white/70 hover:text-white hover:bg-white/10'}`
          }
        >
          <Icon size={14} strokeWidth={2} />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
