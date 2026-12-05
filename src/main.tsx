import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './i18n' // initialises i18next and sets <html lang/dir> before the first render
import './styles/index.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
