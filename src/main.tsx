import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './i18n'
import './index.css'
import { Soon } from './pages/Soon'

const root = createRoot(document.getElementById('root')!)

// __COMING_SOON__ подставляется при сборке из config.comingSoon (см. vite.config.ts).
// При true ветка с лендингом вырезается целиком — его код и тексты не попадают в сборку.
if (__COMING_SOON__) {
  root.render(
    <StrictMode>
      <Soon />
    </StrictMode>,
  )
} else {
  void import('./pages/Landing').then(({ Landing }) =>
    root.render(
      <StrictMode>
        <Landing />
      </StrictMode>,
    ),
  )
}
