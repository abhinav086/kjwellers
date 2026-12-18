import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// global tokens first, so a component stylesheet can always override them
import './styles/global.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
