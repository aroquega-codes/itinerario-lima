import { NavLink } from 'react-router-dom'
import { NAV_HEIGHT } from '../lib/layout'

const linkBase =
  'px-3 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap'

export function Nav() {
  return (
    <nav
      style={{ height: NAV_HEIGHT }}
      className="fixed top-0 inset-x-0 z-50 flex items-center justify-center gap-2 px-4 bg-black/40 backdrop-blur-md border-b border-white/10"
    >
      <span className="hidden sm:block text-sm font-semibold text-white/80 mr-4">
        Lima · 12–26 ago
      </span>
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `${linkBase} ${isActive ? 'bg-white text-black' : 'text-white/70 hover:text-white hover:bg-white/10'}`
        }
      >
        Itinerario
      </NavLink>
      <NavLink
        to="/calendario"
        className={({ isActive }) =>
          `${linkBase} ${isActive ? 'bg-white text-black' : 'text-white/70 hover:text-white hover:bg-white/10'}`
        }
      >
        Calendario
      </NavLink>
      <NavLink
        to="/costos"
        className={({ isActive }) =>
          `${linkBase} ${isActive ? 'bg-white text-black' : 'text-white/70 hover:text-white hover:bg-white/10'}`
        }
      >
        Costos
      </NavLink>
    </nav>
  )
}
