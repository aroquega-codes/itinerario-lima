import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import ScrollView from './pages/ScrollView.tsx'
import CalendarView from './pages/CalendarView.tsx'
import TablaEjecutiva from './pages/TablaEjecutiva.tsx'
import { CostsProvider } from './state/CostsContext.tsx'

const router = createBrowserRouter(
  [
    {
      path: '/',
      Component: App,
      children: [
        { index: true, Component: ScrollView },
        { path: 'calendario', Component: CalendarView },
        { path: 'costos', Component: TablaEjecutiva },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CostsProvider>
      <RouterProvider router={router} />
    </CostsProvider>
  </StrictMode>,
)
