import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import WindowsXPDesktop from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WindowsXPDesktop />
  </StrictMode>,
)
