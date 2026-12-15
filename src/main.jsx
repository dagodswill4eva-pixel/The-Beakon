import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const container = document.getElementById('root')

// Production builds ship prerendered HTML inside #root so crawlers that don't
// run JavaScript still see the page. The client replaces it wholesale, so clear
// it first rather than letting React try to reconcile markup it didn't produce.
if (container.hasChildNodes()) container.replaceChildren()

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
