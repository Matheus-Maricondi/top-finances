import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Finances from './Finances.tsx'
import './style.css' 


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Finances />
  </StrictMode>,
)
