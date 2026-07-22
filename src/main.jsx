import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { EvalProvider } from './context/EvalContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EvalProvider>
      <App />
    </EvalProvider>
  </StrictMode>,
)
