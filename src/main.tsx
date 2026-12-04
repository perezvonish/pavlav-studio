import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { config } from './config'
import './index.css'
import { Landing } from './pages/Landing'
import { Soon } from './pages/Soon'

createRoot(document.getElementById('root')!).render(
  <StrictMode>{config.comingSoon ? <Soon /> : <Landing />}</StrictMode>,
)
