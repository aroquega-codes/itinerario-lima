import { Outlet } from 'react-router-dom'
import { Nav } from './components/Nav'

export default function App() {
  return (
    <div className="min-h-dvh bg-neutral-950 text-neutral-50">
      <Nav />
      <Outlet />
    </div>
  )
}
